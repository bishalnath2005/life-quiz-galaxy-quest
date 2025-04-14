
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { QuizQuestion, quizQuestions } from '../data/quizQuestions';
import { toast } from '@/components/ui/use-toast';

type QuizStatus = 'welcome' | 'in-progress' | 'results';

interface UserAnswer {
  questionId: number;
  selectedAnswer: number | null;
  isCorrect: boolean;
}

interface QuizContextType {
  status: QuizStatus;
  currentQuestionIndex: number;
  questions: QuizQuestion[];
  userAnswers: UserAnswer[];
  selectedAnswer: number | null;
  revealAnswer: boolean;
  score: number;
  startQuiz: () => void;
  restartQuiz: () => void;
  selectAnswer: (answerIndex: number) => void;
  goToNextQuestion: () => void;
  finishQuiz: () => void;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
};

export const QuizProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [status, setStatus] = useState<QuizStatus>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [revealAnswer, setRevealAnswer] = useState(false);
  const [score, setScore] = useState(0);

  const startQuiz = () => {
    // Shuffle questions and take 10
    const shuffled = [...quizQuestions].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 10);
    
    setQuestions(selected);
    setUserAnswers([]);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setRevealAnswer(false);
    setScore(0);
    setStatus('in-progress');
  };

  const restartQuiz = () => {
    setStatus('welcome');
  };

  const selectAnswer = (answerIndex: number) => {
    if (revealAnswer) return; // Prevent changing answer after reveal
    setSelectedAnswer(answerIndex);
  };

  const goToNextQuestion = () => {
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    
    // Save the user's answer
    const answer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer,
      isCorrect,
    };
    
    setUserAnswers([...userAnswers, answer]);
    
    if (isCorrect) {
      setScore(prevScore => prevScore + 1);
      toast({
        description: "Correct! 🎉",
        className: "bg-quiz-correct text-white",
      });
    } else {
      toast({
        description: "Incorrect. Keep learning!",
        className: "bg-quiz-incorrect text-white",
      });
    }
    
    // Move to the next question or end the quiz
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
      setSelectedAnswer(null);
      setRevealAnswer(false);
    } else {
      setStatus('results');
    }
  };

  const finishQuiz = () => {
    setStatus('results');
  };

  const value = {
    status,
    currentQuestionIndex,
    questions,
    userAnswers,
    selectedAnswer,
    revealAnswer,
    score,
    startQuiz,
    restartQuiz,
    selectAnswer,
    goToNextQuestion,
    finishQuiz,
  };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
};
