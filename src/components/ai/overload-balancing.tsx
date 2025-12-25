'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { AiSuggestionCard } from './ai-suggestion-card';
import { allFacultyWorkloads, mockUser } from '@/lib/mock-data';
import { aiSchedulerSuggestsOverloadBalancing } from '@/ai/flows/ai-scheduler-overload-balancing';
import type { AISchedulerSuggestsOverloadBalancingOutput } from '@/ai/flows/ai-scheduler-overload-balancing';

export function OverloadBalancing() {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<AISchedulerSuggestsOverloadBalancingOutput | null>(null);
  const { toast } = useToast();

  const user = mockUser;
  const facultySchedules = allFacultyWorkloads.reduce((acc, fac) => {
    acc[fac.name] = { facultyWorkloadScore: fac.workloadScore, courses: fac.courses };
    return acc;
  }, {} as Record<string, any>);

  const handleGetSuggestion = async () => {
    setIsLoading(true);
    setSuggestion(null);
    try {
      const result = await aiSchedulerSuggestsOverloadBalancing({
        facultyName: user.name,
        facultyWorkloadScore: user.workloadScore,
        availableCourses: user.availableCourses,
        facultySchedules,
      });
      setSuggestion(result);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error Generating Suggestion',
        description: 'An unexpected error occurred. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const formattedSuggestions = suggestion?.suggestions.map(
    s => `${s.course} from ${s.facultyMember}`
  );

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Request Balancing Suggestion</CardTitle>
          <CardDescription>
            If your workload is light, you can help an overloaded colleague. Click below to get AI-powered recommendations on which courses you could take over.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className='p-4 bg-muted/50 rounded-lg text-sm'>
                <p><strong>Your Name:</strong> {user.name}</p>
                <p><strong>Your Workload Score:</strong> {user.workloadScore}</p>
                <p><strong>Your Available Courses:</strong> {user.availableCourses.join(', ')}</p>
            </div>
          <Button onClick={handleGetSuggestion} disabled={isLoading || user.workloadCategory !== 'Loose'} className="w-full">
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Get Suggestion
          </Button>
          {user.workloadCategory !== 'Loose' && (
              <p className="text-center text-sm text-muted-foreground">This feature is available when your workload is 'Loose'.</p>
          )}
        </CardContent>
      </Card>
      
      <AiSuggestionCard
        isLoading={isLoading}
        title="Balancing Recommendation"
        description={suggestion ? "Here are some courses you could take over to help balance the workload:" : undefined}
        suggestions={formattedSuggestions}
        suggestionDetails={suggestion?.suggestions}
      />
    </div>
  );
}
