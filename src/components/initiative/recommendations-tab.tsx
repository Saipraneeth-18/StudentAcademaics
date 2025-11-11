"use client"

import * as React from "react";
import { Lightbulb, Users, DollarSign, Loader2 } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { type Initiative } from "@/lib/data";
import { suggestPotentialCollaborators, type SuggestPotentialCollaboratorsOutput } from "@/ai/flows/suggest-potential-collaborators";

export default function RecommendationsTab({ initiative }: { initiative: Initiative }) {
  const [recommendations, setRecommendations] = React.useState<SuggestPotentialCollaboratorsOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const { toast } = useToast();

  const handleGetRecommendations = async () => {
    setIsLoading(true);
    setRecommendations(null);
    try {
      const result = await suggestPotentialCollaborators({
        initiativeDescription: initiative.description,
      });
      setRecommendations(result);
    } catch (error) {
      console.error("Failed to get recommendations:", error);
      toast({
        title: "Error",
        description: "Could not fetch AI recommendations. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI-Powered Recommendations</CardTitle>
        <CardDescription>
          Discover potential collaborators and funding sources for this initiative.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {!recommendations && !isLoading && (
          <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
            <Lightbulb className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">Ready for inspiration?</h3>
            <p className="text-muted-foreground mb-4">
              Click the button to let our AI analyze this initiative and suggest matches.
            </p>
            <Button onClick={handleGetRecommendations}>Generate Recommendations</Button>
          </div>
        )}

        {isLoading && (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-4 text-muted-foreground">Finding connections...</p>
          </div>
        )}

        {recommendations && (
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="flex items-center gap-2 font-semibold mb-2">
                <Users className="h-5 w-5 text-primary" />
                Potential Collaborators
              </h3>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                {recommendations.potentialCollaborators.map((collab, i) => (
                  <li key={i}>{collab}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="flex items-center gap-2 font-semibold mb-2">
                <DollarSign className="h-5 w-5 text-primary" />
                Potential Funding Sources
              </h3>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                {recommendations.fundingSources.map((fund, i) => (
                  <li key={i}>{fund}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
