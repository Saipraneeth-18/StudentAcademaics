import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { initiatives, departments } from '@/lib/data';
import NewInitiativeDialog from '@/components/new-initiative-dialog';

export default function InitiativesPage() {
  const getDepartmentNames = (ids: string[]) => {
    return ids.map(id => departments.find(d => d.id === id)?.name).filter(Boolean).join(', ');
  };

  return (
    <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">All Initiatives</h2>
        <NewInitiativeDialog />
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Initiatives</CardTitle>
          <CardDescription>A complete list of all interdisciplinary initiatives.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Departments</TableHead>
                <TableHead>Start Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {initiatives.map((initiative) => (
                <TableRow key={initiative.id}>
                  <TableCell className="font-medium">
                    <Link href={`/initiatives/${initiative.id}`} className="hover:underline">
                      {initiative.title}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Badge variant={initiative.status === 'Active' ? 'success' : initiative.status === 'Planning' ? 'secondary' : 'outline'}>
                      {initiative.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{getDepartmentNames(initiative.departmentIds)}</TableCell>
                  <TableCell>{new Date(initiative.startDate).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  );
}
