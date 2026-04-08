import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { PackageCheck, Search, X } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import { CompletedDeliveryCard } from "../components/CompletedDeliveryCard";
import {
  useMyDeliveriesByStatus,
  useSearchDeliveries,
} from "../hooks/useDeliveries";
import type { DeliveryPublic, DeliveryStatus } from "../types";

type FilterTab = "all" | "completed" | "failed";

const FILTER_TABS: { value: FilterTab; label: string }[] = [
  { value: "all", label: "All" },
  { value: "completed", label: "Delivered" },
  { value: "failed", label: "Failed" },
];

function filterByStatus(
  items: DeliveryPublic[],
  filter: FilterTab,
): DeliveryPublic[] {
  if (filter === "all") return items;
  return items.filter((d) => d.status === (filter as DeliveryStatus));
}

export default function CompletedDeliveriesPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterTab>("all");
  const deferredQuery = useDeferredValue(query.trim());
  const isSearching = deferredQuery.length > 0;

  const { data: completed, isLoading: loadingC } =
    useMyDeliveriesByStatus("completed");
  const { data: failed, isLoading: loadingF } =
    useMyDeliveriesByStatus("failed");
  const { data: searchResults, isLoading: loadingSearch } =
    useSearchDeliveries(deferredQuery);

  const allDeliveries = useMemo(() => {
    const base = [
      ...(completed ?? []).map((d) => ({ ...d, status: "completed" as const })),
      ...(failed ?? []).map((d) => ({ ...d, status: "failed" as const })),
    ].sort((a, b) => {
      const aT = a.completedAt ? Number(a.completedAt) : Number(a.createdAt);
      const bT = b.completedAt ? Number(b.completedAt) : Number(b.createdAt);
      return bT - aT;
    });
    return base;
  }, [completed, failed]);

  const displayList = useMemo(() => {
    if (isSearching) {
      return filterByStatus(searchResults ?? [], filter);
    }
    return filterByStatus(allDeliveries, filter);
  }, [isSearching, searchResults, allDeliveries, filter]);

  const isLoading = isSearching ? loadingSearch : loadingC || loadingF;

  return (
    <div className="p-4 space-y-4">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold font-display text-foreground">
          History
        </h2>
        {!isLoading && (
          <span className="text-xs font-semibold text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
            {displayList.length}{" "}
            {displayList.length === 1 ? "entry" : "entries"}
          </span>
        )}
      </div>

      {/* Search bar */}
      <div className="relative" data-ocid="search-bar">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <Input
          type="search"
          placeholder="Order ID or customer name…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9 pr-9 bg-card border-input text-sm"
          data-ocid="search-input"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            data-ocid="search-clear"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filter tabs */}
      <div
        className="flex gap-2 bg-muted/60 rounded-lg p-1"
        role="tablist"
        aria-label="Filter deliveries"
        data-ocid="filter-tabs"
      >
        {FILTER_TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={filter === tab.value}
            onClick={() => setFilter(tab.value)}
            data-ocid={`filter-tab-${tab.value}`}
            className={[
              "flex-1 text-xs font-semibold py-1.5 rounded-md transition-smooth",
              filter === tab.value
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            ].join(" ")}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Loading skeletons */}
      {isLoading && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="w-full h-36 rounded-xl" />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && displayList.length === 0 && (
        <div
          className="flex flex-col items-center justify-center py-16 text-center"
          data-ocid="completed-empty-state"
        >
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <PackageCheck className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-base font-bold text-foreground mb-1">
            {isSearching ? "No results found" : "No deliveries yet"}
          </h3>
          <p className="text-sm text-muted-foreground max-w-xs">
            {isSearching
              ? `No deliveries match "${deferredQuery}". Try a different order ID or customer name.`
              : "Completed and failed deliveries will appear here."}
          </p>
        </div>
      )}

      {/* Delivery list */}
      {!isLoading && displayList.length > 0 && (
        <div className="space-y-3" data-ocid="completed-list">
          {displayList.map((d) => (
            <CompletedDeliveryCard key={String(d.id)} delivery={d} />
          ))}
        </div>
      )}
    </div>
  );
}
