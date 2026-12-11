/**
 * Certifications data — sequential order 01..04.
 * Exact file paths mapped from supplied documents:
 * 01 -> C:\Users\prasa\Downloads\Basics of pythom.jpeg
 * 02 -> C:\Users\prasa\Pictures\Screenshots\nptel.png
 * 03 -> C:\Users\prasa\Downloads\velammal campus.jpeg
 * 04 -> C:\Users\prasa\Downloads\poster.jpeg
 */
export const certificationsSectionData = {
  heading: 'Certifications',
  subtitle: 'A sequential record of verified certificates and academic presentations.',
};

export const certificationsData = [
  {
    id: 'basics-of-python',
    number: '01',
    title: 'Basics of Python',
    filePath: '/certificates/basics-of-python.jpeg',
    downloadName: 'Basics_of_Python_Certificate.jpeg',
    fileType: 'image',
  },
  {
    id: 'nptel-programming-in-java',
    title: 'NPTEL: Programming in Java',
    number: '02',
    filePath: '/certificates/nptel-java.png',
    downloadName: 'NPTEL_Programming_in_Java.png',
    fileType: 'image',
  },
  {
    id: 'paper-presentation',
    number: '03',
    title: 'Paper Presentation',
    filePath: '/certificates/paper-presentation.jpeg',
    downloadName: 'Paper_Presentation.jpeg',
    fileType: 'image',
  },
  {
    id: 'poster-presentation',
    number: '04',
    title: 'Poster Presentation',
    filePath: '/certificates/poster-presentation.jpeg',
    downloadName: 'Poster_Presentation.jpeg',
    fileType: 'image',
  },
];
