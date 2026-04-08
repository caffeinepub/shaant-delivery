import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  Clock,
  FileText,
  ImageOff,
  MapPin,
  Package,
  PenLine,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import type { DeliveryPublic, SignatureStatus } from "../types";

function sigLabel(sig: SignatureStatus): { text: string; color: string } {
  if (sig.__kind__ === "signed")
    return { text: "Signed", color: "text-primary" };
  if (sig.__kind__ === "declined")
    return { text: "Declined", color: "text-destructive" };
  return { text: "Pending", color: "text-muted-foreground" };
}

interface Props {
  delivery: DeliveryPublic;
}

export function CompletedDeliveryCard({ delivery }: Props) {
  const [photoOpen, setPhotoOpen] = useState(false);

  const completedDate = delivery.completedAt
    ? new Date(Number(delivery.completedAt) / 1_000_000)
    : null;
  const dateStr = completedDate
    ? completedDate.toLocaleDateString([], {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";
  const timeStr = completedDate
    ? completedDate.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  const isFailed = delivery.status === "failed";
  const proofUrl = delivery.proofPhoto?.getDirectURL?.();
  const sig = sigLabel(delivery.signatureStatus);

  return (
    <>
      <div
        className="card-delivery p-4 space-y-3"
        data-ocid={`completed-delivery-card-${delivery.id}`}
      >
        {/* Header row */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">
              Customer
            </p>
            <p className="font-bold text-foreground font-display truncate leading-tight">
              {delivery.customerName}
            </p>
          </div>
          {isFailed ? (
            <Badge
              variant="outline"
              className="bg-destructive/10 text-destructive border-destructive/25 text-[11px] font-bold uppercase tracking-wide flex-shrink-0 gap-1"
            >
              <XCircle className="w-3 h-3" />
              Failed
            </Badge>
          ) : (
            <Badge
              variant="outline"
              className="bg-primary/10 text-primary border-primary/20 text-[11px] font-bold uppercase tracking-wide flex-shrink-0 gap-1"
            >
              <CheckCircle2 className="w-3 h-3" />
              Delivered
            </Badge>
          )}
        </div>

        {/* Address */}
        <div className="flex items-start gap-2">
          <MapPin className="w-3.5 h-3.5 text-muted-foreground mt-0.5 flex-shrink-0" />
          <p className="text-sm text-muted-foreground leading-snug break-words min-w-0">
            {delivery.address}
          </p>
        </div>

        {/* Order ID + timestamp */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            <Package className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
            <span className="text-xs font-mono text-muted-foreground">
              {delivery.orderId}
            </span>
          </div>
          {completedDate && (
            <div className="flex items-center gap-1 ml-auto text-xs text-muted-foreground">
              <Clock className="w-3 h-3 flex-shrink-0" />
              <span>{dateStr}</span>
              <span className="text-border">·</span>
              <span>{timeStr}</span>
            </div>
          )}
        </div>

        {/* Signature + proof row */}
        <div className="flex items-center gap-3 border-t border-border pt-2.5">
          <div className="flex items-center gap-1.5 flex-1 min-w-0">
            <PenLine className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
            <span className={`text-xs font-semibold ${sig.color}`}>
              {sig.text}
            </span>
          </div>

          {proofUrl ? (
            <button
              type="button"
              onClick={() => setPhotoOpen(true)}
              aria-label="View proof of delivery photo"
              data-ocid={`proof-photo-btn-${delivery.id}`}
              className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              <span className="w-7 h-7 rounded-md overflow-hidden border border-border flex-shrink-0">
                <img
                  src={proofUrl}
                  alt="Proof"
                  className="w-full h-full object-cover"
                />
              </span>
              View proof
            </button>
          ) : (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <ImageOff className="w-3.5 h-3.5" />
              No photo
            </div>
          )}
        </div>

        {/* Notes */}
        {delivery.notes && (
          <div className="flex items-start gap-2 border-t border-border pt-2.5">
            <FileText className="w-3.5 h-3.5 text-muted-foreground mt-0.5 flex-shrink-0" />
            <p className="text-xs text-muted-foreground italic leading-snug line-clamp-3 min-w-0">
              {delivery.notes}
            </p>
          </div>
        )}
      </div>

      {/* Proof photo lightbox */}
      {photoOpen && proofUrl && (
        <dialog
          open
          className="fixed inset-0 z-50 bg-foreground/80 backdrop-blur-sm flex items-center justify-center p-4 w-full h-full max-w-none max-h-none m-0 border-none"
          aria-label="Proof of delivery photo"
          data-ocid="proof-photo-lightbox"
          onClick={() => setPhotoOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setPhotoOpen(false)}
        >
          <div
            className="bg-card rounded-xl overflow-hidden max-w-sm w-full shadow-xl"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <p className="text-sm font-bold font-display text-foreground">
                Proof of Delivery
              </p>
              <button
                type="button"
                onClick={() => setPhotoOpen(false)}
                aria-label="Close photo"
                className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-md"
              >
                ✕
              </button>
            </div>
            <img
              src={proofUrl}
              alt="Proof of delivery"
              className="w-full object-contain max-h-80"
            />
            <div className="px-4 py-3 border-t border-border">
              <p className="text-xs font-mono text-muted-foreground">
                Order: {delivery.orderId}
              </p>
              {completedDate && (
                <p className="text-xs text-muted-foreground mt-0.5">
                  {dateStr} at {timeStr}
                </p>
              )}
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
