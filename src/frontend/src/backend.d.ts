import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface DeliveryInput {
    customerName: string;
    assignedTo: UserId;
    orderId: string;
    address: string;
}
export type Timestamp = bigint;
export type DeliveryId = bigint;
export type SignatureStatus = {
    __kind__: "pending";
    pending: null;
} | {
    __kind__: "signed";
    signed: ExternalBlob;
} | {
    __kind__: "declined";
    declined: null;
};
export interface CompleteDeliveryInput {
    proofPhoto?: ExternalBlob;
    deliveryId: DeliveryId;
    signatureStatus: SignatureStatus;
    notes: string;
}
export interface DeliveryPublic {
    id: DeliveryId;
    proofPhoto?: ExternalBlob;
    customerName: string;
    status: DeliveryStatus;
    completedAt?: Timestamp;
    assignedTo: UserId;
    createdAt: Timestamp;
    orderId: string;
    signatureStatus: SignatureStatus;
    address: string;
    notes: string;
}
export type UserId = Principal;
export interface DeliveryStats {
    total: bigint;
    completionRate: bigint;
    pending: bigint;
    completed: bigint;
    failed: bigint;
}
export interface UserProfile {
    name: string;
}
export enum DeliveryStatus {
    pending = "pending",
    completed = "completed",
    failed = "failed"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    assignDelivery(input: DeliveryInput): Promise<DeliveryId>;
    completeDelivery(input: CompleteDeliveryInput): Promise<boolean>;
    failDelivery(deliveryId: DeliveryId): Promise<boolean>;
    getAllDeliveries(): Promise<Array<DeliveryPublic>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getDelivery(deliveryId: DeliveryId): Promise<DeliveryPublic | null>;
    getMyDeliveries(): Promise<Array<DeliveryPublic>>;
    getMyDeliveriesByStatus(status: DeliveryStatus): Promise<Array<DeliveryPublic>>;
    getMyDeliveryStats(): Promise<DeliveryStats>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchMyDeliveries(searchTerm: string): Promise<Array<DeliveryPublic>>;
}
