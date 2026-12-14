export const TECH_CATALOGUE_ITEMS = [
  {
    id: 'html',
    name: 'HTML',
    color: '#E34F26',
    gradient: 'linear-gradient(145deg, #F16529 0%, #B93815 100%)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="#FFFFFF">
        <path d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3zm14.3 5.9H8.8l.2 2.4h8.1l-.6 6.8-4.5 1.3-4.5-1.3-.3-3.5h2.3l.2 1.8 2.3.6 2.3-.6.3-2.9H7.1L6.5 5.6h11l-.2 2.3z" />
      </svg>
    ),
  },
  {
    id: 'css',
    name: 'CSS',
    color: '#1572B6',
    gradient: 'linear-gradient(145deg, #33A9DC 0%, #115E96 100%)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="#FFFFFF">
        <path d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3zm14.2 5.9-.5 5.8-.5 3.4-4.2 1.2-4.2-1.2-.3-3.3h2.3l.1 1.6 2.1.6 2.1-.6.2-2.5H7.7l-.2-2.2h7.9l.2-2.2H7.3L7.1 5.6h10.3l-.2 2.3z" />
      </svg>
    ),
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    color: '#F7DF1E',
    gradient: 'linear-gradient(145deg, #F7DF1E 0%, #CAAD06 100%)',
    darkText: true,
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="#18181B">
        <path d="M3 3h18v18H3V3zm10.6 14.3c0 1.6-.9 2.4-2.4 2.4-1.3 0-2.1-.7-2.5-1.5l1.4-.8c.3.5.6.9 1.1.9.6 0 .9-.2.9-1.1V11h1.5v6.3zm4.8 2.4c-1.5 0-2.5-.7-3-1.7l1.4-.8c.4.6.8 1 1.6 1 .7 0 1.1-.3 1.1-.8 0-.6-.5-.8-1.3-1.1l-.4-.2c-1.3-.5-2.1-1.2-2.1-2.6 0-1.3 1-2.3 2.5-2.3 1.1 0 1.9.4 2.5 1.4l-1.3.9c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.4.2c1.5.6 2.3 1.3 2.3 2.7 0 1.5-1.2 2.3-2.9 2.3z" />
      </svg>
    ),
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    color: '#3178C6',
    gradient: 'linear-gradient(145deg, #3B82F6 0%, #1E40AF 100%)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="#FFFFFF">
        <path d="M3 3h18v18H3V3zm10.8 9.7H16v-1.5h-6.1v1.5h2.2V19h1.7v-6.3zm5.9 4.5c0-1.2-.7-1.8-2-2.3l-.4-.2c-.7-.3-1-.5-1-.9 0-.4.3-.6.8-.6.5 0 .8.2 1.1.6l1.3-.8c-.5-.8-1.3-1.2-2.4-1.2-1.4 0-2.3.8-2.3 2.1 0 1.2.7 1.8 1.9 2.3l.4.2c.8.3 1.1.5 1.1 1 0 .4-.4.7-1 .7-.7 0-1.2-.3-1.5-.9l-1.3.8c.5 1 1.4 1.5 2.8 1.5 1.6 0 2.5-.8 2.5-2.3z" />
      </svg>
    ),
  },
  {
    id: 'react',
    name: 'React',
    color: '#06B6D4',
    gradient: 'linear-gradient(145deg, #22D3EE 0%, #0E7490 100%)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="#FFFFFF" strokeWidth="1.4">
        <circle cx="12" cy="12" r="2.1" fill="#FFFFFF" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.7" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    color: '#E4E4E7',
    gradient: 'linear-gradient(145deg, #27272A 0%, #09090B 100%)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="#FFFFFF">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm4.8 14.3L9.7 7.2H8.2v9.6h1.3V9.3l6.1 7.8a8.4 8.4 0 0 1-1.3.8l2.5-1.6zm-.5-9.1h-1.3v5.4l1.3 1.7V7.2z" />
      </svg>
    ),
  },
  {
    id: 'tailwind',
    name: 'Tailwind',
    color: '#38BDF8',
    gradient: 'linear-gradient(145deg, #38BDF8 0%, #0369A1 100%)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="#FFFFFF">
        <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.6 13.2 9.5 12 7 12z" />
      </svg>
    ),
  },
  {
    id: 'gsap',
    name: 'GSAP',
    color: '#88CE02',
    gradient: 'linear-gradient(145deg, #A3E635 0%, #3F6212 100%)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="#FFFFFF">
        <circle cx="12" cy="12" r="9.5" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
        <path d="M14.5 9.2c-.6-.6-1.4-.9-2.3-.9-2 0-3.4 1.5-3.4 3.7s1.4 3.7 3.5 3.7c1.6 0 2.7-.9 2.9-2.4h-2.9v-1.4h4.5v.8c0 2.7-1.8 4.6-4.5 4.6-3 0-5.1-2.2-5.1-5.3s2.1-5.3 5.1-5.3c1.4 0 2.7.5 3.6 1.5l-1.4 1z" />
      </svg>
    ),
  },
  {
    id: 'threejs',
    name: 'Three.js',
    color: '#A1A1AA',
    gradient: 'linear-gradient(145deg, #3F3F46 0%, #18181B 100%)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinejoin="round">
        <polygon points="4,4 20,8.5 8.5,20" />
        <polygon points="12,6.2 16,14 8,12" />
      </svg>
    ),
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    color: '#22C55E',
    gradient: 'linear-gradient(145deg, #4ADE80 0%, #15803D 100%)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="#FFFFFF">
        <path d="M12 2 3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2zm0 2.4 6.4 3.7v7.4L12 19.2l-6.4-3.7V8.1L12 4.4z" />
        <path d="M12 7.5 8 9.8v4.4l4 2.3 4-2.3V9.8L12 7.5z" opacity="0.85" />
      </svg>
    ),
  },
  {
    id: 'express',
    name: 'Express',
    color: '#D4D4D8',
    gradient: 'linear-gradient(145deg, #52525B 0%, #18181B 100%)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round">
        <path d="M4 9c0-2 1.5-3.5 3.5-3.5S11 7 11 9.5H4c0 2.5 1.6 4 3.8 4 1.3 0 2.3-.5 3-1.3" />
        <path d="M14 7.5l6 9M20 7.5l-6 9" />
      </svg>
    ),
  },
  {
    id: 'python',
    name: 'Python',
    color: '#3B82F6',
    gradient: 'linear-gradient(145deg, #3B82F6 0%, #1E3A8A 100%)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full">
        <path fill="#FFD43B" d="M11.9 3C7.9 3 8.1 4.7 8.1 4.7v1.8h3.9v.5H6.6S3.8 6.7 3.8 10.7s2.4 3.8 2.4 3.8h1.5v-1.9s-.1-2.5 2.4-2.5h3.8s2.2.1 2.2-2.1V5s.3-2-4.2-2zm-2.1 1.2a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z" />
        <path fill="#93C5FD" d="M12.1 21c4 0 3.8-1.7 3.8-1.7v-1.8H12v-.5h5.4s2.8.3 2.8-3.7-2.4-3.8-2.4-3.8h-1.5v1.9s.1 2.5-2.4 2.5h-3.8s-2.2-.1-2.2 2.1V19s-.3 2 4.2 2zm2.1-1.2a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4z" />
      </svg>
    ),
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    color: '#10B981',
    gradient: 'linear-gradient(145deg, #34D399 0%, #065F46 100%)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="#FFFFFF">
        <path d="M12 2.5c-.4 1.6-4.8 5.2-4.8 10.3 0 3.7 2.4 6.4 4.3 7.4l.5 1.8.5-1.8c1.9-1 4.3-3.7 4.3-7.4 0-5.1-4.4-8.7-4.8-10.3zm0 14.8V8.5c0-.3.4-.3.4 0v8.8h-.4z" />
      </svg>
    ),
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    color: '#60A5FA',
    gradient: 'linear-gradient(145deg, #3B82F6 0%, #1D4ED8 100%)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 9c0-3-2.2-5-5-5S7 6 7 9c0 3.5 2 6.5 3.5 8.5v2c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5v-2C15 15.5 17 12.5 17 9z" />
        <circle cx="10" cy="8.5" r="0.8" fill="#FFFFFF" />
        <circle cx="14" cy="8.5" r="0.8" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: 'git',
    name: 'Git',
    color: '#F05032',
    gradient: 'linear-gradient(145deg, #F97316 0%, #B91C1C 100%)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full">
        <rect x="5" y="5" width="14" height="14" rx="2.5" transform="rotate(45 12 12)" fill="#FFFFFF" />
        <circle cx="12" cy="8.5" r="1.4" fill="#F05032" />
        <circle cx="12" cy="15.5" r="1.4" fill="#F05032" />
        <circle cx="15.3" cy="12" r="1.4" fill="#F05032" />
        <path d="M12 8.5v7M12 8.5l3.3 3.5" stroke="#F05032" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'github',
    name: 'GitHub',
    color: '#E4E4E7',
    gradient: 'linear-gradient(145deg, #3F3F46 0%, #09090B 100%)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="#FFFFFF">
        <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" />
      </svg>
    ),
  },
  {
    id: 'docker',
    name: 'Docker',
    color: '#0EA5E9',
    gradient: 'linear-gradient(145deg, #38BDF8 0%, #0369A1 100%)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="#FFFFFF">
        <rect x="6" y="9.5" width="2.6" height="2.4" rx="0.4" />
        <rect x="9.3" y="9.5" width="2.6" height="2.4" rx="0.4" />
        <rect x="12.6" y="9.5" width="2.6" height="2.4" rx="0.4" />
        <rect x="9.3" y="6.5" width="2.6" height="2.4" rx="0.4" />
        <rect x="12.6" y="6.5" width="2.6" height="2.4" rx="0.4" />
        <path d="M3.5 13h15.6c1.2 0 1.9-.6 2.3-1.4-.6-.4-1.4-.4-1.9-.2-.2-.9-.8-1.7-1.4-2.1-.5.6-.7 1.4-.5 2.1-.5.3-1.2.4-2 .4H3.5V13zm.9.9C5 17 7.8 18.8 11.4 18.8c4.4 0 7.8-2 9.1-5.6H4.4z" />
      </svg>
    ),
  },
  {
    id: 'figma',
    name: 'Figma',
    color: '#EC4899',
    gradient: 'linear-gradient(145deg, #27272A 0%, #111115 100%)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full">
        <path fill="#F24E1E" d="M8.5 3.5H12V9H8.5a2.75 2.75 0 1 1 0-5.5z" />
        <path fill="#FF7262" d="M12 3.5h3.5a2.75 2.75 0 1 1 0 5.5H12V3.5z" />
        <path fill="#A259FF" d="M8.5 9H12v5.5H8.5a2.75 2.75 0 1 1 0-5.5z" />
        <path fill="#1ABCFE" d="M17.5 11.75a2.75 2.75 0 1 1-5.5 0 2.75 2.75 0 0 1 5.5 0z" />
        <path fill="#0ACF83" d="M8.5 14.5H12v2.75a2.75 2.75 0 1 1-3.5-2.75z" />
      </svg>
    ),
  },
];
