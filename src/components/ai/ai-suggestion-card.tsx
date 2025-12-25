import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Wand2 } from 'lucide-react';
import { Separator } from '../ui/separator';

interface AiSuggestionCardProps {
  isLoading: boolean;
  title: string;
  description?: string;
  suggestions?: string[];
  suggestionDetails?: { facultyMember: string; course: string; reason: string }[];
}

export function AiSuggestionCard({ isLoading, title, description, suggestions, suggestionDetails }: AiSuggestionCardProps) {
  const hasSuggestions = suggestions && suggestions.length > 0;
  const hasDetails = suggestionDetails && suggestionDetails.length > 0;

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Wand2 className="h-5 w-5 text-primary" />
          <CardTitle>{title}</CardTitle>
        </div>
        <CardDescription>
          Powered by AI. Recommendations are advisory only.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col items-center justify-center text-center">
        {isLoading ? (
          <div className="flex flex-col items-center gap-2">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            <p className="text-muted-foreground">Generating suggestions...</p>
          </div>
        ) : hasSuggestions || hasDetails ? (
            <div className="text-left w-full space-y-4">
              {description && <p className="text-sm text-muted-foreground mb-4">{description}</p>}
              
              {hasDetails ? (
                  suggestionDetails.map((item, index) => (
                    <div key={index} className="p-3 bg-muted/50 rounded-lg">
                        <p className="font-semibold">{item.course} from {item.facultyMember}</p>
                        <p className="text-xs text-muted-foreground">{item.reason}</p>
                    </div>
                  ))
              ) : hasSuggestions ? (
                <ul className="space-y-2">
                    {suggestions.map((s, i) => (
                      <li key={i} className="p-3 bg-muted/50 rounded-lg font-medium">{s}</li>
                    ))}
                </ul>
              ) : null}
            </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <p className="text-muted-foreground">Your AI suggestions will appear here.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
