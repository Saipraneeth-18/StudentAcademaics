import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { initiatives, departments } from '@/lib/data';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export default function InitiativesList() {
    const getDepartment = (id: string) => departments.find(d => d.id === id);

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Recent Initiatives</CardTitle>
                <CardDescription>An overview of the latest cross-departmental projects.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {initiatives.slice(0, 4).map((initiative) => (
                        <Link href={`/initiatives/${initiative.id}`} key={initiative.id} className="block hover:bg-muted/50 rounded-lg p-3 -m-3 transition-colors" prefetch={false}>
                            <div className="flex items-start gap-4">
                                <div className="flex -space-x-2">
                                    {initiative.departmentIds.map((deptId) => {
                                        const dept = getDepartment(deptId);
                                        return dept ? (
                                            <TooltipProvider key={dept.id}>
                                                <Tooltip>
                                                    <TooltipTrigger asChild>
                                                        <Avatar className="h-8 w-8 border-2 border-card">
                                                            <AvatarFallback className="bg-primary/20 text-primary-foreground/80"><dept.icon className="h-4 w-4" /></AvatarFallback>
                                                        </Avatar>
                                                    </TooltipTrigger>
                                                    <TooltipContent>
                                                        <p>{dept.name}</p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            </TooltipProvider>
                                        ) : null;
                                    })}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium leading-none">{initiative.title}</p>
                                        <Badge variant={initiative.status === 'Active' ? 'success' : initiative.status === 'Planning' ? 'secondary' : 'outline'}>{initiative.status}</Badge>
                                    </div>
                                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{initiative.description}</p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
