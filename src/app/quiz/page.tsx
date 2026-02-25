// ============================================
// EduBridge AI – Quiz Page (MVP)
// ============================================

"use client";

import React, { useState, useEffect } from "react";
import { useApi } from "@/hooks/use-api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  GraduationCap,
  CheckCircle2,
  XCircle,
  Loader2,
  Clock,
  ArrowRight,
  RotateCcw,
} from "lucide-react";

interface QuizQuestion {
  id: string;
  questionText: string;
  questionType: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  points: number;
}

interface Quiz {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  subject: { name: string };
  _count: { questions: number };
  questions: QuizQuestion[];
}

interface QuizResult {
  score: number;
  maxScore: number;
  percentage: number;
  results: {
    questionId: string;
    correct: boolean;
    correctAnswer: string;
    userAnswer: string | null;
    explanation: string;
  }[];
}

// ─── Built-in Demo Quizzes (work without DB) ─────────

const DEMO_QUIZZES: Quiz[] = [
  {
    id: "demo-physics-1",
    title: "Newton's Laws of Motion",
    description: "Test your understanding of the fundamental laws governing motion and forces.",
    difficulty: "BEGINNER",
    subject: { name: "Physics" },
    _count: { questions: 5 },
    questions: [
      {
        id: "q1", questionText: "What does Newton's First Law state?", questionType: "MCQ",
        options: ["A. Force equals mass times acceleration", "B. An object at rest stays at rest unless acted upon by an external force", "C. For every action there is an equal and opposite reaction", "D. Energy cannot be created or destroyed"],
        correctAnswer: "B", explanation: "Newton's First Law (Law of Inertia) states that an object will remain at rest or in uniform motion unless acted upon by an external net force.", points: 1,
      },
      {
        id: "q2", questionText: "According to F = ma, if you double the force on an object, what happens to its acceleration?", questionType: "MCQ",
        options: ["A. It halves", "B. It stays the same", "C. It doubles", "D. It quadruples"],
        correctAnswer: "C", explanation: "Since F = ma, if F doubles and m stays constant, then a must also double to maintain the equation.", points: 1,
      },
      {
        id: "q3", questionText: "A book resting on a table experiences a normal force. Which law explains why the table pushes back on the book?", questionType: "MCQ",
        options: ["A. First Law", "B. Second Law", "C. Third Law", "D. Law of Gravitation"],
        correctAnswer: "C", explanation: "Newton's Third Law states that for every action (book pushing down on table), there is an equal and opposite reaction (table pushing up on book).", points: 1,
      },
      {
        id: "q4", questionText: "What is the SI unit of force?", questionType: "MCQ",
        options: ["A. Joule", "B. Watt", "C. Newton", "D. Pascal"],
        correctAnswer: "C", explanation: "The SI unit of force is the Newton (N), named after Sir Isaac Newton. 1 N = 1 kg·m/s².", points: 1,
      },
      {
        id: "q5", questionText: "A 10 kg object accelerates at 3 m/s². What is the net force acting on it?", questionType: "MCQ",
        options: ["A. 3.33 N", "B. 13 N", "C. 30 N", "D. 7 N"],
        correctAnswer: "C", explanation: "Using F = ma: F = 10 kg × 3 m/s² = 30 N.", points: 1,
      },
    ],
  },
  {
    id: "demo-biology-1",
    title: "Cell Biology Basics",
    description: "Explore the fundamental building blocks of life — cells and their components.",
    difficulty: "BEGINNER",
    subject: { name: "Biology" },
    _count: { questions: 5 },
    questions: [
      {
        id: "b1", questionText: "Which organelle is known as the 'powerhouse of the cell'?", questionType: "MCQ",
        options: ["A. Nucleus", "B. Ribosome", "C. Mitochondria", "D. Golgi Apparatus"],
        correctAnswer: "C", explanation: "Mitochondria generate most of the cell's ATP (energy currency) through cellular respiration, earning them the nickname 'powerhouse of the cell'.", points: 1,
      },
      {
        id: "b2", questionText: "What is the primary function of the cell membrane?", questionType: "MCQ",
        options: ["A. Protein synthesis", "B. Energy production", "C. Controlling what enters and leaves the cell", "D. Storing genetic information"],
        correctAnswer: "C", explanation: "The cell membrane is selectively permeable, controlling the movement of substances in and out of the cell.", points: 1,
      },
      {
        id: "b3", questionText: "Which of these is found in plant cells but NOT in animal cells?", questionType: "MCQ",
        options: ["A. Mitochondria", "B. Cell wall", "C. Ribosomes", "D. Nucleus"],
        correctAnswer: "B", explanation: "Plant cells have a rigid cell wall made of cellulose outside their cell membrane. Animal cells only have a cell membrane.", points: 1,
      },
      {
        id: "b4", questionText: "Where is DNA primarily located in a eukaryotic cell?", questionType: "MCQ",
        options: ["A. Cytoplasm", "B. Cell membrane", "C. Nucleus", "D. Ribosome"],
        correctAnswer: "C", explanation: "In eukaryotic cells, DNA is housed within the membrane-bound nucleus, which protects and organizes the genetic material.", points: 1,
      },
      {
        id: "b5", questionText: "What process do plant cells use to convert sunlight into energy?", questionType: "MCQ",
        options: ["A. Cellular respiration", "B. Fermentation", "C. Osmosis", "D. Photosynthesis"],
        correctAnswer: "D", explanation: "Photosynthesis occurs in chloroplasts, converting sunlight, CO₂, and water into glucose and oxygen.", points: 1,
      },
    ],
  },
  {
    id: "demo-chemistry-1",
    title: "Periodic Table & Elements",
    description: "Master the basics of chemical elements and the periodic table organization.",
    difficulty: "INTERMEDIATE",
    subject: { name: "Chemistry" },
    _count: { questions: 5 },
    questions: [
      {
        id: "c1", questionText: "How are elements arranged in the modern periodic table?", questionType: "MCQ",
        options: ["A. By atomic mass", "B. By atomic number", "C. By density", "D. Alphabetically"],
        correctAnswer: "B", explanation: "The modern periodic table arranges elements by increasing atomic number (number of protons), as established by Henry Moseley.", points: 1,
      },
      {
        id: "c2", questionText: "Which group of elements is known for being extremely unreactive?", questionType: "MCQ",
        options: ["A. Alkali metals", "B. Halogens", "C. Noble gases", "D. Transition metals"],
        correctAnswer: "C", explanation: "Noble gases (Group 18) have full electron shells, making them very stable and unreactive under normal conditions.", points: 1,
      },
      {
        id: "c3", questionText: "What is the chemical symbol for Gold?", questionType: "MCQ",
        options: ["A. Go", "B. Gd", "C. Au", "D. Ag"],
        correctAnswer: "C", explanation: "Gold's symbol Au comes from its Latin name 'Aurum'. Ag is Silver (Argentum).", points: 1,
      },
      {
        id: "c4", questionText: "Elements in the same column (group) of the periodic table share similar:", questionType: "MCQ",
        options: ["A. Atomic mass", "B. Number of electron shells", "C. Chemical properties", "D. Nuclear structure"],
        correctAnswer: "C", explanation: "Elements in the same group have similar valence electron configurations, giving them similar chemical properties.", points: 1,
      },
      {
        id: "c5", questionText: "What is the most abundant element in the Earth's atmosphere?", questionType: "MCQ",
        options: ["A. Oxygen", "B. Carbon dioxide", "C. Nitrogen", "D. Hydrogen"],
        correctAnswer: "C", explanation: "Nitrogen makes up approximately 78% of Earth's atmosphere, while oxygen accounts for about 21%.", points: 1,
      },
    ],
  },
  {
    id: "demo-math-1",
    title: "Algebra Fundamentals",
    description: "Test your algebraic skills with equations, expressions, and problem solving.",
    difficulty: "BEGINNER",
    subject: { name: "Mathematics" },
    _count: { questions: 5 },
    questions: [
      {
        id: "m1", questionText: "Solve for x: 2x + 5 = 15", questionType: "MCQ",
        options: ["A. x = 5", "B. x = 10", "C. x = 7.5", "D. x = 20"],
        correctAnswer: "A", explanation: "2x + 5 = 15 → 2x = 10 → x = 5. Subtract 5 from both sides, then divide by 2.", points: 1,
      },
      {
        id: "m2", questionText: "What is the slope of the line y = 3x - 7?", questionType: "MCQ",
        options: ["A. -7", "B. 3", "C. -3", "D. 7"],
        correctAnswer: "B", explanation: "In slope-intercept form y = mx + b, the coefficient of x is the slope. Here m = 3.", points: 1,
      },
      {
        id: "m3", questionText: "Simplify: (x²)(x³)", questionType: "MCQ",
        options: ["A. x⁵", "B. x⁶", "C. 2x⁵", "D. x²³"],
        correctAnswer: "A", explanation: "When multiplying powers with the same base, add the exponents: x² × x³ = x^(2+3) = x⁵.", points: 1,
      },
      {
        id: "m4", questionText: "If f(x) = x² + 2x, what is f(3)?", questionType: "MCQ",
        options: ["A. 9", "B. 12", "C. 15", "D. 11"],
        correctAnswer: "C", explanation: "f(3) = 3² + 2(3) = 9 + 6 = 15.", points: 1,
      },
      {
        id: "m5", questionText: "What are the factors of x² - 9?", questionType: "MCQ",
        options: ["A. (x - 3)(x - 3)", "B. (x + 3)(x - 3)", "C. (x + 9)(x - 1)", "D. Cannot be factored"],
        correctAnswer: "B", explanation: "x² - 9 is a difference of squares: a² - b² = (a + b)(a - b), so x² - 9 = (x + 3)(x - 3).", points: 1,
      },
    ],
  },
];

export default function QuizPage() {
  const { apiFetch } = useApi();
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<QuizResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [startTime, setStartTime] = useState<number>(0);

  useEffect(() => {
    loadQuizzes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadQuizzes = async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ quizzes: Quiz[] }>("/api/student/quiz");
      if (res.success && res.data && res.data.quizzes.length > 0) {
        setQuizzes(res.data.quizzes);
      } else {
        // Fallback to demo quizzes when DB is empty
        setQuizzes(DEMO_QUIZZES);
      }
    } catch {
      // On any error, use built-in demo quizzes
      setQuizzes(DEMO_QUIZZES);
    }
    setLoading(false);
  };

  const startQuiz = (quiz: Quiz) => {
    // Demo quizzes already have questions embedded
    if (quiz.questions && quiz.questions.length > 0) {
      setActiveQuiz(quiz);
      setCurrentQuestion(0);
      setAnswers({});
      setResult(null);
      setStartTime(Date.now());
      return;
    }
    // For DB quizzes without questions, show a message
    alert("This quiz has no questions loaded. Try a demo quiz!");
  };

  const selectAnswer = (questionId: string, answer: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const submitQuiz = async () => {
    if (!activeQuiz) return;
    setSubmitting(true);

    const timeTaken = Math.round((Date.now() - startTime) / 1000);

    // Check if this is a demo quiz (grade locally)
    if (activeQuiz.id.startsWith("demo-")) {
      const questions = activeQuiz.questions;
      let score = 0;
      const maxScore = questions.reduce((sum, q) => sum + q.points, 0);

      const results = questions.map((q) => {
        const userAnswer = answers[q.id] || null;
        const correct = userAnswer === q.correctAnswer;
        if (correct) score += q.points;
        return {
          questionId: q.id,
          correct,
          correctAnswer: q.correctAnswer,
          userAnswer,
          explanation: q.explanation,
        };
      });

      const percentage = maxScore > 0 ? Math.round((score / maxScore) * 100 * 100) / 100 : 0;

      setResult({ score, maxScore, percentage, results });

      // Try to save the attempt to backend (non-blocking)
      try {
        await apiFetch("/api/student/quiz", {
          method: "POST",
          body: JSON.stringify({ quizId: activeQuiz.id, answers, timeTaken }),
        });
      } catch {
        // Demo mode - local grading is fine
      }

      setSubmitting(false);
      return;
    }

    // For real DB quizzes, submit to API
    const res = await apiFetch<QuizResult>("/api/student/quiz", {
      method: "POST",
      body: JSON.stringify({ quizId: activeQuiz.id, answers, timeTaken }),
    });

    if (res.success && res.data) {
      setResult(res.data);
    }
    setSubmitting(false);
  };

  const resetQuiz = () => {
    setActiveQuiz(null);
    setResult(null);
    setAnswers({});
    setCurrentQuestion(0);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // ─── Show Result ─────────────────────────────────────
  if (result && activeQuiz) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <Card>
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              {result.percentage >= 70 ? (
                <CheckCircle2 className="h-16 w-16 text-green-500" />
              ) : (
                <XCircle className="h-16 w-16 text-red-500" />
              )}
            </div>
            <CardTitle className="text-3xl">
              {result.percentage >= 70 ? "Great job! 🎉" : "Keep practicing! 💪"}
            </CardTitle>
            <CardDescription>
              You scored {result.score}/{result.maxScore} ({result.percentage.toFixed(1)}%)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={result.percentage} className="mb-6 h-4" />

            <div className="space-y-4">
              {result.results.map((r, i) => {
                const question = activeQuiz.questions[i];
                return (
                  <div
                    key={r.questionId}
                    className={`p-4 rounded-lg border ${
                      r.correct ? "border-green-200 bg-green-50 dark:bg-green-950/20" : "border-red-200 bg-red-50 dark:bg-red-950/20"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {r.correct ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                      )}
                      <div>
                        <p className="font-medium text-sm">Q{i + 1}: {question?.questionText}</p>
                        {!r.correct && (
                          <p className="text-xs text-muted-foreground mt-1">
                            Your answer: {r.userAnswer || "No answer"} | Correct: {r.correctAnswer}
                          </p>
                        )}
                        {r.explanation && (
                          <p className="text-xs text-muted-foreground mt-1 italic">💡 {r.explanation}</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-center mt-6">
              <Button onClick={resetQuiz} className="gap-2">
                <RotateCcw className="h-4 w-4" /> Back to Quizzes
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ─── Active Quiz - Show Questions ────────────────────
  if (activeQuiz?.questions?.length) {
    const question = activeQuiz.questions[currentQuestion];
    const totalQuestions = activeQuiz.questions.length;
    const progress = ((currentQuestion + 1) / totalQuestions) * 100;
    const answeredCount = Object.keys(answers).length;

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">{activeQuiz.title}</h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            Question {currentQuestion + 1} of {totalQuestions}
          </div>
        </div>

        <Progress value={progress} className="h-2" />

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{question.questionText}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {question.options?.map((option, i) => (
              <button
                key={i}
                onClick={() => selectAnswer(question.id, option.charAt(0))}
                className={`w-full text-left p-4 rounded-lg border transition-colors ${
                  answers[question.id] === option.charAt(0)
                    ? "border-primary bg-primary/10 font-medium"
                    : "hover:bg-muted"
                }`}
              >
                {option}
              </button>
            ))}

            <div className="flex justify-between pt-4">
              <Button
                variant="outline"
                onClick={() => setCurrentQuestion((p) => Math.max(0, p - 1))}
                disabled={currentQuestion === 0}
              >
                Previous
              </Button>

              {currentQuestion < totalQuestions - 1 ? (
                <Button
                  onClick={() => setCurrentQuestion((p) => p + 1)}
                  className="gap-2"
                >
                  Next <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button
                  onClick={submitQuiz}
                  disabled={submitting || answeredCount === 0}
                  className="gap-2"
                >
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  Submit Quiz ({answeredCount}/{totalQuestions} answered)
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ─── Quiz List ───────────────────────────────────────
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <GraduationCap className="h-8 w-8 text-primary" />
          Quizzes
        </h1>
        <p className="text-muted-foreground mt-1">Test your knowledge with adaptive quizzes</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {quizzes.map((quiz) => (
          <Card key={quiz.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{quiz.title}</CardTitle>
                <Badge>{quiz.difficulty}</Badge>
              </div>
              <CardDescription>{quiz.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {quiz.subject?.name} &bull; {quiz.questions?.length || quiz._count?.questions || 0} questions
                </span>
                <Button size="sm" onClick={() => startQuiz(quiz)} className="gap-1">
                  Start <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
