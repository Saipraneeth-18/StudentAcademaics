import type { LucideIcon } from 'lucide-react';
import { Beaker, Book, Briefcase, Code, Dna, Film, Palette } from 'lucide-react';

// Types
export type Department = {
  id: string;
  name: string;
  icon: LucideIcon;
  goals: string;
};

export type User = {
  id: string;
  name: string;
  departmentId: string;
  avatarUrl: string;
  imageHint: string;
};

export type Milestone = {
  id: string;
  title: string;
  status: 'completed' | 'in-progress' | 'not-started';
  dueDate: string;
  progress: number;
};

export type Initiative = {
  id: string;
  title: string;
  description: string;
  status: 'Active' | 'Completed' | 'Planning';
  departmentIds: string[];
  leadId: string;
  participantIds: string[];
  milestones: Milestone[];
  startDate: string;
  projectSetup: {
    timeline: string;
    roles: string;
    approvalProcess: string;
  };
};

export type Resource = {
  id: string;
  title: string;
  type: 'Syllabus' | 'Research Paper' | 'Tool' | 'Grant';
  departmentId: string;
  url: string;
};

// Data
export const departments: Department[] = [
  { id: 'cs', name: 'Computer Science', icon: Code, goals: "Develop cutting-edge software and AI solutions. Focus on machine learning, data structures, and algorithms to push the boundaries of technology." },
  { id: 'bio', name: 'Biology', icon: Dna, goals: "Explore the fundamental principles of life and living organisms. Research in genetics, molecular biology, and ecology to understand complex biological systems." },
  { id: 'art', name: 'Fine Arts', icon: Palette, goals: "Foster creativity and artistic expression through various mediums. Encourage critical thinking and visual communication to create impactful art." },
  { id: 'chem', name: 'Chemistry', icon: Beaker, goals: "Investigate the properties of matter and the changes it undergoes. Focus on analytical, organic, and inorganic chemistry to solve real-world problems." },
  { id: 'hum', name: 'Humanities', icon: Book, goals: "Study human culture, history, and philosophy. Analyze literature, languages, and societal structures to gain a deeper understanding of the human experience." },
  { id: 'biz', name: 'Business', icon: Briefcase, goals: "Prepare future leaders with skills in finance, marketing, and management. Emphasize ethical practices and innovative business strategies for a global market." },
  { id: 'film', name: 'Film Studies', icon: Film, goals: "Analyze the art and history of cinema. Develop storytelling and production skills to create compelling narratives for the screen." },
];

export const users: User[] = [
  { id: 'user1', name: 'Dr. Evelyn Reed', departmentId: 'cs', avatarUrl: 'https://picsum.photos/seed/user1/100/100', imageHint: 'woman professor' },
  { id: 'user2', name: 'Dr. Samuel Chen', departmentId: 'bio', avatarUrl: 'https://picsum.photos/seed/user2/100/100', imageHint: 'man professor' },
  { id: 'user3', name: 'Prof. Anya Sharma', departmentId: 'art', avatarUrl: 'https://picsum.photos/seed/user3/100/100', imageHint: 'woman artist' },
  { id: 'user4', name: 'Dr. Ben Carter', departmentId: 'chem', avatarUrl: 'https://picsum.photos/seed/user4/100/100', imageHint: 'scientist' },
  { id: 'user5', name: 'Prof. Chloe Davis', departmentId: 'hum', avatarUrl: 'https://picsum.photos/seed/user5/100/100', imageHint: 'professor library' },
  { id: 'user6', name: 'Dr. Marcus Webb', departmentId: 'biz', avatarUrl: 'https://picsum.photos/seed/user6/100/100', imageHint: 'man business' },
  { id: 'user7', name: 'Prof. Lena Petrova', departmentId: 'film', avatarUrl: 'https://picsum.photos/seed/user7/100/100', imageHint: 'woman director' },
  { id: 'user8', name: 'Dr. Kenji Tanaka', departmentId: 'cs', avatarUrl: 'https://picsum.photos/seed/user8/100/100', imageHint: 'asian professor' },
];

export const initiatives: Initiative[] = [
  {
    id: 'ai-art-synthesis',
    title: 'AI-Generated Art & Synthesis',
    description: 'A collaborative project between the Computer Science and Fine Arts departments to explore generative adversarial networks for creating novel visual art.',
    status: 'Active',
    departmentIds: ['cs', 'art'],
    leadId: 'user1',
    participantIds: ['user1', 'user3', 'user8'],
    startDate: '2023-09-01',
    milestones: [
      { id: 'm1', title: 'Initial Research & Team Formation', status: 'completed', dueDate: '2023-09-15', progress: 100 },
      { id: 'm2', title: 'Model Development v1', status: 'completed', dueDate: '2023-11-01', progress: 100 },
      { id: 'm3', title: 'Artistic Curation of Generated Images', status: 'in-progress', dueDate: '2024-01-20', progress: 75 },
      { id: 'm4', title: 'Gallery Exhibition Proposal', status: 'not-started', dueDate: '2024-03-01', progress: 10 },
    ],
    projectSetup: {
      timeline: 'Phase 1: Research (2 weeks), Phase 2: Development (6 weeks), Phase 3: Curation (8 weeks), Phase 4: Exhibition Planning (4 weeks).',
      roles: 'Dr. Reed: Lead ML Engineer, Prof. Sharma: Lead Art Curator, Dr. Tanaka: Support Engineer.',
      approvalProcess: 'Requires sign-off from both the Dean of Engineering and the Dean of Fine Arts. Monthly progress reports to be submitted to both departments.',
    }
  },
  {
    id: 'bio-ethics-narrative',
    title: 'Bio-Ethics in Modern Narratives',
    description: 'An interdisciplinary course co-taught by the Biology and Humanities departments focusing on ethical dilemmas presented by advancements in biotechnology as seen in literature and film.',
    status: 'Planning',
    departmentIds: ['bio', 'hum', 'film'],
    leadId: 'user2',
    participantIds: ['user2', 'user5', 'user7'],
    startDate: '2024-08-15',
    milestones: [
      { id: 'm1', title: 'Syllabus Draft', status: 'in-progress', dueDate: '2024-03-30', progress: 40 },
      { id: 'm2', title: 'Reading List Finalization', status: 'not-started', dueDate: '2024-04-30', progress: 0 },
      { id: 'm3', title: 'Course Approval Submission', status: 'not-started', dueDate: '2024-05-15', progress: 0 },
    ],
    projectSetup: {
      timeline: 'Syllabus Development: 4 weeks. Course Approval: 6 weeks. Resource Gathering: 4 weeks.',
      roles: 'Dr. Chen: Lead, Biology curriculum. Prof. Davis: Lead, Humanities curriculum. Prof. Petrova: Film selection and analysis lead.',
      approvalProcess: 'Approval required from the curriculum committees of the College of Science, College of Liberal Arts, and School of Cinematic Arts.',
    }
  },
  {
    id: 'startup-accelerator',
    title: 'Sustainable Tech Accelerator',
    description: 'A joint venture between Business and Chemistry to create a startup accelerator program for green-tech innovations.',
    status: 'Active',
    departmentIds: ['biz', 'chem'],
    leadId: 'user6',
    participantIds: ['user4', 'user6'],
    startDate: '2023-10-10',
    milestones: [
        { id: 'm1', title: 'Program Charter', status: 'completed', dueDate: '2023-11-01', progress: 100 },
        { id: 'm2', title: 'First Cohort Recruitment', status: 'completed', dueDate: '2024-01-15', progress: 100 },
        { id: 'm3', title: 'Mentor Matching', status: 'in-progress', dueDate: '2024-02-28', progress: 90 },
        { id: 'm4', title: 'Demo Day Preparation', status: 'not-started', dueDate: '2024-04-15', progress: 0 },
    ],
    projectSetup: {
        timeline: 'Q4 2023: Program Setup. Q1 2024: Cohort Recruitment & Onboarding. Q2 2024: Mentorship & Development.',
        roles: 'Dr. Webb: Program Director. Dr. Carter: Lead Technical Mentor.',
        approvalProcess: 'Initial approval from the Dean of Business and Dean of Physical Sciences. Ongoing oversight by a joint advisory board.',
    }
  },
  {
    id: 'digital-humanities-archive',
    title: 'Digital Humanities Archive',
    description: 'A project to digitize and create an interactive online archive of historical texts, involving the Humanities and Computer Science departments.',
    status: 'Completed',
    departmentIds: ['hum', 'cs'],
    leadId: 'user5',
    participantIds: ['user5', 'user1', 'user8'],
    startDate: '2022-01-15',
     milestones: [
        { id: 'm1', title: 'Platform Scoping', status: 'completed', dueDate: '2022-02-15', progress: 100 },
        { id: 'm2', title: 'Development', status: 'completed', dueDate: '2022-08-01', progress: 100 },
        { id: 'm3', title: 'Content Digitization', status: 'completed', dueDate: '2023-01-15', progress: 100 },
        { id: 'm4', title: 'Public Launch', status: 'completed', dueDate: '2023-03-01', progress: 100 },
    ],
    projectSetup: {
        timeline: 'Six months for platform development, followed by six months of content digitization and population.',
        roles: 'Prof. Davis: Project Lead. Dr. Reed: Technical Lead.',
        approvalProcess: 'Approved by the Library and Information Technology steering committee.',
    }
  },
];

export const resources: Resource[] = [
    { id: 'res1', title: 'Intro to ML Syllabus', type: 'Syllabus', departmentId: 'cs', url: '#' },
    { id: 'res2', title: 'CRISPR-Cas9 Review', type: 'Research Paper', departmentId: 'bio', url: '#' },
    { id: 'res3', title: 'Post-Modernism in Art', type: 'Research Paper', departmentId: 'art', url: '#' },
    { id: 'res4', title: 'NSF Grant for Interdisciplinary Research', type: 'Grant', departmentId: 'biz', url: '#' },
    { id: 'res5', title: 'Organic Synthesis Toolkit', type: 'Tool', departmentId: 'chem', url: '#' },
];
