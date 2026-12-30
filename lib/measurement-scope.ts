import { siteConfig } from "@/lib/site";

/**
 * Hangi ziyaretler ölçülür? GA4, Clarity ve reklam etiketleri yalnızca
 * 1. canlı alan adında (önizleme ve yerel adresler sayılmaz) ve
 * 2. site sahibinin işaretlemediği cihazlarda yüklenir.
 * Cihaz işareti /admin sayfasında konur ve yalnızca o tarayıcıda (localStorage) durur.
 */
const DEVICE_STORAGE_KEY = "hz-owner-device";
const DEVICE_CHANGE_EVENT = "hz:owner-device";

type DeviceMark = "excluded" | "included";

function readMark(): DeviceMark | null {
  try {
    const mark = window.localStorage.getItem(DEVICE_STORAGE_KEY);
    return mark === "excluded" || mark === "included" ? mark : null;
  } catch {
    return null;
  }
}

function writeMark(mark: DeviceMark) {
  try {
    window.localStorage.setItem(DEVICE_STORAGE_KEY, mark);
  } catch {
    /* Depolama kapalıysa işaret konamaz; sayfa durumu "ölçülüyor" olarak gösterir. */
  }
  window.dispatchEvent(new Event(DEVICE_CHANGE_EVENT));
}

export const isDeviceExcluded = () => readMark() === "excluded";

export const setDeviceExcluded = (excluded: boolean) => writeMark(excluded ? "excluded" : "included");

/** /admin'i açan cihaz sahibindir: daha önce elle seçim yapılmadıysa ölçüm dışı bırakılır. */
export function excludeDeviceByDefault() {
  if (readMark() === null) writeMark("excluded");
}

export function subscribeToDeviceMark(onChange: () => void) {
  window.addEventListener(DEVICE_CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(DEVICE_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function isLiveHost(hostname: string) {
  const liveHost = new URL(siteConfig.baseUrl).hostname;
  return hostname === liveHost || hostname === `www.${liveHost}`;
}

export const isVisitMeasured = () => isLiveHost(window.location.hostname) && !isDeviceExcluded();
