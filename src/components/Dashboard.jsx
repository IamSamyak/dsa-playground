import RecentlyUsed from "./RecentlyUsed";
import ContestEssentials from "./ContestEssentials";
import ComplexityTable from "./ComplexityTable";

export default function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto px-8 pb-12 space-y-12">
      <RecentlyUsed />
      <ContestEssentials />
      <ComplexityTable />
    </div>
  );
}
