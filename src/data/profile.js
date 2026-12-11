/**
 * Central portfolio profile & content configuration.
 * Shared portrait path used by BOTH Home/Hero and About Me sections.
 * Source file: C:\Users\prasa\Downloads\Prasanna.jpeg -> public/images/Prasanna.jpeg
 */
export const SHARED_PORTRAIT_PATH = '/images/Prasanna.jpeg';

export const profileData = {
  brand: {
    firstName: 'PRASANNA',
    lastName: 'VENKATESAN',
    fullName: 'Prasanna Venkatesan',
    greeting: "HELLO, I'M",
    yearStanding: 'Second-Year Computer Science Engineering Student',

    // Shared portrait reused in both Hero and About Me with independent framing
    heroPhotoPath: SHARED_PORTRAIT_PATH,
    heroPhotoAlt: 'Portrait of Prasanna Venkatesan',
    heroPhotoPosition: 'object-[50%_18%]',
    heroPhotoAspect: 'aspect-[4/5]',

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

  // Strictly limited to the 7 requested sections in exact order
  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Me' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'resume', label: 'Resume' },
    { id: 'contact', label: 'Contact' },
  ],

  /**
   * Resume PDF configuration.
   * Source file: C:\Users\prasa\Downloads\Prasanna_V_Resume (1).pdf
   * -> public/documents/Prasanna_V_Resume.pdf
   */
  documents: {
    heading: 'Resume',
    subtitle:
      'View my resume directly online or download a PDF copy for further review.',
    resumeUrl: '/documents/Prasanna_V_Resume.pdf',
    resumeFileName: 'Prasanna_V_Resume.pdf',
    unavailableTitle: 'Resume Currently Unavailable',
    unavailableDescription:
      'The resume PDF could not be loaded right now. This section is ready once the file is available.',
  },

  about: {
    heading: 'About Me',
    supportingHeading: 'The person behind the code.',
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
    heading: "Let's Connect.",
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
