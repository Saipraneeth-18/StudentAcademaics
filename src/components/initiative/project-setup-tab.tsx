import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { type Initiative } from '@/lib/data';
import { Calendar, Users, ShieldCheck } from 'lucide-react';

export default function ProjectSetupTab({ initiative }: { initiative: Initiative }) {
  const { timeline, roles, approvalProcess } = initiative.projectSetup;
  
  return (
    <Card>
        <CardHeader>
            <CardTitle>AI-Generated Project Plan</CardTitle>
            <CardDescription>This plan was automatically generated based on the initial proposal.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div>
                <h3 className="flex items-center gap-2 font-semibold mb-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    Proposed Timeline
                </h3>
                <p className="text-muted-foreground whitespace-pre-line">{timeline}</p>
            </div>
             <div>
                <h3 className="flex items-center gap-2 font-semibold mb-2">
                    <Users className="h-5 w-5 text-primary" />
                    Suggested Roles
                </h3>
                <p className="text-muted-foreground whitespace-pre-line">{roles}</p>
            </div>
             <div>
                <h3 className="flex items-center gap-2 font-semibold mb-2">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                    Approval Process
                </h3>
                <p className="text-muted-foreground whitespace-pre-line">{approvalProcess}</p>
            </div>
        </CardContent>
    </Card>
  );
}
