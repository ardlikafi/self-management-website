export type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

let deferredInstall: InstallPromptEvent | null = null;
let waitingWorker: ServiceWorker | null = null;

export const getDeferredInstall = () => deferredInstall;
export const hasWaitingUpdate = () => Boolean(waitingWorker);

export async function promptInstall(): Promise<"accepted" | "dismissed" | "unavailable"> {
  if (!deferredInstall) return "unavailable";
  await deferredInstall.prompt();
  const choice = await deferredInstall.userChoice;
  deferredInstall = null;
  window.dispatchEvent(new CustomEvent("lifeos:install-availability"));
  return choice.outcome;
}

export function applyUpdate() {
  waitingWorker?.postMessage({ type: "SKIP_WAITING" });
}

export function registerPwa() {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstall = event as InstallPromptEvent;
    window.dispatchEvent(new CustomEvent("lifeos:install-availability"));
  });
  window.addEventListener("appinstalled", () => {
    deferredInstall = null;
    window.dispatchEvent(new CustomEvent("lifeos:install-availability"));
  });

  if (!("serviceWorker" in navigator) || import.meta.env.DEV) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").then((registration) => {
      if (registration.waiting) {
        waitingWorker = registration.waiting;
        window.dispatchEvent(new CustomEvent("lifeos:update-available"));
      }
      registration.addEventListener("updatefound", () => {
        const worker = registration.installing;
        worker?.addEventListener("statechange", () => {
          if (worker.state === "installed" && navigator.serviceWorker.controller) {
            waitingWorker = worker;
            window.dispatchEvent(new CustomEvent("lifeos:update-available"));
          }
        });
      });
    }).catch(() => { /* PWA opsional, aplikasi web tetap jalan. */ });
    let reloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (reloading) return;
      reloading = true;
      window.location.reload();
    });
  });
}

export const isStandalone = () =>
  window.matchMedia("(display-mode: standalone)").matches ||
  Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
