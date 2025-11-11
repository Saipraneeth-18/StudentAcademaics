import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { type Initiative, users, departments } from '@/lib/data';
import { CheckCircle, Circle, Loader } from 'lucide-react';

export default function OverviewTab({ initiative }: { initiative: Initiative }) {
    const getMilestoneIcon = (status: 'completed' | 'in-progress' | 'not-started') => {
        if (status === 'completed') return <CheckCircle className="h-5 w-5 text-green-500" />;
        if (status === 'in-progress') return <Loader className="h-5 w-5 text-blue-500 animate-spin" />;
        return <Circle className="h-5 w-5 text-muted-foreground" />;
    };
  
    return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="md:col-span-2 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Milestones</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-6">
              {initiative.milestones.map((milestone, index) => (
                <li key={milestone.id} className="flex items-start gap-4">
                   <div className="flex flex-col items-center">
                        {getMilestoneIcon(milestone.status)}
                        {index < initiative.milestones.length - 1 && (
                            <div className="w-px h-8 bg-border mt-2"></div>
                        )}
                   </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                        <p className="font-medium">{milestone.title}</p>
                        <p className="text-sm text-muted-foreground">
                            Due: {new Date(milestone.dueDate).toLocaleDateString()}
                        </p>
                    </div>
                    <Progress value={milestone.progress} className="h-2" />
                    <p className="text-sm text-muted-foreground">{milestone.progress}% complete</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Participants</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {initiative.participantIds.map((userId) => {
                const user = users.find(u => u.id === userId);
                const department = user ? departments.find(d => d.id === user.departmentId) : null;
                if (!user) return null;

                return (
                  <li key={user.id} className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={user.avatarUrl} alt={user.name} />
                      <AvatarFallback>{user.name.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{department?.name}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
