import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  FileSignature,
  MapPin,
  Package,
  PenLine,
  Trash2,
  XCircle,
} from "lucide-react";
import { useRef, useState } from "react";
import type { DeliveryPublic, SignatureStatus } from "../types";

// ─── Mark Delivered Modal ────────────────────────────────────────────────────

interface MarkDeliveredModalProps {
  delivery: DeliveryPublic | null;
  open: boolean;
  onClose: () => void;
  onConfirm: (
    notes: string,
    signatureStatus: SignatureStatus,
    proofPhoto?: Uint8Array,
  ) => Promise<void>;
  loading: boolean;
}

const SIG_OPTIONS: {
  value: SignatureStatus["__kind__"];
  label: string;
  icon: React.ReactNode;
}[] = [
  {
    value: "pending",
    label: "Pending",
    icon: <PenLine className="w-4 h-4" />,
  },
  {
    value: "signed",
    label: "Signed",
    icon: <FileSignature className="w-4 h-4" />,
  },
  {
    value: "declined",
    label: "Declined",
    icon: <XCircle className="w-4 h-4" />,
  },
];

export function MarkDeliveredModal({
  delivery,
  open,
  onClose,
  onConfirm,
  loading,
}: MarkDeliveredModalProps) {
  const [notes, setNotes] = useState("");
  const [sigKind, setSigKind] =
    useState<SignatureStatus["__kind__"]>("pending");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoBytes, setPhotoBytes] = useState<Uint8Array | undefined>(
    undefined,
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClose = () => {
    setNotes("");
    setSigKind("pending");
    setPhotoPreview(null);
    setPhotoBytes(undefined);
    onClose();
  };

  const buildSigStatus = (
    kind: SignatureStatus["__kind__"],
  ): SignatureStatus => {
    if (kind === "signed")
      return { __kind__: "signed", signed: { getDirectURL: () => "" } };
    if (kind === "declined") return { __kind__: "declined", declined: null };
    return { __kind__: "pending", pending: null };
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const buf = ev.target?.result as ArrayBuffer;
      setPhotoBytes(new Uint8Array(buf));
      setPhotoPreview(URL.createObjectURL(file));
    };
    reader.readAsArrayBuffer(file);
  };

  const removePhoto = () => {
    setPhotoPreview(null);
    setPhotoBytes(undefined);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleConfirm = async () => {
    await onConfirm(notes, buildSigStatus(sigKind), photoBytes);
    setNotes("");
    setSigKind("pending");
    setPhotoPreview(null);
    setPhotoBytes(undefined);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent className="max-w-sm rounded-2xl mx-4 gap-0 p-0 overflow-hidden">
        {/* Green accent header */}
        <div className="bg-primary/10 px-5 pt-5 pb-4 border-b border-border">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-primary" />
              </div>
              <DialogTitle className="font-display text-foreground">
                Confirm Delivery
              </DialogTitle>
            </div>
          </DialogHeader>
        </div>

        <div className="px-5 py-4 space-y-4">
          {/* Order summary */}
          <div className="bg-muted/50 rounded-xl p-3 space-y-1.5">
            <div className="flex items-center gap-1.5">
              <Package className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
              <span className="text-xs text-muted-foreground">Order</span>
              <span className="text-xs font-mono font-semibold text-foreground ml-auto">
                {delivery?.orderId}
              </span>
            </div>
            <div className="flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-muted-foreground mt-0.5 flex-shrink-0" />
              <span className="text-sm text-foreground leading-snug">
                {delivery?.address}
              </span>
            </div>
          </div>

          {/* Signature status */}
          <div className="space-y-2">
            <Label className="text-xs font-semibold">Signature Status</Label>
            <div
              className="grid grid-cols-3 gap-2"
              data-ocid="sig-status-selector"
            >
              {SIG_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setSigKind(opt.value)}
                  data-ocid={`sig-option-${opt.value}`}
                  className={`flex flex-col items-center gap-1.5 py-2.5 px-1 rounded-xl border text-xs font-medium transition-smooth focus-visible:ring-2 focus-visible:ring-ring ${
                    sigKind === opt.value
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {opt.icon}
                  <span className="leading-tight text-center">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Proof photo */}
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">
              Proof Photo{" "}
              <span className="text-muted-foreground font-normal">
                (optional)
              </span>
            </Label>
            {photoPreview ? (
              <div className="relative rounded-xl overflow-hidden border border-border">
                <img
                  src={photoPreview}
                  alt="Proof of delivery"
                  className="w-full h-32 object-cover"
                />
                <button
                  type="button"
                  onClick={removePhoto}
                  aria-label="Remove proof photo"
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-destructive/90 text-destructive-foreground flex items-center justify-center hover:bg-destructive transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                data-ocid="proof-photo-upload-btn"
                className="w-full h-20 rounded-xl border-2 border-dashed border-border flex flex-col items-center justify-center gap-1.5 text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors"
              >
                <Camera className="w-5 h-5" />
                <span className="text-xs font-medium">
                  Take or upload a photo
                </span>
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handlePhotoChange}
              data-ocid="proof-photo-input"
            />
          </div>

          {/* Notes */}
          <div className="space-y-1.5">
            <Label htmlFor="deliver-notes" className="text-xs font-semibold">
              Delivery Notes{" "}
              <span className="text-muted-foreground font-normal">
                (optional)
              </span>
            </Label>
            <Textarea
              id="deliver-notes"
              placeholder="Left at door, handed to neighbour…"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="resize-none rounded-xl text-sm h-20"
              data-ocid="deliver-notes-input"
            />
          </div>
        </div>

        <DialogFooter className="px-5 pb-5 gap-2 flex-row">
          <Button
            variant="outline"
            className="flex-1 rounded-xl h-11"
            onClick={handleClose}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            className="flex-1 rounded-xl h-11 font-bold"
            onClick={handleConfirm}
            disabled={loading}
            data-ocid="confirm-delivered-btn"
          >
            {loading ? "Saving…" : "Confirm"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Mark Failed Modal ───────────────────────────────────────────────────────

interface MarkFailedModalProps {
  delivery: DeliveryPublic | null;
  open: boolean;
  onClose: () => void;
  onConfirm: (notes: string) => Promise<void>;
  loading: boolean;
}

export function MarkFailedModal({
  delivery,
  open,
  onClose,
  onConfirm,
  loading,
}: MarkFailedModalProps) {
  const [notes, setNotes] = useState("");

  const handleClose = () => {
    setNotes("");
    onClose();
  };

  const handleConfirm = async () => {
    await onConfirm(notes);
    setNotes("");
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent className="max-w-sm rounded-2xl mx-4 gap-0 p-0 overflow-hidden">
        {/* Red accent header */}
        <div className="bg-destructive/10 px-5 pt-5 pb-4 border-b border-border">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-full bg-destructive/20 flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 text-destructive" />
              </div>
              <DialogTitle className="font-display text-destructive">
                Mark as Failed?
              </DialogTitle>
            </div>
          </DialogHeader>
        </div>

        <div className="px-5 py-4 space-y-4">
          {/* Customer summary */}
          <div className="bg-muted/50 rounded-xl p-3 space-y-0.5">
            <p className="text-xs text-muted-foreground">Customer</p>
            <p className="font-semibold text-foreground">
              {delivery?.customerName}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {delivery?.address}
            </p>
          </div>

          {/* Reason */}
          <div className="space-y-1.5">
            <Label htmlFor="fail-notes" className="text-xs font-semibold">
              Reason for failure <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="fail-notes"
              placeholder="Customer not available, wrong address, refused delivery…"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="resize-none rounded-xl text-sm h-24"
              data-ocid="fail-notes-input"
            />
          </div>
        </div>

        <DialogFooter className="px-5 pb-5 gap-2 flex-row">
          <Button
            variant="outline"
            className="flex-1 rounded-xl h-11"
            onClick={handleClose}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            className="flex-1 rounded-xl h-11 font-bold"
            onClick={handleConfirm}
            disabled={loading || !notes.trim()}
            data-ocid="confirm-failed-btn"
          >
            {loading ? "Saving…" : "Mark Failed"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
