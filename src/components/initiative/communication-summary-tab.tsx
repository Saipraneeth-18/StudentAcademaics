"use client"

import * as React from "react";
import { MessageSquare, Loader2 } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { type Initiative, departments } from "@/lib/data";
import { summarizeDepartmentGoals } from "@/ai/flows/summarize-department-goals";

export default function CommunicationSummaryTab({ initiative }: { initiative: Initiative }) {
  const [summary, setSummary] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [selectedDeptId, setSelectedDeptId] = React.useState<string>("");
  const { toast } = useToast();

  const handleDepartmentChange = async (deptId: string) => {
    setSelectedDeptId(deptId);
    if (!deptId) {
      setSummary(null);
      return;
    }

    setIsLoading(true);
    setSummary(null);

    try {
      const department = departments.find(d => d.id === deptId);
      if (!department) throw new Error("Department not found");

      const result = await summarizeDepartmentGoals({
        departmentGoals: department.goals,
        perspective: "a collaborating educator from a different department",
      });
      setSummary(result.summary);
    } catch (error) {
      console.error("Failed to get summary:", error);
      toast({
        title: "Error",
        description: "Could not generate department summary. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const involvedDepartments = initiative.departmentIds.map(id => departments.find(d => d.id === id)).filter(Boolean);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Communication Hub</CardTitle>
        <CardDescription>
          Generate tailored summaries of each department's goals to improve understanding and collaboration.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
            <p className="text-sm font-medium">Summarize goals for:</p>
            <Select onValueChange={handleDepartmentChange} value={selectedDeptId}>
            <SelectTrigger className="w-[280px]">
                <SelectValue placeholder="Select a department" />
            </SelectTrigger>
            <SelectContent>
                {involvedDepartments.map(dept => dept && (
                <SelectItem key={dept.id} value={dept.id}>{dept.name}</SelectItem>
                ))}
            </SelectContent>
            </Select>
        </div>
        
        <div className="border-2 border-dashed rounded-lg p-6 min-h-[200px] flex items-center justify-center">
            {isLoading && (
                 <div className="flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <p className="ml-4 text-muted-foreground">Generating summary...</p>
                 </div>
            )}
            {!isLoading && !summary && (
                 <div className="text-center text-muted-foreground">
                    <MessageSquare className="h-10 w-10 mx-auto mb-2"/>
                    <p>Select a department to view an AI-generated summary of their priorities.</p>
                 </div>
            )}
            {!isLoading && summary && (
                <p className="text-foreground">{summary}</p>
            )}
        </div>

      </CardContent>
    </Card>
  );
}
