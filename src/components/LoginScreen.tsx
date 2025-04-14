
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useQuiz } from '@/contexts/QuizContext';
import { BrainCircuit, BeakerIcon, Flower2, Leaf, Dna } from 'lucide-react';

const Logo = () => {
  return (
    <div className="relative w-24 h-24 mx-auto mb-6">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-quiz-primary to-quiz-secondary opacity-20 animate-pulse"></div>
      <div className="absolute inset-2 rounded-full bg-white flex items-center justify-center">
        <div className="relative grid grid-cols-2 gap-1">
          <Flower2 className="h-8 w-8 text-quiz-primary" />
          <Leaf className="h-8 w-8 text-quiz-secondary" />
          <BeakerIcon className="h-8 w-8 text-quiz-tertiary" />
          <Dna className="h-8 w-8 text-quiz-primary" />
        </div>
      </div>
    </div>
  );
};

const LoginScreen: React.FC = () => {
  const [username, setUsername] = useState('');
  const [isValid, setIsValid] = useState(false);
  const { login } = useQuiz();

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setUsername(value);
    setIsValid(value.trim().length >= 3);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValid) {
      login(username);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center max-w-md mx-auto p-6 quiz-card">
      <BrainCircuit className="h-12 w-12 text-quiz-primary mb-4" />
      <h1 className="text-3xl font-bold text-quiz-primary mb-2">Taxonomy Quiz</h1>
      <p className="text-center text-muted-foreground mb-8">
        Explore the fascinating world of biological classification!
      </p>

      <Logo />
      
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-center">Sign In</CardTitle>
          <CardDescription className="text-center">
            Enter your name to start the quiz
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="username">Username</Label>
                <Input 
                  id="username"
                  placeholder="Your name"
                  value={username}
                  onChange={handleUsernameChange}
                  className="bg-background"
                />
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button 
              type="submit" 
              className="w-full bg-quiz-primary hover:bg-quiz-secondary"
              disabled={!isValid}
            >
              Start Learning
            </Button>
          </CardFooter>
        </form>
      </Card>

      <div className="flex items-center justify-center gap-4 mt-8">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-quiz-primary/10">
          <Flower2 className="h-6 w-6 text-quiz-primary" />
        </div>
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-quiz-primary/10">
          <Leaf className="h-6 w-6 text-quiz-secondary" />
        </div>
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-quiz-primary/10">
          <BeakerIcon className="h-6 w-6 text-quiz-tertiary" />
        </div>
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-quiz-primary/10">
          <Dna className="h-6 w-6 text-quiz-primary" />
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
