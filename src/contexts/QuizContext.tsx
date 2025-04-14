
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { quizQuestions } from '@/data/quizQuestions';

export type StatusType = 'login' | 'welcome' | 'in-progress' | 'results';

type Question = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: 'kingdoms' | 'troph' | 'molecular';
};

type QuizContextType = {
  status: StatusType;
  username: string | null;
  questions: Question[];
  currentQuestionIndex: number;
  score: number;
  selectedAnswer: number | null;
  login: (username: string) => void;
  startQuiz: () => void;
  restartQuiz: () => void;
  selectAnswer: (index: number) => void;
  goToNextQuestion: () => void;
};

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const QuizProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [status, setStatus] = useState<StatusType>('login');
  const [username, setUsername] = useState<string | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const login = (name: string) => {
    setUsername(name);
    setStatus('welcome');
  };

  const startQuiz = () => {
    // Get 10 random questions from the quiz data
    const shuffled = [...quizQuestions].sort(() => 0.5 - Math.random());
    setQuestions(shuffled.slice(0, 10));
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setStatus('in-progress');
  };

  const restartQuiz = () => {
    setStatus('welcome');
  };

  const selectAnswer = (index: number) => {
    setSelectedAnswer(index);
    if (index === questions[currentQuestionIndex].correctAnswer) {
      setScore((prevScore) => prevScore + 1);
    }
  };

  const goToNextQuestion = () => {
    setSelectedAnswer(null);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
    } else {
      setStatus('results');
    }
  };

  return (
    <QuizContext.Provider
      value={{
        status,
        username,
        questions,
        currentQuestionIndex,
        score,
        selectedAnswer,
        login,
        startQuiz,
        restartQuiz,
        selectAnswer,
        goToNextQuestion,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = (): QuizContextType => {
  const context = useContext(QuizContext);
  if (context === undefined) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
};
