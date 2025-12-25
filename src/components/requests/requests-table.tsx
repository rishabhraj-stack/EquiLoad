import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { CollegeRequest, RequestStatus } from "@/lib/types";
import { format } from 'date-fns';

interface RequestsTableProps {
  requests: CollegeRequest[];
}

const statusVariant: Record<RequestStatus, "default" | "secondary" | "destructive"> = {
  Pending: "secondary",
  Approved: "default",
  Rejected: "destructive",
};

export function RequestsTable({ requests }: RequestsTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Type</TableHead>
          <TableHead>Submitted</TableHead>
          <TableHead>Details</TableHead>
          <TableHead className="text-right">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {requests.map((request) => (
          <TableRow key={request.id}>
            <TableCell className="font-medium">{request.type}</TableCell>
            <TableCell>{format(request.submittedAt, 'PPP')}</TableCell>
            <TableCell className="text-muted-foreground">{request.reason}</TableCell>
            <TableCell className="text-right">
              <Badge variant={statusVariant[request.status]}>
                {request.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
