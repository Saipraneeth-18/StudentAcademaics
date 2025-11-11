import StatsCards from '@/components/dashboard/stats-cards';
import InitiativesList from '@/components/dashboard/initiatives-list';
import CollaborationChart from '@/components/dashboard/collaboration-chart';
import NewInitiativeDialog from '@/components/new-initiative-dialog';

export default function DashboardPage() {
  return (
    <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h2>
        <div className="flex items-center space-x-2">
          <NewInitiativeDialog />
        </div>
      </div>
      <StatsCards />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-full lg:col-span-4">
          <InitiativesList />
        </div>
        <div className="col-span-full lg:col-span-3">
          <CollaborationChart />
        </div>
      </div>
    </main>
  );
}
