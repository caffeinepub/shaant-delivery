import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  MapPin,
  Package,
} from "lucide-react";
import type { DeliveryPublic } from "../types";

interface DeliveryCardProps {
  delivery: DeliveryPublic;
  onMarkDelivered: (d: DeliveryPublic) => void;
  onMarkFailed: (d: DeliveryPublic) => void;
  loading: boolean;
}

export function DeliveryCard({
  delivery,
  onMarkDelivered,
  onMarkFailed,
  loading,
}: DeliveryCardProps) {
  const createdDate = new Date(Number(delivery.createdAt) / 1_000_000);
  const timeStr = createdDate.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div
      className="card-delivery p-4"
      data-ocid={`delivery-card-${delivery.id}`}
    >
      {/* Top row: customer + status badge */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground mb-0.5">Customer</p>
          <p className="font-bold text-foreground font-display truncate text-base">
            {delivery.customerName}
          </p>
        </div>
        <Badge className="bg-primary/10 text-primary border-primary/20 text-xs font-semibold uppercase tracking-wide flex-shrink-0 mt-0.5">
          <Clock className="w-3 h-3 mr-1" />
          Pending
        </Badge>
      </div>

      {/* Address */}
      <div className="flex items-start gap-1.5 mb-2">
        <MapPin className="w-3.5 h-3.5 text-muted-foreground mt-0.5 flex-shrink-0" />
        <p className="text-sm text-foreground leading-snug">
          {delivery.address}
        </p>
      </div>

      {/* Order ID + time */}
      <div className="flex items-center gap-1.5 mb-4">
        <Package className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
        <span className="text-xs text-muted-foreground">Order:</span>
        <span className="text-xs font-mono font-semibold text-foreground">
          {delivery.orderId}
        </span>
        <span className="ml-auto text-xs text-muted-foreground">{timeStr}</span>
      </div>

      {/* Notes preview */}
      {delivery.notes && (
        <div className="bg-muted/50 rounded-lg px-3 py-2 mb-3">
          <p className="text-xs text-muted-foreground mb-0.5">Instructions</p>
          <p className="text-xs text-foreground line-clamp-2">
            {delivery.notes}
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        <Button
          className="flex-1 h-11 font-bold rounded-xl shadow-sm transition-smooth"
          onClick={() => onMarkDelivered(delivery)}
          disabled={loading}
          data-ocid={`mark-delivered-${delivery.id}`}
        >
          <CheckCircle2 className="w-4 h-4 mr-2" />
          Mark Delivered
        </Button>
        <Button
          variant="outline"
          className="h-11 px-3 rounded-xl border-destructive/40 text-destructive hover:bg-destructive/5 transition-smooth"
          onClick={() => onMarkFailed(delivery)}
          disabled={loading}
          data-ocid={`mark-failed-${delivery.id}`}
          aria-label="Mark as failed"
        >
          <AlertTriangle className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
