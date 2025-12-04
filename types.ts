export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number; // 0, 1, 2, 3
}

export interface Exam {
  id: number;
  title: string;
  section: 'كمي' | 'لفظي' | 'تجريبي شامل';
  questionCount: number;
  timeInMinutes: number;
  difficulty: 'سهل' | 'متوسط' | 'صعب';
  questions: Question[];
}

export interface User {
  name: string;
  email: string;
  progress: number;
  completedExams: {
    examId: number;
    title: string;
    score: number;
    date: string;
  }[];
}

export interface ChatMessage {
  id: number;
  sender: 'user' | 'ai';
  text: string;
}
