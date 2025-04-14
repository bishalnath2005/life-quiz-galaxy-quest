
import React from 'react';
import { Button } from '@/components/ui/button';
import { useQuiz } from '@/contexts/QuizContext';
import { 
  Award, 
  BookOpen, 
  RefreshCw 
} from 'lucide-react';

const ResultsScreen: React.FC = () => {
  const { score, questions, restartQuiz } = useQuiz();
  const percentage = Math.round((score / questions.length) * 100);
  
  const getFeedback = () => {
    if (percentage >= 90) return { message: "Excellent!", icon: <Award className="h-16 w-16 text-yellow-500" /> };
    if (percentage >= 70) return { message: "Great job!", icon: <Award className="h-16 w-16 text-quiz-primary" /> };
    if (percentage >= 50) return { message: "Good effort!", icon: <BookOpen className="h-16 w-16 text-quiz-primary" /> };
    return { message: "Keep learning!", icon: <BookOpen className="h-16 w-16 text-quiz-primary" /> };
  };
  
  const feedback = getFeedback();

  return (
    <div className="flex flex-col items-center justify-center max-w-lg mx-auto p-8 quiz-card text-center">
      <h1 className="text-3xl font-bold mb-6">Quiz Results</h1>
      
      <div className="mb-8">
        {feedback.icon}
        <h2 className="text-2xl font-semibold mt-4 mb-2">{feedback.message}</h2>
        <p className="text-lg">
          You scored <span className="font-bold text-quiz-primary">{score} out of {questions.length}</span>
        </p>
        <div className="w-full bg-gray-200 rounded-full h-4 mt-4">
          <div 
            className={`h-4 rounded-full ${
              percentage >= 70 ? 'bg-quiz-correct' : 
              percentage >= 50 ? 'bg-yellow-400' : 
              'bg-quiz-incorrect'
            }`}
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
        <p className="mt-2 font-medium">{percentage}%</p>
      </div>
      
      <div className="mb-8 text-left w-full">
        <h3 className="text-xl font-semibold mb-4">Topic Breakdown:</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-full bg-quiz-primary"></div>
            <p>Five Kingdoms of Life</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-full bg-quiz-secondary"></div>
            <p>Autotrophs vs. Heterotrophs</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-full bg-quiz-tertiary"></div>
            <p>Molecular Taxonomy</p>
          </div>
        </div>
      </div>
      
      <Button 
        onClick={restartQuiz}
        className="bg-quiz-primary hover:bg-quiz-secondary flex items-center gap-2 quiz-button"
      >
        <RefreshCw className="h-4 w-4" />
        Play Again
      </Button>
    </div>
  );
};

export default ResultsScreen;
