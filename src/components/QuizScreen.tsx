
import React from 'react';
import { useQuiz } from '@/contexts/QuizContext';
import { Progress } from '@/components/ui/progress';
import QuestionCard from './QuestionCard';

const QuizScreen: React.FC = () => {
  const { currentQuestionIndex, questions } = useQuiz();
  const progress = ((currentQuestionIndex) / questions.length) * 100;

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-3xl mx-auto p-4">
      <div className="w-full mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium">Progress</span>
          <span className="text-sm font-medium">{currentQuestionIndex}/{questions.length}</span>
        </div>
        <Progress value={progress} className="h-2 bg-quiz-primary/20" indicatorClassName="bg-quiz-primary" />
      </div>
      
      <QuestionCard />
    </div>
  );
};

export default QuizScreen;
