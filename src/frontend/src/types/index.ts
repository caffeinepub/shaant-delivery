export type DeliveryStatus = "pending" | "completed" | "failed";

export type SignatureStatus =
  | { __kind__: "pending"; pending: null }
  | { __kind__: "signed"; signed: { getDirectURL(): string } }
  | { __kind__: "declined"; declined: null };

export interface ExternalBlobLike {
  getDirectURL(): string;
  getBytes(): Promise<Uint8Array<ArrayBuffer>>;
}

export interface DeliveryPublic {
  id: bigint;
  orderId: string;
  customerName: string;
  address: string;
  status: DeliveryStatus;
  notes: string;
  assignedTo: string;
  createdAt: bigint;
  completedAt?: bigint | null;
  proofPhoto?: ExternalBlobLike | null;
  signatureStatus: SignatureStatus;
}

export interface DeliveryStats {
  total: bigint;
  completed: bigint;
  pending: bigint;
  failed: bigint;
  completionRate: bigint;
}

export interface UserProfile {
  name: string;
}

export interface CompleteDeliveryInput {
  deliveryId: bigint;
  notes: string;
  signatureStatus: SignatureStatus;
  proofPhoto?: Uint8Array;
}

export type ActiveTab = "pending" | "completed" | "profile";
