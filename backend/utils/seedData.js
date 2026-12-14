import Certification from '../models/Certification.js';
import Profile from '../models/Profile.js';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import TimelineItem from '../models/TimelineItem.js';
import { generateDefaultResumePdf } from './resumeGenerator.js';

export const seedInitialPortfolioData = async () => {
  try {
    const profileCount = await Profile.countDocuments();
    if (profileCount === 0) {
      const defaultResume = await generateDefaultResumePdf();
      await Profile.create({
        key: 'primary',
        name: 'Jegadeesh M',
        shortName: 'Jegadeesh',
        role: 'Computer Science Engineering Student | Full Stack Developer | Networking Enthusiast',
        headline: 'Building Digital Experiences and Connecting the Future Through Technology.',
        typingRoles: [
          'Full Stack Developer',
          'Networking Enthusiast',
          'Computer Science Engineering Student',
          'Cybersecurity Explorer',
        ],
        shortIntro:
          'Aspiring engineer and programmer with strong problem-solving skills in Data Structures and Algorithms, enterprise network design, routing and switching, and modern full-stack web development.',
        aboutMe:
          'I am a Computer Science Engineering student passionate about Full Stack Development, Networking, and Cybersecurity. I enjoy developing real-world applications, designing scalable network architectures, and solving technical challenges. I continuously explore emerging technologies and improve my technical and problem-solving skills.',
        profileImage: '',
        resumeFile: defaultResume,
        contact: {
          email: 'jegadeesh24800@gmail.com',
          phone: '+91 9791551865',
          location: 'Chennai, Tamil Nadu, India',
          github: 'https://github.com/jegadeesh24800-tech',
          linkedin: 'https://linkedin.com/in/jegadeeshm05',
          website: '',
        },
      });
    }

    const skillCount = await Skill.countDocuments();
    if (skillCount === 0) {
      const initialSkills = [
        // Programming
        { name: 'Python', category: 'Programming', proficiency: null, levelLabel: '', order: 1 },
        { name: 'Java', category: 'Programming', proficiency: null, levelLabel: '', order: 2 },
        { name: 'C', category: 'Programming', proficiency: null, levelLabel: '', order: 3 },
        { name: 'JavaScript', category: 'Programming', proficiency: null, levelLabel: '', order: 4 },
        { name: 'SQL', category: 'Programming', proficiency: null, levelLabel: '', order: 5 },

        // Frontend
        { name: 'HTML', category: 'Frontend', proficiency: null, levelLabel: '', order: 1 },
        { name: 'CSS', category: 'Frontend', proficiency: null, levelLabel: '', order: 2 },
        { name: 'React.js', category: 'Frontend', proficiency: null, levelLabel: '', order: 3 },
        { name: 'Tailwind CSS', category: 'Frontend', proficiency: null, levelLabel: '', order: 4 },

        // Backend
        { name: 'FastAPI', category: 'Backend', proficiency: null, levelLabel: '', order: 1 },
        { name: 'Node.js', category: 'Backend', proficiency: null, levelLabel: '', order: 2 },
        { name: 'REST APIs', category: 'Backend', proficiency: null, levelLabel: '', order: 3 },
        { name: 'MongoDB', category: 'Backend', proficiency: null, levelLabel: '', order: 4 },
        { name: 'MySQL', category: 'Backend', proficiency: null, levelLabel: '', order: 5 },

        // Networking
        { name: 'TCP/IP', category: 'Networking', proficiency: null, levelLabel: '', order: 1 },
        { name: 'OSI Model', category: 'Networking', proficiency: null, levelLabel: '', order: 2 },
        { name: 'VLAN', category: 'Networking', proficiency: null, levelLabel: '', order: 3 },
        { name: 'OSPF', category: 'Networking', proficiency: null, levelLabel: '', order: 4 },
        { name: 'DNS', category: 'Networking', proficiency: null, levelLabel: '', order: 5 },
        { name: 'DHCP', category: 'Networking', proficiency: null, levelLabel: '', order: 6 },
        { name: 'Cisco Packet Tracer', category: 'Networking', proficiency: null, levelLabel: '', order: 7 },

        // Cybersecurity
        { name: 'Network Security', category: 'Cybersecurity', proficiency: null, levelLabel: '', order: 1 },
        { name: 'Firewalls', category: 'Cybersecurity', proficiency: null, levelLabel: '', order: 2 },
        { name: 'IDS/IPS', category: 'Cybersecurity', proficiency: null, levelLabel: '', order: 3 },
        { name: 'Network Monitoring', category: 'Cybersecurity', proficiency: null, levelLabel: '', order: 4 },

        // Tools
        { name: 'Git', category: 'Tools', proficiency: null, levelLabel: '', order: 1 },
        { name: 'GitHub', category: 'Tools', proficiency: null, levelLabel: '', order: 2 },
        { name: 'VS Code', category: 'Tools', proficiency: null, levelLabel: '', order: 3 },
        { name: 'Cisco Packet Tracer', category: 'Tools', proficiency: null, levelLabel: '', order: 4 },
        { name: 'Wireshark', category: 'Tools', proficiency: null, levelLabel: '', order: 5 },
      ];
      await Skill.insertMany(initialSkills);
    }

    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      await Project.insertMany([
        {
          title: 'NaviSafe – Smart Safety Route Application',
          category: 'Full Stack & GIS',
          shortDescription:
            'A safety-focused route recommendation application using community feedback and AI-assisted risk scoring to identify safer and unsafe routes.',
          description:
            'NaviSafe is an intelligent safety-aware navigation platform that blends community feedback, geospatial routing, and risk classification to guide commuters along safer travel paths. Built with a React & JavaScript frontend, a FastAPI REST backend, and hybrid MongoDB & MySQL storage for user reports and structured route telemetry.',
          technologies: ['React', 'JavaScript', 'FastAPI', 'REST APIs', 'MongoDB', 'MySQL'],
          highlights: [
            'Predicts route Safety Scores using crowd density, proximity to police stations, and community feedback.',
            'Integrates Leaflet & OpenStreetMap with Dijkstra-based safety-weighted routing and risk-level classification.',
            'Provides emergency routing toward nearby police stations and populated safe zones.',
          ],
          image: '/images/projects/navisafe.svg',
          githubUrl: 'https://github.com/jegadeesh24800-tech',
          liveUrl: '',
          featured: true,
          order: 1,
        },
        {
          title: 'Enterprise Network with OSPF and VLANs',
          category: 'Networking',
          shortDescription:
            'Designed and simulated a three-layer enterprise network architecture with VLAN segmentation across six departments, OSPF routing, DNS, and DHCP.',
          description:
            'A comprehensive three-tier enterprise campus network topology built in Cisco Packet Tracer following Core, Distribution, and Access layer principles. Implements logical broadcast isolation via department VLANs, dynamic IP allocation with DHCP, name resolution via DNS, and resilient dynamic routing using multi-area OSPF.',
          technologies: ['Cisco Packet Tracer', 'OSPF', 'VLAN', 'DNS', 'DHCP', 'TCP/IP'],
          highlights: [
            'Three-layer hierarchical architecture (Core, Distribution, Access) engineered for scalability and redundancy.',
            'Configured VLAN segmentation and inter-VLAN routing for six distinct enterprise departments.',
            'Integrated centralized DNS and DHCP servers with OSPF dynamic routing across routers.',
          ],
          image: '/images/projects/enterprise-network.svg',
          githubUrl: 'https://github.com/jegadeesh24800-tech',
          liveUrl: '',
          featured: true,
          order: 2,
        },
        {
          title: 'DropBridge – Peer-to-Peer File Transfer',
          category: 'Full Stack & WebRTC',
          shortDescription:
            'Browser-to-browser encrypted file transfer application powered by WebRTC Data Channels and a lightweight Node.js signaling server.',
          description:
            'DropBridge enables direct, zero-middleman file sharing between browsers without uploading sensitive payloads to centralized cloud storage. Peers establish secure DTLS-encrypted WebRTC Data Channels coordinated via a lightweight Node.js signaling server for rapid peer discovery and NAT traversal.',
          technologies: ['WebRTC', 'Node.js', 'JavaScript', 'React', 'DTLS Encryption'],
          highlights: [
            'Direct browser-to-browser transfers over WebRTC Data Channels with chunked streaming.',
            'Lightweight Node.js WebSocket signaling server for SDP offer/answer and ICE candidate exchange.',
            'End-to-end encrypted peer communication reducing dependency on centralized file storage.',
          ],
          image: '/images/projects/dropbridge.svg',
          githubUrl: 'https://github.com/jegadeesh24800-tech',
          liveUrl: '',
          featured: true,
          order: 3,
        },
        {
          title: 'Age Prediction from Biometric Data',
          category: 'AI / ML',
          shortDescription:
            'Dual-head deep learning ensemble combining classification and regression to estimate age from facial images using MediaPipe preprocessing.',
          description:
            'Developed a dual-head deep learning architecture combining classification and regression heads for robust facial age estimation. Leverages MediaPipe for accurate face alignment and preprocessing alongside a weighted ensemble of ResNet50, EfficientNet-B0, and MobileNetV2.',
          technologies: ['Python', 'ResNet50', 'EfficientNet-B0', 'MobileNetV2', 'MediaPipe'],
          highlights: [
            'Dual-head neural network combining discrete age-group classification and continuous regression.',
            'Automated facial landmark alignment and normalization via MediaPipe.',
            'Weighted multi-backbone ensemble improving prediction stability across diverse lighting and poses.',
          ],
          image: '/images/projects/biometric-age.svg',
          githubUrl: 'https://github.com/jegadeesh24800-tech',
          liveUrl: '',
          featured: false,
          order: 4,
        },
      ]);
    }

    const certCount = await Certification.countDocuments();
    if (certCount === 0) {
      await Certification.insertMany([
        {
          title: 'CCST Networking Certification',
          issuer: 'Cisco Network Academy',
          status: 'Completed',
          issueDate: '2025',
          credentialId: '',
          credentialUrl: '',
          description:
            'Validates foundational knowledge of networking standards, TCP/IP addressing, switching, routing, and network security.',
          order: 1,
        },
        {
          title: 'JNCIA-Junos (Juniper Networks Certified Associate)',
          issuer: 'Juniper Networks',
          status: 'Completed',
          issueDate: '2025',
          credentialId: '',
          credentialUrl: '',
          description:
            'Covers Junos OS fundamentals, user interface options, routing fundamentals, routing policy, and firewall filters.',
          order: 2,
        },
        {
          title: 'CCNA: Introduction to Networking',
          issuer: 'Cisco Network Academy',
          status: 'In Progress',
          issueDate: 'Currently Learning',
          credentialId: '',
          credentialUrl: '',
          description:
            'Advancing enterprise networking mastery across OSPF, VLANs, ACLs, NAT, IP services, and automation fundamentals.',
          order: 3,
        },
        {
          title: 'Demystifying Networking',
          issuer: 'NPTEL',
          status: 'Completed',
          issueDate: '2024',
          credentialId: '',
          credentialUrl: '',
          description:
            'Completed coursework exploring core computer networking protocols, packet flow, and internet architecture.',
          order: 4,
        },
      ]);
    }

    const timelineCount = await TimelineItem.countDocuments();
    if (timelineCount === 0) {
      await TimelineItem.insertMany([
        {
          type: 'Education',
          title: 'Bachelor of Engineering – Computer Science and Engineering',
          organization: "St Joseph's Institute of Technology (Anna University)",
          location: 'Chennai, Tamil Nadu',
          period: '2023 – 2027',
          scoreOrGrade: 'CGPA: 8.36 / 10',
          description:
            'Full-time undergraduate program focusing on Data Structures & Algorithms, Computer Networks, Operating Systems, DBMS, and Full Stack Software Engineering.',
          highlights: [
            'Maintaining an 8.36/10 CGPA across core computer science and engineering coursework.',
            'Active participant in hackathons, networking labs, and full-stack software projects.',
          ],
          order: 1,
        },
        {
          type: 'Experience',
          title: 'Cisco AICTE Virtual Internship',
          organization: 'Cisco & AICTE',
          location: 'Online',
          period: 'Jun 2025 – Aug 2025',
          scoreOrGrade: '',
          description:
            'Completed an industry-oriented program centered on networking fundamentals, cybersecurity principles, and cloud infrastructure concepts.',
          highlights: [
            'Built and verified multi-subnet topologies and routing configurations in Cisco Packet Tracer.',
            'Applied foundational network security and cloud connectivity concepts to simulated enterprise scenarios.',
          ],
          order: 2,
        },
        {
          type: 'Training',
          title: 'Enterprise Network Design & CLI Training',
          organization: 'NetworkGeeks',
          location: 'Remote / Lab',
          period: '2025',
          scoreOrGrade: '',
          description:
            'Hands-on technical training in enterprise network design, IP addressing, subnetting, routing, DHCP, DNS, NAT, and Cisco device hardening.',
          highlights: [
            'Configured Cisco routers and switches via Cisco CLI with access control lists (ACLs).',
            'Implemented and tested remote administration protocols including Telnet and encrypted SSH.',
          ],
          order: 3,
        },
        {
          type: 'Achievement',
          title: 'Blaze a Trail-3.0 Hackathon (Finalist)',
          organization: 'Blaze a Trail-3.0',
          location: 'India',
          period: '2025',
          scoreOrGrade: 'Finalist',
          description:
            'Selected as a finalist at the Blaze a Trail-3.0 Hackathon for engineering a practical, high-impact technology solution under time constraints.',
          highlights: [
            'Collaborated on end-to-end system architecture, API integration, and live technical presentation.',
          ],
          order: 4,
        },
        {
          type: 'Education',
          title: 'Class XII – State Board',
          organization: 'ONGC Public School',
          location: 'Neravy, Karaikal, Puducherry',
          period: '2022 – 2023',
          scoreOrGrade: 'Percentage: 67%',
          description: 'Higher secondary education with focus on Mathematics, Physics, and Computer Science.',
          highlights: [],
          order: 5,
        },
        {
          type: 'Education',
          title: 'Class X – State Board',
          organization: 'ONGC Public School',
          location: 'Neravy, Karaikal, Puducherry',
          period: '2020 – 2021',
          scoreOrGrade: 'Percentage: 73%',
          description: 'Secondary school certificate completion.',
          highlights: [],
          order: 6,
        },
      ]);
    }
  } catch (error) {
    console.error('Seed error:', error.message);
  }
};
