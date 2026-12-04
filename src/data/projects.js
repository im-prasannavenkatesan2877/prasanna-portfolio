/**
 * Modular projects data.
 *
 * Future-ready schema:
 * Each project supports optional fields (`techStack`, `githubUrl`, `liveUrl`,
 * `screenshots`, `detailedDescription`). Keep them omitted/null until real
 * assets or links exist—ProjectCard renders optional elements ONLY when supplied.
 */
export const projectsSectionData = {
  heading: 'SELECTED PROJECTS.',
};

export const projectsData = [
  {
    id: 'medi-buddy',
    number: 'PROJECT 01',
    name: 'MEDI BUDDY',
    status: 'AVAILABLE',
    category: 'Wellness · Application',
    description:
      'A meditation and wellness application designed to encourage calmness, mindfulness and consistent practice.',
    motif: 'wellness',
    // Future optional fields:
    // techStack: [],
    // githubUrl: null,
    // liveUrl: null,
    // screenshots: [],
    // detailedDescription: null,
  },
  {
    id: 'skyguard-ai',
    number: 'PROJECT 02',
    name: 'SKYGUARD AI',
    status: 'UNDER DEVELOPMENT',
    category: 'Artificial Intelligence · Weather Intelligence',
    description:
      'An AI-based weather anomaly and monitoring project currently under development.',
    motif: 'weather',
  },
  {
    id: 'magnifai',
    number: 'PROJECT 03',
    name: 'MAGNIFAI',
    status: 'PLANNED',
    category: 'AI/ML · Computer Vision',
    description:
      'A planned project exploring the detection of AI-generated and manipulated images.',
    motif: 'vision',
  },
];
