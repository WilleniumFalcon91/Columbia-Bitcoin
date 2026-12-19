"use client";

import dynamic from "next/dynamic";

// Leaflet needs `window`, so the maps skip SSR. `ssr: false` is only allowed
// inside a Client Component, which is why these wrappers live here.
function MapLoading() {
  return (
    <div className="w-full h-[420px] sm:h-[560px] lg:h-[640px] rounded-2xl border border-border bg-muted flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 rounded-full border-[3px] border-primary border-t-transparent animate-spin" />
        <p className="text-sm text-muted-foreground">Loading map…</p>
      </div>
    </div>
  );
}

export const LazyBitcoinMap = dynamic(() => import("@/components/BitcoinMap"), {
  ssr: false,
  loading: MapLoading,
});

export const LazyMeetupMap = dynamic(() => import("@/components/MeetupMap"), {
  ssr: false,
  loading: MapLoading,
});
