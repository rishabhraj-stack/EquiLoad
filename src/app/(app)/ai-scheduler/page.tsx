import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FacultyCoverage } from "@/components/ai/faculty-coverage";
import { OverloadBalancing } from "@/components/ai/overload-balancing";
import { Cpu } from "lucide-react";

export default function AISchedulerPage() {
  return (
    <>
      <div className="flex items-center gap-4">
        <Cpu className="h-6 w-6" />
        <h1 className="text-lg font-semibold md:text-2xl">AI Scheduler</h1>
      </div>
      <p className="text-muted-foreground">
        Get AI-powered, advisory suggestions for workload balancing and emergency class coverage.
      </p>

      <Tabs defaultValue="coverage" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="coverage">Faculty Coverage</TabsTrigger>
          <TabsTrigger value="balancing">Overload Balancing</TabsTrigger>
        </TabsList>
        <TabsContent value="coverage" className="mt-4">
          <FacultyCoverage />
        </TabsContent>
        <TabsContent value="balancing" className="mt-4">
          <OverloadBalancing />
        </TabsContent>
      </Tabs>
    </>
  );
}
