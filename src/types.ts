export enum QuestionType {
  TRUE_FALSE = "TRUE_FALSE",
  FILL_BLANK = "FILL_BLANK",
  MULTIPLE_CHOICE = "MULTIPLE_CHOICE",
  SHORT_ANSWER = "SHORT_ANSWER"
}

export interface Question {
  id: string; // unique syntax-based ID
  index: number; // original relative question index
  type: QuestionType;
  questionText: string;
  options?: string[]; // only for MULTIPLE_CHOICE
  correctAnswer: string; // "D" or "Y" for TRUE_FALSE; exact term/regex for FILL_BLANK; option key/index for MULTIPLE_CHOICE
  expectedAnswerDetail?: string; // rich explanation / sample response for SHORT_ANSWER
  chapterId: number;
}

export interface Chapter {
  id: number;
  title: string;
  description: string;
  questionsCount: number;
}

export interface QuizSession {
  chapterId: number;
  questions: Question[];
  currentQuestionIndex: number;
  userAnswers: { [questionId: string]: string };
  startTime: number;
  isCompleted: boolean;
  score?: {
    correct: number;
    incorrect: number;
    total: number;
    percentage: number;
  };
}

export interface ExamHistory {
  id: string;
  chapterId: number;
  chapterTitle: string;
  date: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  timeSpentSeconds: number;
}
