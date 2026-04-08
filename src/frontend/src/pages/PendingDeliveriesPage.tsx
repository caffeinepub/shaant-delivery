import { Skeleton } from "@/components/ui/skeleton";
import { ClipboardX } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { DeliveryCard } from "../components/DeliveryCard";
import {
  MarkDeliveredModal,
  MarkFailedModal,
} from "../components/MarkDeliveredModal";
import {
  useCompleteDelivery,
  useFailDelivery,
  useMyDeliveriesByStatus,
} from "../hooks/useDeliveries";
import type { DeliveryPublic, SignatureStatus } from "../types";

export default function PendingDeliveriesPage() {
  const { data: deliveries, isLoading } = useMyDeliveriesByStatus("pending");
  const { mutateAsync: completeDelivery, isPending: completing } =
    useCompleteDelivery();
  const { mutateAsync: failDelivery, isPending: failing } = useFailDelivery();

  const [deliverTarget, setDeliverTarget] = useState<DeliveryPublic | null>(
    null,
  );
  const [failTarget, setFailTarget] = useState<DeliveryPublic | null>(null);

  const handleDelivered = async (
    notes: string,
    signatureStatus: SignatureStatus,
    proofPhoto?: Uint8Array,
  ) => {
    if (!deliverTarget) return;
    try {
      await completeDelivery({
        deliveryId: deliverTarget.id,
        notes,
        signatureStatus,
        proofPhoto,
      });
      toast.success(
        `Delivery for ${deliverTarget.customerName} marked complete!`,
      );
      setDeliverTarget(null);
    } catch {
      toast.error("Failed to update delivery. Please try again.");
    }
  };

  const handleFailed = async (notes: string) => {
    if (!failTarget) return;
    try {
      await failDelivery({ deliveryId: failTarget.id, notes });
      toast.info(`Delivery for ${failTarget.customerName} marked as failed.`);
      setFailTarget(null);
    } catch {
      toast.error("Failed to update delivery. Please try again.");
    }
  };

  return (
    <div className="p-4 space-y-3">
      {/* Summary bar */}
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold font-display text-foreground">
          Pending Deliveries
        </h2>
        {!isLoading && (
          <span
            className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full"
            data-ocid="pending-count-badge"
          >
            {deliveries?.length ?? 0} remaining
          </span>
        )}
      </div>

      {/* Loading skeletons */}
      {isLoading && (
        <div className="space-y-3" data-ocid="pending-loading">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="w-full h-40 rounded-xl" />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && (!deliveries || deliveries.length === 0) && (
        <div
          className="flex flex-col items-center justify-center py-16 text-center"
          data-ocid="pending-empty-state"
        >
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <ClipboardX className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-base font-bold text-foreground mb-1">
            All caught up!
          </h3>
          <p className="text-sm text-muted-foreground">
            No pending deliveries right now.
          </p>
        </div>
      )}

      {/* Delivery cards */}
      {!isLoading &&
        deliveries?.map((d) => (
          <DeliveryCard
            key={String(d.id)}
            delivery={d}
            onMarkDelivered={(del) => setDeliverTarget(del)}
            onMarkFailed={(del) => setFailTarget(del)}
            loading={completing || failing}
          />
        ))}

      {/* Modals */}
      <MarkDeliveredModal
        delivery={deliverTarget}
        open={!!deliverTarget}
        onClose={() => setDeliverTarget(null)}
        onConfirm={handleDelivered}
        loading={completing}
      />

      <MarkFailedModal
        delivery={failTarget}
        open={!!failTarget}
        onClose={() => setFailTarget(null)}
        onConfirm={handleFailed}
        loading={failing}
      />
    </div>
  );
}
