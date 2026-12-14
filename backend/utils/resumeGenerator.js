import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';
import { RESUME_DIR } from '../middleware/uploadMiddleware.js';

export const generateDefaultResumePdf = async () => {
  const filename = 'Jegadeesh_M_Resume.pdf';
  const filePath = path.join(RESUME_DIR, filename);

  if (fs.existsSync(filePath)) {
    const stats = fs.statSync(filePath);
    return {
      filename,
      originalName: filename,
      url: `/uploads/resumes/${filename}`,
      size: stats.size,
      updatedAt: stats.mtime,
    };
  }

  await new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 48, size: 'A4' });
    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    doc.fontSize(20).font('Helvetica-Bold').text('Jegadeesh M', { align: 'center' });
    doc
      .fontSize(9.5)
      .font('Helvetica')
      .fillColor('#334155')
      .text(
        '+91 9791551865 | jegadeesh24800@gmail.com | linkedin.com/in/jegadeeshm05 | github.com/jegadeesh24800-tech',
        { align: 'center' }
      );
    doc.moveDown(0.8);

    const sectionHeader = (title) => {
      doc.fillColor('#0f172a').fontSize(12).font('Helvetica-Bold').text(title);
      doc
        .moveTo(doc.x, doc.y + 1)
        .lineTo(547, doc.y + 1)
        .strokeColor('#cbd5e1')
        .stroke();
      doc.moveDown(0.4);
    };

    sectionHeader('Summary');
    doc
      .fontSize(9.5)
      .font('Helvetica')
      .fillColor('#1e293b')
      .text(
        'Aspiring engineer and programmer with strong problem-solving skills in Data Structures and Algorithms (DSA), and hands-on experience in enterprise network design, routing and switching, and cloud fundamentals. Strong foundation in TCP/IP, subnetting, and network security, backed by Cisco and Juniper certifications, with additional exposure to programming and database technologies.'
      );
    doc.moveDown(0.7);

    sectionHeader('Education');
    doc.font('Helvetica-Bold').fontSize(10).text("St Joseph's Institute of Technology (2023 - 2027)");
    doc
      .font('Helvetica')
      .fontSize(9.5)
      .text('BE, Computer Science and Engineering (Full-time) - Anna University - CGPA: 8.36/10 | Chennai, Tamil Nadu');
    doc.moveDown(0.3);
    doc.font('Helvetica-Bold').fontSize(10).text('ONGC Public School (2022 - 2023)');
    doc.font('Helvetica').fontSize(9.5).text('Class XII - State Board - Percentage: 67% | Neravy, Karaikal, Puducherry');
    doc.moveDown(0.3);
    doc.font('Helvetica-Bold').fontSize(10).text('ONGC Public School (2020 - 2021)');
    doc.font('Helvetica').fontSize(9.5).text('Class X - State Board - Percentage: 73% | Neravy, Karaikal, Puducherry');
    doc.moveDown(0.7);

    sectionHeader('Technical Skills');
    doc.fontSize(9.5).font('Helvetica');
    doc.text('Programming: Python, Java, C, JavaScript, SQL, Socket Programming');
    doc.text('Frontend & Backend: HTML, CSS, React.js, Tailwind CSS, FastAPI, Node.js, REST APIs, MongoDB, MySQL');
    doc.text('Networking & Security: TCP/IP, OSI Model, VLAN, OSPF, DHCP, DNS, Firewalls, IDS/IPS, Network Monitoring');
    doc.text('Tools / Platforms: Git, GitHub, VS Code, Cisco Packet Tracer, Wireshark');
    doc.moveDown(0.7);

    sectionHeader('Experience');
    doc.font('Helvetica-Bold').fontSize(10).text('Cisco AICTE Internship (Jun 2025 - Aug 2025 | Online)');
    doc
      .font('Helvetica')
      .fontSize(9.5)
      .text('- Completed an industry-oriented online program focused on networking fundamentals, cybersecurity basics, and cloud concepts.')
      .text('- Gained hands-on experience with Cisco Packet Tracer.');
    doc.moveDown(0.3);
    doc.font('Helvetica-Bold').fontSize(10).text('NetworkGeeks');
    doc
      .font('Helvetica')
      .fontSize(9.5)
      .text('- Worked on enterprise network design and configuration, covering IP addressing, subnetting, routing, DHCP, DNS, NAT, and network devices.')
      .text('- Gained hands-on exposure to Cisco CLI, access control, and remote-access protocols such as Telnet and SSH.');
    doc.moveDown(0.7);

    sectionHeader('Projects');
    doc.font('Helvetica-Bold').fontSize(10).text('NaviSafe - Smart Safety Route Application');
    doc
      .font('Helvetica')
      .fontSize(9.5)
      .text('- Safety-aware navigation application using community feedback, FastAPI, React, MongoDB, and MySQL.');
    doc.moveDown(0.25);
    doc.font('Helvetica-Bold').fontSize(10).text('Enterprise Network with OSPF and VLANs');
    doc
      .font('Helvetica')
      .fontSize(9.5)
      .text('- Three-layer network architecture (Core, Distribution, Access) with VLAN segmentation for six departments, OSPF routing, DNS, and DHCP in Cisco Packet Tracer.');
    doc.moveDown(0.25);
    doc.font('Helvetica-Bold').fontSize(10).text('DropBridge - Peer-to-Peer File Transfer');
    doc
      .font('Helvetica')
      .fontSize(9.5)
      .text('- Browser-to-browser encrypted file transfer using WebRTC Data Channels and a Node.js signaling server.');
    doc.moveDown(0.7);

    sectionHeader('Certifications & Achievements');
    doc
      .font('Helvetica')
      .fontSize(9.5)
      .text('- CCST Networking Certification - Cisco Network Academy')
      .text('- JNCIA-Junos - Juniper Networks Certified Associate')
      .text('- CCNA: Introduction to Networking - Cisco Network Academy (In Progress)')
      .text('- Demystifying Networking - NPTEL')
      .text('- Blaze a Trail-3.0 (Finalist) - Hackathon (2025)');

    doc.end();
    stream.on('finish', resolve);
    stream.on('error', reject);
  });

  const stats = fs.statSync(filePath);
  return {
    filename,
    originalName: filename,
    url: `/uploads/resumes/${filename}`,
    size: stats.size,
    updatedAt: stats.mtime,
  };
};
