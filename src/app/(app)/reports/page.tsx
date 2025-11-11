import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import CollaborationChart from '@/components/dashboard/collaboration-chart';
import { FileText } from 'lucide-react';

export default function ReportsPage() {
  return (
    <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">Reports & Analytics</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle>Generate Report</CardTitle>
                <CardDescription>Automated generation of cross-departmental impact reports.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
                <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground mb-4">
                This feature is under development.
                </p>
                <p className="text-sm text-muted-foreground">
                Future functionality will allow for generating detailed PDF reports on demand.
                </p>
            </CardContent>
        </Card>
        <div className="col-span-1">
          <CollaborationChart />
        </div>
      </div>
    </main>
  );
}
