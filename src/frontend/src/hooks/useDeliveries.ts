import { useActor as useCaffeineActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  CompleteDeliveryInput,
  DeliveryPublic,
  DeliveryStats,
  UserProfile,
} from "../types";

function useActor() {
  return useCaffeineActor(createActor);
}

function normalizeDelivery(d: unknown): DeliveryPublic {
  const raw = d as DeliveryPublic & {
    status: { __kind__: string } | string;
    assignedTo: unknown;
  };
  const status =
    typeof raw.status === "object" && raw.status !== null
      ? ((
          raw.status as { __kind__: string }
        ).__kind__?.toLowerCase() as DeliveryPublic["status"])
      : (raw.status as DeliveryPublic["status"]);
  return {
    ...raw,
    status,
    assignedTo: String(raw.assignedTo),
  };
}

export function useMyDeliveries() {
  const { actor, isFetching } = useActor();
  return useQuery<DeliveryPublic[]>({
    queryKey: ["deliveries", "all"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await (
        actor as unknown as { getMyDeliveries: () => Promise<DeliveryPublic[]> }
      ).getMyDeliveries();
      return (result ?? []).map(normalizeDelivery);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 15000,
  });
}

export function useMyDeliveriesByStatus(
  status: "pending" | "completed" | "failed",
) {
  const { actor, isFetching } = useActor();
  return useQuery<DeliveryPublic[]>({
    queryKey: ["deliveries", "byStatus", status],
    queryFn: async () => {
      if (!actor) return [];
      const candid = { __kind__: status };
      const result = await (
        actor as unknown as {
          getMyDeliveriesByStatus: (s: unknown) => Promise<DeliveryPublic[]>;
        }
      ).getMyDeliveriesByStatus(candid);
      return (result ?? []).map(normalizeDelivery);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 15000,
  });
}

export function useDeliveryStats() {
  const { actor, isFetching } = useActor();
  return useQuery<DeliveryStats>({
    queryKey: ["deliveries", "stats"],
    queryFn: async () => {
      if (!actor)
        return {
          total: 0n,
          completed: 0n,
          pending: 0n,
          failed: 0n,
          completionRate: 0n,
        };
      return (
        actor as unknown as { getMyDeliveryStats: () => Promise<DeliveryStats> }
      ).getMyDeliveryStats();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30000,
  });
}

export function useUserProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile | null>({
    queryKey: ["profile"],
    queryFn: async () => {
      if (!actor) return null;
      const result = await (
        actor as unknown as {
          getCallerUserProfile: () => Promise<[UserProfile] | []>;
        }
      ).getCallerUserProfile();
      return result?.[0] ?? null;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("Not connected");
      await (
        actor as unknown as {
          saveCallerUserProfile: (p: UserProfile) => Promise<void>;
        }
      ).saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}

export function useCompleteDelivery() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CompleteDeliveryInput) => {
      if (!actor) throw new Error("Not connected");
      await (
        actor as unknown as {
          completeDelivery: (i: CompleteDeliveryInput) => Promise<void>;
        }
      ).completeDelivery(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["deliveries"] });
    },
  });
}

export function useSearchDeliveries(searchTerm: string) {
  const { actor, isFetching } = useActor();
  return useQuery<DeliveryPublic[]>({
    queryKey: ["deliveries", "search", searchTerm],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.searchMyDeliveries(searchTerm);
      return (result ?? []).map(normalizeDelivery);
    },
    enabled: !!actor && !isFetching && searchTerm.trim().length > 0,
  });
}

export function useFailDelivery() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      deliveryId,
      notes: _notes,
    }: { deliveryId: bigint; notes: string }) => {
      if (!actor) throw new Error("Not connected");
      await (
        actor as unknown as {
          failDelivery: (id: bigint) => Promise<void>;
        }
      ).failDelivery(deliveryId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["deliveries"] });
    },
  });
}
