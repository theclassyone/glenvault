export interface LevelMeta {
  name: string;
  description: string;
}

export interface SubjectMeta {
  id: string;
  name: string;
  description: string;
}

const levelCatalog: Record<string, LevelMeta> = {
  IGCSE: {
    name: "IGCSE",
    description: "International General Certificate of Secondary Education",
  },
  OLEVEL: {
    name: "O Level",
    description: "Ordinary Level Qualifications",
  },
  AS: {
    name: "AS Level",
    description: "Advanced Subsidiary Level",
  },
  A2: {
    name: "A2 Level",
    description: "Advanced Level Full Qualification",
  },
};

const subjectCatalog: Record<string, SubjectMeta[]> = {
  IGCSE: [
    { id: "mathematics", name: "Mathematics", description: "Core maths papers and variants" },
    { id: "additional-mathematics", name: "Additional Mathematics", description: "Higher-level maths papers" },
    { id: "physics", name: "Physics", description: "Theory, practical and MCQ papers" },
    { id: "chemistry", name: "Chemistry", description: "Theory, practical and MCQ papers" },
    { id: "biology", name: "Biology", description: "Theory, practical and MCQ papers" },
    { id: "combined-science", name: "Combined Science", description: "Integrated science papers" },
    { id: "computer-science", name: "Computer Science", description: "Theory and problem-solving papers" },
    { id: "english-language", name: "English Language", description: "Language and writing papers" },
    { id: "economics", name: "Economics", description: "Micro and macroeconomics papers" },
    { id: "business-studies", name: "Business Studies", description: "Business concepts and case-based papers" },
  ],
  OLEVEL: [
    { id: "mathematics", name: "Mathematics", description: "Core maths papers and variants" },
    { id: "additional-mathematics", name: "Additional Mathematics", description: "Higher-level maths papers" },
    { id: "physics", name: "Physics", description: "Theory, practical and MCQ papers" },
    { id: "chemistry", name: "Chemistry", description: "Theory, practical and MCQ papers" },
    { id: "biology", name: "Biology", description: "Theory, practical and MCQ papers" },
    { id: "combined-science", name: "Combined Science", description: "Integrated science papers" },
    { id: "computer-science", name: "Computer Science", description: "Theory and problem-solving papers" },
    { id: "english-language", name: "English Language", description: "Language and writing papers" },
    { id: "economics", name: "Economics", description: "Micro and macroeconomics papers" },
    { id: "business-studies", name: "Business Studies", description: "Business concepts and case-based papers" },
  ],
  AS: [
    { id: "mathematics", name: "Mathematics", description: "Pure and applied maths papers" },
    { id: "further-mathematics", name: "Further Mathematics", description: "Advanced pure and mechanics papers" },
    { id: "physics", name: "Physics", description: "Theory, practical and structured papers" },
    { id: "chemistry", name: "Chemistry", description: "Theory, practical and structured papers" },
    { id: "biology", name: "Biology", description: "Theory, practical and structured papers" },
    { id: "computer-science", name: "Computer Science", description: "Theory and computational papers" },
    { id: "economics", name: "Economics", description: "Data response and essay papers" },
    { id: "business", name: "Business", description: "Business analysis and case papers" },
    { id: "law", name: "Law", description: "Legal sources and scenario-based papers" },
    { id: "criminology", name: "Criminology", description: "Crime analysis and policy papers" },
    { id: "psychology", name: "Psychology", description: "Research methods and theory papers" },
  ],
  A2: [
    { id: "mathematics", name: "Mathematics", description: "Pure and applied maths papers" },
    { id: "further-mathematics", name: "Further Mathematics", description: "Advanced pure and mechanics papers" },
    { id: "physics", name: "Physics", description: "Theory, practical and structured papers" },
    { id: "chemistry", name: "Chemistry", description: "Theory, practical and structured papers" },
    { id: "biology", name: "Biology", description: "Theory, practical and structured papers" },
    { id: "computer-science", name: "Computer Science", description: "Theory and computational papers" },
    { id: "economics", name: "Economics", description: "Data response and essay papers" },
    { id: "business", name: "Business", description: "Business analysis and case papers" },
    { id: "law", name: "Law", description: "Legal sources and scenario-based papers" },
    { id: "criminology", name: "Criminology", description: "Crime analysis and policy papers" },
    { id: "psychology", name: "Psychology", description: "Research methods and theory papers" },
  ],
};

export const getLevelMeta = (level: string): LevelMeta => {
  return levelCatalog[level] ?? { name: level, description: "Browse available past papers." };
};

export const getSubjectsForLevel = (level: string): SubjectMeta[] => {
  return subjectCatalog[level] ?? [];
};

export const getSubjectById = (level: string, subjectId: string): SubjectMeta | undefined => {
  return getSubjectsForLevel(level).find((subject) => subject.id === subjectId);
};
