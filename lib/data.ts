export const profile = {
  name: 'Patel Manthan Bhavanbhai',
  firstName: 'Manthan',
  lastName: 'Patel',
  initials: 'MP',
  tagline: 'Full-Stack Web Developer | MERN Stack',
  role: 'Web Developer Intern',
  location: 'Pansora, Anand, Gujarat, India',
  status: 'Interning at Jinarth Infotech',
  roles: ['Full-Stack Web Developer', 'MERN Stack Developer', 'Web Developer Intern'],
  heroIntro:
    'BCA student and web developer building practical, responsive applications with React, Node.js, and MongoDB.',
  about: [
    'I am pursuing a Bachelor of Computer Applications (BCA) at Dharmsinh Desai University, with an expected graduation in 2028.',
    'I am a web developer intern at Jinarth Infotech and build full-stack applications using React.js, Node.js, Express.js, and MongoDB. I also design clear, responsive interfaces with Figma.',
  ],
  resumeUrl: '/resume',
}

export const contact = {
  phone: '',
  email: 'manthanpatel6905@gmail.com',
  linkedin: 'https://linkedin.com/in/patel-manthan-536726420',
  github: 'https://github.com/manthanpatel6905-dev',
  location: 'Pansora, Anand, Gujarat, India',
  whatsapp: '',
}

export const education = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Dharmsinh Desai University',
    period: 'Expected Graduation: 2028',
    detail: 'Studying programming, web technologies and software development.',
  },
]

export const experience = [
  {
    role: 'Web Developer Intern',
    company: 'Jinarth Infotech',
    website: 'https://www.jinarthinfotech.com',
    period: 'Present · Vallabh Vidyanagar, Anand, Gujarat',
    responsibilities: [
      'Developing and maintaining responsive web interfaces for real-world projects',
      'Collaborating with the development team to implement features and resolve issues',
      'Applying HTML, CSS, JavaScript, and modern frameworks in an industry environment',
    ],
  },
]

export type SkillGroup = {
  category: string
  items: string[]
}

export const skills: SkillGroup[] = [
  { category: 'Languages', items: ['JavaScript', 'Java', 'C++', 'Python'] },
  { category: 'Frontend', items: ['HTML', 'CSS', 'React.js'] },
  { category: 'Backend', items: ['Node.js', 'Express.js', '.NET'] },
  { category: 'Database', items: ['MongoDB', 'Mongoose'] },
  { category: 'UI / UX', items: ['Figma', 'UI/UX Design'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'Android Studio'] },
]

export type Project = {
  id: string
  title: string
  description: string
  tech: string[]
  image: string
  github: string
  demo: string
  featured?: boolean
}

export const projects: Project[] = [
  { id: 'p1', title: 'TimberPro', description: 'Timber management and billing system.', tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'], image: '/projects/p1.svg', github: '', demo: '' },
  { id: 'p2', title: 'UniBill', description: 'Multi-business billing platform.', tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'], image: '/projects/p2.svg', github: '', demo: '' },
  { id: 'p3', title: 'Share Market Portfolio Management System', description: 'Stock portfolio, transactions and profit/loss management.', tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'], image: '/projects/p3.svg', github: '', demo: '' },
  { id: 'p4', title: 'Beverage Shop Management System', description: 'Products, customers, sales and inventory management.', tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'], image: '/projects/p4.svg', github: '', demo: '' },
  { id: 'p5', title: 'LaundryFlow', description: 'Laundry service management UI/UX application.', tech: ['Figma'], image: '/projects/p5.svg', github: '', demo: '' },
]

export type Certification = {
  title: string
  issuer: string
  year: string
}

export const certifications: Certification[] = []

export type Achievement = {
  title: string
  description: string
}

export const achievements: Achievement[] = [
  { title: 'Typing speed competition', description: 'Organized a college-level typing speed competition.' },
  { title: 'Event coordination', description: 'Experience in coordinating college events.' },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'More', href: '#more' },
  { label: 'Contact', href: '#contact' },
]
