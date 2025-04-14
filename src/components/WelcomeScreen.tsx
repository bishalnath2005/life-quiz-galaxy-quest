
import React from 'react';
import { Button } from '@/components/ui/button';
import { useQuiz } from '@/contexts/QuizContext';
import { Book, Brain, Microscope, LogOut } from 'lucide-react';

const WelcomeScreen: React.FC = () => {
  const { startQuiz, restartQuiz } = useQuiz();

  return (
    <div className="flex flex-col items-center justify-center max-w-3xl mx-auto p-6 quiz-card gap-8 relative">
      <Button 
        variant="ghost" 
        size="icon" 
        className="absolute top-4 right-4"
        onClick={restartQuiz}
      >
        <LogOut className="h-6 w-6 text-muted-foreground" />
      </Button>

      <h1 className="text-4xl font-bold text-quiz-primary mb-2">Taxonomy Quiz</h1>
      <p className="text-lg text-center mb-6">
        Test your knowledge of biological classification and taxonomy!
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        <div className="bg-quiz-primary/10 p-6 rounded-lg flex flex-col items-center text-center">
          <Book className="h-12 w-12 text-quiz-primary mb-4" />
          <h3 className="text-xl font-semibold mb-2">Five Kingdoms</h3>
          <p className="text-sm">Questions about Plantae, Animalia, Fungi, Protista, and Monera.</p>
        </div>

        <div className="bg-quiz-primary/10 p-6 rounded-lg flex flex-col items-center text-center">
          <Brain className="h-12 w-12 text-quiz-primary mb-4" />
          <h3 className="text-xl font-semibold mb-2">Feeding Types</h3>
          <p className="text-sm">Learn about autotrophs and heterotrophs and how organisms obtain energy.</p>
        </div>

        <div className="bg-quiz-primary/10 p-6 rounded-lg flex flex-col items-center text-center">
          <Microscope className="h-12 w-12 text-quiz-primary mb-4" />
          <h3 className="text-xl font-semibold mb-2">Molecular Taxonomy</h3>
          <p className="text-sm">Explore how DNA and molecular data are used in modern classification.</p>
        </div>
      </div>

      <div className="mt-6 bg-white p-6 rounded-lg w-full">
        <h3 className="text-xl font-semibold mb-2">How to Play</h3>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li>The quiz consists of 10 randomly selected questions</li>
          <li>Each question has multiple answer options, but only one is correct</li>
          <li>Select your answer and then click "Next" to proceed</li>
          <li>Your score will be displayed at the end of the quiz</li>
        </ul>
      </div>

      <Button 
        onClick={startQuiz} 
        className="bg-quiz-primary hover:bg-quiz-secondary text-white quiz-button"
      >
        Start Quiz
      </Button>
    </div>
  );
};

export default WelcomeScreen;
