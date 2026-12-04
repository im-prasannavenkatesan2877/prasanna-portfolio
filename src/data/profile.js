/**
 * Central portfolio profile & content configuration.
 * Preserves authentic student identity, contact links, and modular document slots.
 */
export const profileData = {
  brand: {
    firstName: 'PRASANNA',
    lastName: 'VENKATESAN',
    fullName: 'Prasanna Venkatesan',
    yearStanding: 'Second-Year Computer Science Engineering Student',
    heroPhotoPath: '/images/profile.png',
    heroPhotoAlt: 'Portrait of Prasanna Venkatesan in a dark pinstriped suit',
    aboutPhotoPath: '/images/about-photo.png',
    aboutPhotoAlt: 'Portrait of Prasanna Venkatesan in casual knitwear',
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
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'resume', label: 'Resume' },
    { id: 'contact', label: 'Contact' },
  ],

  /**
   * Resume PDF configuration.
   * Place your final PDF inside `public/documents/Prasanna_Venkatesan_Resume.pdf`
   * and set `resumeUrl` to '/documents/Prasanna_Venkatesan_Resume.pdf' when ready.
   */
  documents: {
    heading: 'RESUME.',
    subtitle: 'Academic background, technical foundations, and project journey in one document.',
    resumeUrl: null,
    resumeFileName: 'Prasanna_Venkatesan_Resume.pdf',
    lastUpdated: 'Pending final PDF upload',
    placeholderTitle: 'Resume PDF In Preparation',
    placeholderDescription:
      'My final resume PDF is currently being curated and will be uploaded here soon. Until then, you can explore my skills and projects above or reach out directly via email or LinkedIn.',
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
