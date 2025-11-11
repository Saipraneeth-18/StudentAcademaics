import { notFound } from 'next/navigation';
import { initiatives, users, departments } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

import OverviewTab from '@/components/initiative/overview-tab';
import ProjectSetupTab from '@/components/initiative/project-setup-tab';
import RecommendationsTab from '@/components/initiative/recommendations-tab';
import CommunicationSummaryTab from '@/components/initiative/communication-summary-tab';


export default function InitiativeDetailPage({ params }: { params: { id: string } }) {
  const initiative = initiatives.find(i => i.id === params.id);
  if (!initiative) {
    notFound();
  }

  const lead = users.find(u => u.id === initiative.leadId);
  const involvedDepartments = initiative.departmentIds.map(id => departments.find(d => d.id === id)).filter(Boolean);

  return (
    <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="space-y-2">
        <Badge variant={initiative.status === 'Active' ? 'success' : initiative.status === 'Planning' ? 'secondary' : 'outline'}>
          {initiative.status}
        </Badge>
        <h2 className="text-3xl font-bold tracking-tight font-headline">{initiative.title}</h2>
        <p className="text-muted-foreground max-w-3xl">{initiative.description}</p>
        <div className="flex items-center gap-4 pt-2">
          {lead && (
            <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                    <AvatarImage src={lead.avatarUrl} alt={lead.name} />
                    <AvatarFallback>{lead.name.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="text-sm font-medium">Project Lead</p>
                    <p className="text-sm text-muted-foreground">{lead.name}</p>
                </div>
            </div>
          )}
          <div className="flex items-center gap-2">
             <div className="flex -space-x-2">
                {involvedDepartments.map((dept) =>
                  dept ? (
                    <TooltipProvider key={dept.id}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Avatar className="h-8 w-8 border-2 border-background">
                            <AvatarFallback className="bg-primary/20 text-primary-foreground/80"><dept.icon className="h-4 w-4" /></AvatarFallback>
                          </Avatar>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{dept.name}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  ) : null
                )}
              </div>
               <div>
                    <p className="text-sm font-medium">Departments</p>
                    <p className="text-sm text-muted-foreground">{involvedDepartments.map(d=>d?.name).join(', ')}</p>
                </div>
          </div>
        </div>
      </div>
      <Tabs defaultValue="overview" className="space-y-4 pt-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="project-setup">Project Setup</TabsTrigger>
          <TabsTrigger value="recommendations">AI Recommendations</TabsTrigger>
          <TabsTrigger value="communication">Communication Hub</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <OverviewTab initiative={initiative} />
        </TabsContent>
        <TabsContent value="project-setup">
          <ProjectSetupTab initiative={initiative} />
        </TabsContent>
        <TabsContent value="recommendations">
          <RecommendationsTab initiative={initiative} />
        </TabsContent>
        <TabsContent value="communication">
          <CommunicationSummaryTab initiative={initiative} />
        </TabsContent>
      </Tabs>
    </main>
  );
}
