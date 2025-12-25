'use client';

import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Plus, Trash } from 'lucide-react';
import { aiSchedulerFacultyCoverage } from '@/ai/flows/ai-scheduler-faculty-coverage';
import type { AiSchedulerFacultyCoverageOutput } from '@/ai/flows/ai-scheduler-faculty-coverage';
import { AiSuggestionCard } from './ai-suggestion-card';

const formSchema = z.object({
  absentFacultyName: z.string().min(1, 'Required'),
  courseName: z.string().min(1, 'Required'),
  classSchedule: z.string().min(1, 'Required'),
  availableFaculty: z.array(z.string().min(1, 'Cannot be empty')).min(1, 'At least one faculty member is required'),
});

export function FacultyCoverage() {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<AiSchedulerFacultyCoverageOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      absentFacultyName: '',
      courseName: '',
      classSchedule: '',
      availableFaculty: ['Dr. Ian Malcolm', 'Dr. Ellie Sattler'],
    },
  });
  
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "availableFaculty"
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSuggestion(null);
    try {
      const result = await aiSchedulerFacultyCoverage(values);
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
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Request Coverage Suggestion</CardTitle>
          <CardDescription>
            Fill in the details for an absent colleague to get AI-powered coverage recommendations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField name="absentFacultyName" control={form.control} render={({ field }) => (
                <FormItem><FormLabel>Absent Faculty Name</FormLabel><FormControl><Input {...field} placeholder="e.g., Dr. Alan Grant" /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField name="courseName" control={form.control} render={({ field }) => (
                <FormItem><FormLabel>Course Name</FormLabel><FormControl><Input {...field} placeholder="e.g., Paleontology 101" /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField name="classSchedule" control={form.control} render={({ field }) => (
                <FormItem><FormLabel>Class Schedule</FormLabel><FormControl><Input {...field} placeholder="e.g., Mon/Wed/Fri 10-11am" /></FormControl><FormMessage /></FormItem>
              )} />

              <div>
                <FormLabel>Available Faculty</FormLabel>
                {fields.map((field, index) => (
                   <FormField
                    key={field.id}
                    control={form.control}
                    name={`availableFaculty.${index}`}
                    render={({ field }) => (
                      <FormItem className="mt-2">
                        <div className="flex items-center gap-2">
                          <FormControl><Input {...field} placeholder="e.g., Dr. Ellie Sattler"/></FormControl>
                          <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                            <Trash className="h-4 w-4" />
                          </Button>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}
                <Button type="button" variant="outline" size="sm" className="mt-2" onClick={() => append("")}>
                    <Plus className="mr-2 h-4 w-4" /> Add Faculty
                </Button>
              </div>

              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Get Suggestion
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <AiSuggestionCard
        isLoading={isLoading}
        title="Coverage Recommendation"
        description={suggestion?.reasoning}
        suggestions={suggestion?.suggestedFaculty}
      />
    </div>
  );
}
