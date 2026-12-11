/**
 * Modular certifications & academic presentations data.
 * All four verified entries live inside the existing Certifications section.
 * Files imported into `public/certificates/` from supplied local paths.
 */
export const certificationsSectionData = {
  heading: 'CERTIFICATIONS.',
  subtitle:
    'Verified coursework certificates and academic presentations.',
};

export const certificationsData = [
  {
    id: 'basics-of-python',
    title: 'Basics of Python',
    category: 'Certificate',
    institution: null,
    assetPath: '/certificates/basics-of-python.jpeg',
    actionLabel: 'View Certificate',
    previewAlt: 'Basics of Python certificate preview',
  },
  {
    id: 'nptel-programming-in-java',
    title: 'NPTEL — Programming in Java',
    category: 'Certificate',
    institution: null,
    assetPath: '/certificates/nptel-java.png',
    actionLabel: 'View Certificate',
    previewAlt: 'NPTEL Programming in Java certificate preview',
  },
  {
    id: 'poster-presentation-panimalar',
    title: 'Poster Presentation',
    category: 'Academic Presentation',
    institution: 'Panimalar Engineering College',
    assetPath: '/certificates/poster-presentation.jpeg',
    actionLabel: 'View',
    previewAlt: 'Poster Presentation at Panimalar Engineering College preview',
  },
  {
    id: 'paper-presentation-velammal',
    title: 'Paper Presentation',
    category: 'Academic Presentation',
    institution: 'Velammal Engineering College',
    assetPath: '/certificates/paper-presentation.jpeg',
    actionLabel: 'View',
    previewAlt: 'Paper Presentation at Velammal Engineering College preview',
  },
];
