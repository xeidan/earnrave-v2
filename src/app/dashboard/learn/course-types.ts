export type LessonExercise = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

export type LessonIllustration = {
  src: string;
  alt: string;
  caption: string;
  afterPoint?: number;
};

export type SimpleLesson = {
  id: string;
  title: string;
  readTime: string;
  summary: string;
  objectives?: string[];
  points: string[];
  illustration?: LessonIllustration;
  illustrations?: LessonIllustration[];
  exercise?: LessonExercise;
  keyTakeaway?: string;
};

export type SimplePhase = {
  id: string;
  phaseNumber: 1 | 2 | 3 | 4;
  title: string;
  description: string;
  lessons: SimpleLesson[];
};

