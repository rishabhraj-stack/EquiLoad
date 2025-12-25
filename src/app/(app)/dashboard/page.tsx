import { SummaryCard } from "@/components/dashboard/summary-card";
import { FeatureCarousel } from "@/components/dashboard/feature-carousel";
import { LoadDistributionChart } from "@/components/dashboard/load-distribution-chart";
import { mockUser, allFacultyWorkloads } from "@/lib/mock-data";
import { BarChartHorizontal, Cpu, FileText } from "lucide-react";

export default function DashboardPage() {
  const user = mockUser;

  return (
    <div className="flex flex-1 flex-col gap-4 md:gap-8">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Welcome, {user.name}!</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
        <SummaryCard
          title="Computed Workload Score"
          value={user.workloadScore.toString()}
          description="Based on your weekly schedule"
          icon={BarChartHorizontal}
        />
        <SummaryCard
          title="Workload Category"
          value={user.workloadCategory}
          description="Your current load status"
          icon={Cpu}
        />
        <SummaryCard
          title="Pending Requests"
          value={"1"}
          description="Awaiting admin approval"
          icon={FileText}
        />
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <div className="xl:col-span-2">
            <h2 className="text-lg font-semibold md:text-xl mb-4">Faculty Load Distribution</h2>
            <LoadDistributionChart data={allFacultyWorkloads} />
        </div>
        <div>
            <h2 className="text-lg font-semibold md:text-xl mb-4">Discover Features</h2>
            <FeatureCarousel />
        </div>
      </div>
    </div>
  );
}
