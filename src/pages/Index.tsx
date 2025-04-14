
import React from 'react';
import { QuizProvider } from '@/contexts/QuizContext';
import LoginScreen from '@/components/LoginScreen';
import WelcomeScreen from '@/components/WelcomeScreen';
import QuizScreen from '@/components/QuizScreen';
import ResultsScreen from '@/components/ResultsScreen';
import { useQuiz } from '@/contexts/QuizContext';

const QuizContent = () => {
  const { status } = useQuiz();

  switch (status) {
    case 'login':
      return <LoginScreen />;
    case 'welcome':
      return <WelcomeScreen />;
    case 'in-progress':
      return <QuizScreen />;
    case 'results':
      return <ResultsScreen />;
    default:
      return <LoginScreen />;
  }
};

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-4xl">
        <QuizProvider>
          <QuizContent />
          <footer className="mt-8 text-center text-sm text-muted-foreground">
            <p>Taxonomy Quiz App | Test your knowledge of biological classification</p>
          </footer>
        </QuizProvider>
      </div>
    </div>
  );
};

export default Index;
