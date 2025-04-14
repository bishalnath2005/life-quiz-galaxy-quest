
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useQuiz } from '@/contexts/QuizContext';
import { cn } from '@/lib/utils';
import { ArrowRight, HelpCircle } from 'lucide-react';

const QuestionCard: React.FC = () => {
  const { 
    currentQuestionIndex, 
    questions, 
    selectedAnswer,
    selectAnswer,
    goToNextQuestion 
  } = useQuiz();
  
  const [showExplanation, setShowExplanation] = useState(false);
  
  const currentQuestion = questions[currentQuestionIndex];

  const toggleExplanation = () => {
    setShowExplanation(!showExplanation);
  };

  const getOptionClassName = (index: number) => {
    if (selectedAnswer === null) {
      return "option-button";
    }
    
    if (index === currentQuestion.correctAnswer) {
      return "option-button correct";
    }
    
    if (index === selectedAnswer && selectedAnswer !== currentQuestion.correctAnswer) {
      return "option-button incorrect";
    }
    
    return "option-button";
  };

  return (
    <div className="w-full max-w-2xl quiz-card">
      <div className="flex justify-between items-center mb-6">
        <span className="text-sm font-medium text-quiz-primary">
          Question {currentQuestionIndex + 1} of {questions.length}
        </span>
        <span className="text-sm font-medium px-3 py-1 bg-quiz-primary/10 text-quiz-primary rounded-full">
          {currentQuestion.category === 'kingdoms' ? 'Five Kingdoms' : 
           currentQuestion.category === 'troph' ? 'Feeding Types' : 'Molecular Taxonomy'}
        </span>
      </div>
      
      <h2 className="text-xl font-semibold mb-6">{currentQuestion.question}</h2>
      
      <div className="space-y-2 mb-6">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            className={getOptionClassName(index)}
            onClick={() => selectAnswer(index)}
            disabled={selectedAnswer !== null}
          >
            <span className="font-medium">{String.fromCharCode(65 + index)}.</span> {option}
          </button>
        ))}
      </div>
      
      {selectedAnswer !== null && (
        <div className="mb-6">
          <Button 
            variant="outline" 
            className="flex items-center gap-2 text-sm"
            onClick={toggleExplanation}
          >
            <HelpCircle className="h-4 w-4" />
            {showExplanation ? "Hide Explanation" : "Show Explanation"}
          </Button>
          
          {showExplanation && (
            <div className="mt-4 p-4 bg-muted rounded-md text-sm">
              {currentQuestion.explanation}
            </div>
          )}
        </div>
      )}
      
      <div className="flex justify-between items-center">
        <div className="text-sm text-muted-foreground">
          {selectedAnswer !== null ? (
            selectedAnswer === currentQuestion.correctAnswer ? 
            "✓ Correct!" : "✗ Incorrect"
          ) : "Select an answer"}
        </div>
        
        <Button
          onClick={goToNextQuestion}
          disabled={selectedAnswer === null}
          className={cn(
            "flex items-center gap-2",
            selectedAnswer !== null ? "bg-quiz-primary hover:bg-quiz-secondary" : "bg-muted"
          )}
        >
          {currentQuestionIndex < questions.length - 1 ? "Next" : "Finish"}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default QuestionCard;
