import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { NewRequestDialog } from "@/components/requests/new-request-dialog";
import { RequestsTable } from "@/components/requests/requests-table";
import { mockRequests } from "@/lib/mock-data";

export default function RequestsPage() {
    return (
        <>
            <div className="flex items-center justify-between">
                <h1 className="text-lg font-semibold md:text-2xl">My Requests</h1>
                <NewRequestDialog />
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Request History</CardTitle>
                    <CardDescription>A log of all your submitted leave and reassignment requests.</CardDescription>
                </CardHeader>
                <CardContent>
                    <RequestsTable requests={mockRequests} />
                </CardContent>
            </Card>
        </>
    );
}
