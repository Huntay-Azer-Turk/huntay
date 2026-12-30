"use client";

import {
  excludeDeviceByDefault,
  isDeviceExcluded,
  setDeviceExcluded,
  subscribeToDeviceMark,
} from "@/lib/measurement-scope";
import { useEffect, useSyncExternalStore } from "react";

/** Bu tarayıcının ziyaretleri GA4 ve Clarity'ye girsin mi? /admin açılınca kendiliğinden kapanır. */
export function DeviceMeasurement() {
  const excluded = useSyncExternalStore(subscribeToDeviceMark, isDeviceExcluded, () => false);
  useEffect(excludeDeviceByDefault, []);

  return (
    <section className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm">
      <p>
        {excluded
          ? "Bu cihazdaki ziyaretleriniz ölçülmüyor (Google Analytics ve Clarity)."
          : "Bu cihazdaki ziyaretleriniz ölçülüyor (Google Analytics ve Clarity)."}
      </p>
      <button
        type="button"
        onClick={() => setDeviceExcluded(!excluded)}
        className="inline-flex items-center justify-center rounded-lg border border-border px-4 py-2 font-medium transition hover:border-accent"
      >
        {excluded ? "Bu cihazı ölç" : "Bu cihazı ölçme"}
      </button>
    </section>
  );
}
