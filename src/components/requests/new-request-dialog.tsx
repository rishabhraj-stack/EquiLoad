'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { RequestType } from "@/lib/types";

export function NewRequestDialog() {
  const [open, setOpen] = useState(false);
  const [requestType, setRequestType] = useState<RequestType | ''>('');
  const { toast } = useToast();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!requestType) {
        toast({ title: "Please select a request type.", variant: "destructive" });
        return;
    }
    // In a real app, this would submit to Firestore
    toast({
      title: "Request Submitted",
      description: `Your ${requestType.toLowerCase()} request has been sent for approval.`,
    });
    setOpen(false);
    setRequestType('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>New Request</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Submit a New Request</DialogTitle>
            <DialogDescription>
              Choose a request type and fill in the details below.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="request-type">Request Type</Label>
              <Select onValueChange={(value: RequestType) => setRequestType(value)} required>
                <SelectTrigger id="request-type">
                  <SelectValue placeholder="Select a type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Leave">Leave Request</SelectItem>
                  <SelectItem value="Reassignment">Reassignment Request</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {requestType === 'Leave' && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="start-date">Start Date</Label>
                  <Input id="start-date" type="date" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end-date">End Date</Label>
                  <Input id="end-date" type="date" required />
                </div>
              </>
            )}

            {requestType === 'Reassignment' && (
              <div className="space-y-2">
                <Label htmlFor="course">Course to Reassign</Label>
                <Input id="course" placeholder="e.g., CS 101" required />
              </div>
            )}
            
            {requestType && (
                 <div className="space-y-2">
                    <Label htmlFor="reason">Reason</Label>
                    <Textarea id="reason" placeholder="Please provide a detailed reason..." required />
                </div>
            )}

          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={!requestType}>Submit Request</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
