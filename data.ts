import { Exam, User } from './types';

export const mockExams: Exam[] = [
  {
    id: 1,
    title: "اختبار القدرات العامة - كمي 1",
    section: "كمي",
    questionCount: 5,
    timeInMinutes: 10,
    difficulty: "سهل",
    questions: [
      {
        id: 101,
        text: "اذا كان ثمن 3 أقلام هو 12 ريال، فكم ثمن 4 أقلام؟",
        options: ["14 ريال", "15 ريال", "16 ريال", "20 ريال"],
        correctAnswer: 2
      },
      {
        id: 102,
        text: "ما هو العدد الذي إذا ضرب في 5 ثم طرح منه 4 كان الناتج 21؟",
        options: ["4", "5", "6", "7"],
        correctAnswer: 1
      },
      {
        id: 103,
        text: "أكمل المتتالية: 2, 4, 8, 16, ...",
        options: ["24", "30", "32", "36"],
        correctAnswer: 2
      },
      {
        id: 104,
        text: "دائرة نصف قطرها 4 سم، ما هي مساحتها؟ (ط = 3.14)",
        options: ["50.24", "25.12", "12.56", "100.48"],
        correctAnswer: 0
      },
      {
        id: 105,
        text: "مثلث قائم الزاوية طول ضلعيه القائمين 3 و 4، فما طول الوتر؟",
        options: ["5", "6", "7", "8"],
        correctAnswer: 0
      }
    ]
  },
  {
    id: 2,
    title: "اختبار القدرات العامة - لفظي 1",
    section: "لفظي",
    questionCount: 5,
    timeInMinutes: 8,
    difficulty: "متوسط",
    questions: [
      {
        id: 201,
        text: "التناظر اللفظي: سماء : نجوم",
        options: ["بحر : أسماك", "جبل : كهوف", "حديقة : أسوار", "بيت : أبواب"],
        correctAnswer: 0
      },
      {
        id: 202,
        text: "إكمال الجمل: الحكمة ضالة ...",
        options: ["الجاهل", "المؤمن", "الصغير", "الكبير"],
        correctAnswer: 1
      },
      {
        id: 203,
        text: "الخطأ السياقي: لا تحكم على الناس من أشكالهم، فالملح يشبه السكر في الشكل ولكنه يختلف في اللون.",
        options: ["تحكم", "أشكالهم", "السكر", "اللون"],
        correctAnswer: 3
      },
      {
        id: 204,
        text: "استيعاب المقروء: ما معنى كلمة 'الوهن'؟",
        options: ["القوة", "الضعف", "السرعة", "الذكاء"],
        correctAnswer: 1
      },
      {
        id: 205,
        text: "التناظر اللفظي: رئة : تنفس",
        options: ["عقل : تفكير", "يد : كتابة", "عين : نظارة", "قدم : حذاء"],
        correctAnswer: 0
      }
    ]
  },
  {
    id: 3,
    title: "اختبار تجريبي شامل",
    section: "تجريبي شامل",
    questionCount: 3,
    timeInMinutes: 5,
    difficulty: "صعب",
    questions: [
      {
        id: 301,
        text: "اذا كانت س = -1 ، فما قيمة س³ - س² + 1؟",
        options: ["-1", "0", "1", "2"],
        correctAnswer: 0
      },
      {
        id: 302,
        text: "التناظر اللفظي: سيف : غمد",
        options: ["ميت : قبر", "قدم : حذاء", "صورة : إطار", "رسالة : ظرف"],
        correctAnswer: 0
      },
      {
        id: 303,
        text: "صندوق يحتوي على 3 كرات حمراء و 5 كرات زرقاء. ما احتمال سحب كرة حمراء؟",
        options: ["3/5", "5/8", "3/8", "1/2"],
        correctAnswer: 2
      }
    ]
  }
];

export const mockUser: User = {
  name: "أحمد محمد",
  email: "student@example.com",
  progress: 65,
  completedExams: [
    { examId: 1, title: "اختبار القدرات العامة - كمي 1", score: 80, date: "2023-10-15" },
    { examId: 2, title: "اختبار القدرات العامة - لفظي 1", score: 92, date: "2023-10-18" },
    { examId: 3, title: "اختبار تجريبي شامل", score: 70, date: "2023-10-20" }
  ]
};
