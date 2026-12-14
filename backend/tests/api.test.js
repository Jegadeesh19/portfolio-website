import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();
process.env.NODE_ENV = 'test';
if (!process.env.JWT_SECRET) {
  process.env.JWT_SECRET = 'test_jwt_secret_for_automated_suite_only';
}

const { default: app } = await import('../server.js');
const { seedInitialPortfolioData } = await import('../utils/seedData.js');

let server;
let baseUrl;
let adminToken;
let viewerToken;
let createdProjectId;
let createdSkillId;
let createdCertId;
let createdTimelineId;
let createdMessageId;

const request = async (path, { method = 'GET', body, token } = {}) => {
  const headers = {};
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    json = text;
  }
  return { status: res.status, headers: res.headers, body: json };
};

test.before(async () => {
  const testDbUri =
    process.env.TEST_MONGODB_URI || 'mongodb://127.0.0.1:27017/jegadeesh_portfolio_test';
  await mongoose.connect(testDbUri);
  await mongoose.connection.dropDatabase();
  await seedInitialPortfolioData();

  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${addr.port}`;
});

test.after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

test('Health check & seeded public endpoints work without authentication', async () => {
  const health = await request('/api/health');
  assert.equal(health.status, 200);
  assert.equal(health.body.status, 'ok');

  const profile = await request('/api/profile');
  assert.equal(profile.status, 200);
  assert.equal(profile.body.data.shortName, 'Jegadeesh');

  const projects = await request('/api/projects');
  assert.equal(projects.status, 200);
  assert.ok(projects.body.data.length >= 3);

  const skills = await request('/api/skills');
  assert.equal(skills.status, 200);
  assert.ok(skills.body.data.length >= 20);

  const certs = await request('/api/certifications');
  assert.equal(certs.status, 200);
  assert.ok(certs.body.data.length >= 2);

  const timeline = await request('/api/timeline');
  assert.equal(timeline.status, 200);
  assert.ok(timeline.body.data.length >= 4);

  const resume = await request('/api/profile/resume/download');
  assert.equal(resume.status, 200);
  assert.ok(resume.headers.get('content-type').includes('pdf'));
});

test('Protected admin routes reject unauthenticated requests', async () => {
  const res = await request('/api/dashboard/overview');
  assert.equal(res.status, 401);

  const createProj = await request('/api/projects', {
    method: 'POST',
    body: { title: 'Blocked', shortDescription: 'No auth', description: 'No auth' },
  });
  assert.equal(createProj.status, 401);
});

test('Registration, Login, Role Authorization, and Logout work end-to-end', async () => {
  const statusBefore = await request('/api/auth/status');
  assert.equal(statusBefore.body.hasAdmin, false);

  // First user registers -> becomes admin
  const regAdmin = await request('/api/auth/register', {
    method: 'POST',
    body: {
      name: 'Jegadeesh Admin',
      email: 'jegadeesh.admin@example.com',
      password: 'StrongPassword123!',
    },
  });
  assert.equal(regAdmin.status, 201);
  assert.equal(regAdmin.body.user.role, 'admin');
  assert.ok(regAdmin.body.token);

  // Second user registers -> gets standard 'user' role
  const regViewer = await request('/api/auth/register', {
    method: 'POST',
    body: {
      name: 'Viewer User',
      email: 'viewer@example.com',
      password: 'ViewerPassword123!',
    },
  });
  assert.equal(regViewer.status, 201);
  assert.equal(regViewer.body.user.role, 'user');
  viewerToken = regViewer.body.token;

  // Non-admin cannot access admin dashboard
  const forbidden = await request('/api/dashboard/overview', { token: viewerToken });
  assert.equal(forbidden.status, 403);

  // Wrong password rejected
  const badLogin = await request('/api/auth/login', {
    method: 'POST',
    body: { email: 'jegadeesh.admin@example.com', password: 'WrongPassword!' },
  });
  assert.equal(badLogin.status, 401);

  // Valid admin login succeeds
  const loginRes = await request('/api/auth/login', {
    method: 'POST',
    body: {
      email: 'jegadeesh.admin@example.com',
      password: 'StrongPassword123!',
      rememberMe: true,
    },
  });
  assert.equal(loginRes.status, 200);
  assert.equal(loginRes.body.user.role, 'admin');
  adminToken = loginRes.body.token;

  const meRes = await request('/api/auth/me', { token: adminToken });
  assert.equal(meRes.status, 200);
  assert.equal(meRes.body.user.email, 'jegadeesh.admin@example.com');

  const logoutRes = await request('/api/auth/logout', { method: 'POST', token: adminToken });
  assert.equal(logoutRes.status, 200);
});

test('Admin CRUD operations for Projects, Skills, Certifications, Timeline, Profile & Contact', async () => {
  // 1. Project CRUD
  const createdProj = await request('/api/projects', {
    method: 'POST',
    token: adminToken,
    body: {
      title: 'Test Packet Sniffer',
      category: 'Cybersecurity',
      shortDescription: 'Real-time TCP/UDP packet analyzer.',
      description: 'Built for inspecting network traffic headers.',
      technologies: ['Python', 'Sockets'],
      githubUrl: 'https://github.com/jegadeesh24800-tech',
      liveUrl: '',
    },
  });
  assert.equal(createdProj.status, 201);
  createdProjectId = createdProj.body.data._id;

  const updatedProj = await request(`/api/projects/${createdProjectId}`, {
    method: 'PUT',
    token: adminToken,
    body: { title: 'Test Packet Sniffer v2' },
  });
  assert.equal(updatedProj.status, 200);
  assert.equal(updatedProj.body.data.title, 'Test Packet Sniffer v2');

  // 2. Skill CRUD (editable proficiency)
  const createdSkill = await request('/api/skills', {
    method: 'POST',
    token: adminToken,
    body: { name: 'Docker', category: 'Tools', proficiency: 80, levelLabel: 'Intermediate' },
  });
  assert.equal(createdSkill.status, 201);
  createdSkillId = createdSkill.body.data._id;
  assert.equal(createdSkill.body.data.proficiency, 80);

  const updatedSkill = await request(`/api/skills/${createdSkillId}`, {
    method: 'PUT',
    token: adminToken,
    body: { proficiency: 85 },
  });
  assert.equal(updatedSkill.status, 200);
  assert.equal(updatedSkill.body.data.proficiency, 85);

  // 3. Certification CRUD
  const createdCert = await request('/api/certifications', {
    method: 'POST',
    token: adminToken,
    body: { title: 'CompTIA Network+', issuer: 'CompTIA', status: 'In Progress' },
  });
  assert.equal(createdCert.status, 201);
  createdCertId = createdCert.body.data._id;

  // 4. Timeline CRUD
  const createdTl = await request('/api/timeline', {
    method: 'POST',
    token: adminToken,
    body: {
      type: 'Training',
      title: 'Cloud Security Bootcamp',
      organization: 'AWS Academy',
      period: '2026',
    },
  });
  assert.equal(createdTl.status, 201);
  createdTimelineId = createdTl.body.data._id;

  // 5. Profile Update
  const profUpdate = await request('/api/profile', {
    method: 'PUT',
    token: adminToken,
    body: { shortName: 'Jegadeesh M' },
  });
  assert.equal(profUpdate.status, 200);
  assert.equal(profUpdate.body.data.shortName, 'Jegadeesh M');

  // 6. Contact Form Submission + Admin Management
  const contactPost = await request('/api/contact', {
    method: 'POST',
    body: {
      name: 'Recruiter',
      email: 'recruiter@techcorp.com',
      subject: 'Internship Opportunity',
      message: 'Hello Jegadeesh, we would like to discuss a networking & full-stack internship.',
    },
  });
  assert.equal(contactPost.status, 201);
  createdMessageId = contactPost.body.data.id;

  const overview = await request('/api/dashboard/overview', { token: adminToken });
  assert.equal(overview.status, 200);
  assert.equal(overview.body.data.stats.unreadMessages, 1);

  const markRead = await request(`/api/contact/${createdMessageId}/status`, {
    method: 'PATCH',
    token: adminToken,
    body: { status: 'read' },
  });
  assert.equal(markRead.status, 200);
  assert.equal(markRead.body.data.status, 'read');

  // Cleanup created test items
  assert.equal((await request(`/api/projects/${createdProjectId}`, { method: 'DELETE', token: adminToken })).status, 200);
  assert.equal((await request(`/api/skills/${createdSkillId}`, { method: 'DELETE', token: adminToken })).status, 200);
  assert.equal((await request(`/api/certifications/${createdCertId}`, { method: 'DELETE', token: adminToken })).status, 200);
  assert.equal((await request(`/api/timeline/${createdTimelineId}`, { method: 'DELETE', token: adminToken })).status, 200);
  assert.equal((await request(`/api/contact/${createdMessageId}`, { method: 'DELETE', token: adminToken })).status, 200);
});
