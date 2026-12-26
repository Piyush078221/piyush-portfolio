import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Project from './models/Project.js';

dotenv.config();

const sampleProjects = [
  {
    title: 'MoneyMate – Full-Stack Personal Finance PWA',
    description:
      'A responsive, installable PWA for managing accounts, income, expenses, and categories with automated balance summaries, date filters, and category-wise spending analytics. Secured with JWT auth, bcryptjs password hashing, and Zod validation, with lazy-loaded React routes for faster performance.',
    techStack: [
      'React',
      'Node.js',
      'Express',
      'Prisma ORM',
      'PostgreSQL (Neon)',
      'JWT',
      'Postman',
      'PWA',
    ],
    imageUrl: '',
    liveUrl: 'https://moneymate-frontend-5nor.onrender.com',
    githubUrl: 'https://github.com/Piyush078221/MoneyMate',
    featured: true,
  },
  {
    title: 'ClassPlus Enterprise Trading & Back-Office Application',
    description:
      'Contributed to an enterprise trading and back-office platform at RTV Tech Systems, working on funds/payment processing, pay-in reconciliation, auction file uploads, and product configuration. Supported the MS SQL Server to PostgreSQL migration and VAPT security remediation (including IIS hardening and fixing an authentication-bypass vulnerability).',
    techStack: [
      'ASP.NET Web Forms',
      'C#',
      'JavaScript',
      'Bootstrap',
      'MS SQL Server',
      'PostgreSQL',
      'Burp Suite',
    ],
    imageUrl: '',
    liveUrl: '',
    githubUrl: '',
    featured: true,
  },
  {
    title: 'Marvel Multiverse Explorer',
    description:
      'An interactive multiverse-themed web interface featuring a character codex, incursion log, faction cards, and real-time Server-Sent Events.',
    techStack: ['React', 'Tailwind CSS', 'SSE'],
    imageUrl: '',
    liveUrl: '',
    githubUrl: '',
    featured: true,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Project.deleteMany({});
    await Project.insertMany(sampleProjects);
    console.log('Projects seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err.message);
    process.exit(1);
  }
};

seedDB();