import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockUser, userSchedule } from "@/lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ReassignmentRequestDialog } from "@/components/workload/reassignment-request-dialog";

export default function WorkloadPage() {
    const user = mockUser;

    return (
        <>
            <div className="flex items-center justify-between">
                <h1 className="text-lg font-semibold md:text-2xl">My Workload</h1>
                <ReassignmentRequestDialog />
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle>Workload Score</CardTitle>
                        <CardDescription>System-generated score</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold">{user.workloadScore}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Workload Status</CardTitle>
                        <CardDescription>Based on your score</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Badge className="text-lg" variant={user.workloadCategory === 'Hectic' ? 'destructive' : user.workloadCategory === 'Moderate' ? 'secondary' : 'default'}>
                            {user.workloadCategory}
                        </Badge>
                    </CardContent>
                </Card>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Workload Breakdown</CardTitle>
                    <CardDescription>Detailed list of tasks contributing to your workload.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Task/Subject</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Day</TableHead>
                                <TableHead>Time</TableHead>
                                <TableHead>Duration</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {userSchedule.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.subject}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{item.type}</Badge>
                                    </TableCell>
                                    <TableCell>{item.day}</TableCell>
                                    <TableCell>{item.startTime} - {item.endTime}</TableCell>
                                    <TableCell>{item.duration}h</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </>
    );
}
