import { EngineStatus } from '../components/dashboard/EngineStatus';
import { MetricsGrid } from '../components/dashboard/MetricsGrid';
import { ActivityFeed } from '../components/dashboard/ActivityFeed';
import { GlobalNodesMap } from '../components/dashboard/GlobalNodesMap';

export function Dashboard() {
  return (
    <>
      <EngineStatus />
      <MetricsGrid />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <ActivityFeed />
        <GlobalNodesMap />
      </div>
    </>
  );
}
