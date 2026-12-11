/**
 * Central portfolio profile & content configuration.
 * Preserves authentic student identity, contact links, and modular document slots.
 */

/**
 * Shared personal photograph path used by BOTH the Home/Hero and About Me sections.
 * Source file imported from: C:\Users\prasa\Downloads\Prasanna.jpeg -> public/images/Prasanna.jpeg
 * To update the photograph in the future, replace `/images/Prasanna.jpeg` in `public/images/`
 * or update this single constant.
 */
export const SHARED_PORTRAIT_PATH = '/images/Prasanna.jpeg';

export const profileData = {
  brand: {
    firstName: 'PRASANNA',
    lastName: 'VENKATESAN',
    fullName: 'Prasanna Venkatesan',
    greeting: "HELLO, I'M",
    yearStanding: 'Second-Year Computer Science Engineering Student',
    logoPath: '/images/krishna-logo.png',
    logoAlt: 'Golden Krishna motif emblem on midnight navy',

    // Hero photograph (uses shared portrait, with independent framing controls)
    heroPhotoPath: SHARED_PORTRAIT_PATH,
    heroPhotoAlt: 'Portrait of Prasanna Venkatesan',
    heroPhotoPosition: 'object-[50%_18%]',
    heroPhotoAspect: 'aspect-[4/5]',

    // About Me photograph (intentionally uses the exact same portrait file as Hero,
    // with independent positioning and aspect ratio controls)
    aboutPhotoPath: SHARED_PORTRAIT_PATH,
    aboutPhotoAlt: 'Portrait of Prasanna Venkatesan',
    aboutPhotoPosition: 'object-[50%_14%]',
    aboutPhotoAspect: 'aspect-[4/4.6]',
  },

  typingRoles: [
    'Software Engineering Enthusiast',
    'AI/ML Explorer',
    'Problem Solver',
  ],

  quote: {
    text: 'You have the right to work, but never to its fruits.',
    reference: 'BHAGAVAD GITA · 2.47',
  },

  navigation: [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT ME' },
    { id: 'skills', label: 'SKILLS' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'certifications', label: 'CERTIFICATIONS' },
    { id: 'resume', label: 'RESUME' },
    { id: 'contact', label: 'CONTACT' },
  ],

  /**
   * Resume PDF configuration.
   * Source file imported from: C:\Users\prasa\Downloads\Prasanna_V_Resume.pdf
   * -> public/documents/Prasanna_V_Resume.pdf
   */
  documents: {
    cardTitle: 'My Resume',
    heading: 'MY RESUME',
    subtitle: 'Academic background, technical foundations, and project journey in one document.',
    resumeUrl: '/documents/Prasanna_V_Resume.pdf',
    resumeFileName: 'Prasanna_V_Resume.pdf',
    lastUpdated: 'Available (PDF)',
    placeholderTitle: 'Resume PDF In Preparation',
    placeholderDescription:
      'My final resume PDF will be uploaded here soon. Until then, you can explore my skills and projects above or reach out directly via email or LinkedIn.',
  },

  about: {
    heading: 'ABOUT ME.',
    supportingHeading: 'THE PERSON BEHIND THE CODE.',
    bioTitle: 'About Prasanna',
    paragraphs: [
      'Prasanna Venkatesan is a Computer Science Engineering student with a growing interest in Software Engineering and Artificial Intelligence.',
      'Driven by curiosity and a passion for problem-solving, he enjoys exploring how technology works, understanding complex ideas, and transforming them into meaningful solutions.',
      'His journey is focused on strengthening his foundations in programming, Data Structures and Algorithms, and AI/ML while building projects that connect theory with real-world applications.',
      'He believes in continuous learning, consistency, and the value of creating something meaningful through technology.',
    ],
    highlights: [
      {
        label: 'EDUCATION',
        value: 'B.E. Computer Science Engineering',
      },
      {
        label: 'FOCUS',
        value: 'Software Engineering + AI/ML',
      },
    ],
    philosophy: '"Continuous learning. Consistent progress. Meaningful creation."',
  },

  contact: {
    heading: "LET'S CONNECT.",
    supportingStatement: 'Ideas begin with conversations.',
    description:
      'Open to internship opportunities, collaborations and meaningful projects.',
    email: 'prasanna.venkatesancodes28@gmail.com',
    linkedin: 'https://linkedin.com/in/prasanna-venkatesan-a54717392/',
    github: 'https://github.com/im-prasannavenkatesan2877',
    footerTagline: '"Designed with curiosity. Built with purpose."',
    copyright: '© 2026 Prasanna Venkatesan',
  },
};
