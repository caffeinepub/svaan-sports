import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Eye, Loader2, MessageSquare, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Inquiry } from "../../backend.d";
import { useDeleteInquiry, useGetAllInquiries } from "../../hooks/useQueries";

function formatDate(ts: bigint) {
  const ms = Number(ts) / 1_000_000;
  if (ms === 0) return "—";
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function AdminInquiriesTab() {
  const { data: inquiries = [], isLoading } = useGetAllInquiries();
  const { mutate: deleteInquiry, isPending: deleting } = useDeleteInquiry();
  const [deleteTarget, setDeleteTarget] = useState<Inquiry | null>(null);
  const [viewInquiry, setViewInquiry] = useState<Inquiry | null>(null);

  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteInquiry(deleteTarget.id, {
      onSuccess: () => {
        toast.success("Inquiry deleted");
        setDeleteTarget(null);
      },
      onError: () => toast.error("Failed to delete"),
    });
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-5">
        <h2 className="font-heading text-xl font-bold text-foreground">
          Customer Inquiries
        </h2>
        <p className="text-muted-foreground text-sm">
          {inquiries.length} inquiry{inquiries.length !== 1 ? "s" : ""} received
        </p>
      </div>

      {/* Table */}
      <div className="border border-border rounded-xl overflow-hidden bg-card">
        {isLoading ? (
          <div className="p-6 flex flex-col gap-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : inquiries.length === 0 ? (
          <div
            data-ocid="admin.inquiries.empty_state"
            className="flex flex-col items-center justify-center py-16 gap-3 text-muted-foreground"
          >
            <MessageSquare size={36} className="opacity-30" />
            <p className="text-sm">No inquiries yet.</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">Contact</TableHead>
                <TableHead className="font-semibold">Company</TableHead>
                <TableHead className="font-semibold">
                  Product Interest
                </TableHead>
                <TableHead className="font-semibold">Date</TableHead>
                <TableHead className="font-semibold text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inquiries.map((inq, i) => (
                <TableRow
                  key={inq.id.toString()}
                  data-ocid={`admin.inquiry.row.${i + 1}`}
                  className="hover:bg-muted/30"
                >
                  <TableCell>
                    <div className="font-medium text-sm">{inq.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {inq.email}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {inq.company || "—"}
                  </TableCell>
                  <TableCell className="text-sm">
                    <span className="text-foreground">
                      {inq.productInterest || "—"}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatDate(inq.timestamp)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setViewInquiry(inq)}
                        className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                        title="View message"
                      >
                        <Eye size={13} />
                      </Button>
                      <Button
                        data-ocid={`admin.inquiry.delete_button.${i + 1}`}
                        size="sm"
                        variant="ghost"
                        onClick={() => setDeleteTarget(inq)}
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 size={13} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      {/* View Inquiry Dialog */}
      <Dialog
        open={!!viewInquiry}
        onOpenChange={(o) => !o && setViewInquiry(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-heading">
              Inquiry from {viewInquiry?.name}
            </DialogTitle>
            <DialogDescription>
              {viewInquiry?.email}
              {viewInquiry?.company ? ` · ${viewInquiry.company}` : ""}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-2 space-y-4">
            {viewInquiry?.productInterest && (
              <div>
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground block mb-1">
                  Product Interest
                </span>
                <p className="text-sm text-foreground">
                  {viewInquiry.productInterest}
                </p>
              </div>
            )}
            <div>
              <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground block mb-1">
                Message
              </span>
              <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                {viewInquiry?.message}
              </p>
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground block mb-1">
                Received
              </span>
              <p className="text-sm text-foreground">
                {viewInquiry ? formatDate(viewInquiry.timestamp) : "—"}
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Inquiry?</AlertDialogTitle>
            <AlertDialogDescription>
              Delete the inquiry from <strong>{deleteTarget?.name}</strong>?
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid="admin.inquiry.delete_cancel_button"
              onClick={() => setDeleteTarget(null)}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              data-ocid="admin.inquiry.delete_confirm_button"
              onClick={confirmDelete}
              disabled={deleting}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
            >
              {deleting ? (
                <Loader2 size={14} className="animate-spin mr-1.5" />
              ) : null}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
