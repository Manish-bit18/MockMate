export const ROLES = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Scientist',
  'Machine Learning Engineer',
  'DevOps Engineer',
  'Software Engineer',
  'Mobile Developer',
  'Cloud Architect',
  'Cyber Security Analyst',
]

export const EXPERIENCE_LEVELS = [
  { label: 'Fresher', value: 'fresher' },
  { label: 'Junior (1-2 years)', value: 'junior' },
  { label: 'Mid (3-5 years)', value: 'mid' },
  { label: 'Senior (6+ years)', value: 'senior' },
]

export const TECH_STACKS = [
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Python',
  'Java',
  'Go',
  'Rust',
  'SQL',
  'MongoDB',
  'Docker',
  'Kubernetes',
  'AWS',
  'Azure',
  'GraphQL',
  'Redis',
  'PostgreSQL',
  'Firebase',
  'Tailwind CSS',
]

export const DIFFICULTIES = [
  { label: 'Easy', value: 'easy' },
  { label: 'Medium', value: 'medium' },
  { label: 'Hard', value: 'hard' },
]

export const INTERVIEW_TYPES = [
  { label: 'Technical', value: 'technical' },
  { label: 'Behavioral', value: 'behavioral' },
  { label: 'Mixed', value: 'mixed' },
]

export const QUESTION_COUNTS = [5, 10, 15, 20]

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'
