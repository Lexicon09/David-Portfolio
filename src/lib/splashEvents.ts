const CARD_LANDED_EVENT = "od:card-landed";
const SPLASH_DONE_EVENT = "od:splash-done";

let cardLanded = false;
let splashFinished = false;

export function isCardLanded(): boolean {
  return cardLanded;
}

export function notifyCardLanded(): void {
  if (cardLanded) return;
  cardLanded = true;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(CARD_LANDED_EVENT));
  }
}

export function onCardLanded(callback: () => void): () => void {
  if (cardLanded) {
    callback();
    return () => {};
  }
  if (typeof window === "undefined") return () => {};
  window.addEventListener(CARD_LANDED_EVENT, callback, { once: true });
  return () => window.removeEventListener(CARD_LANDED_EVENT, callback);
}

export function isSplashFinished(): boolean {
  return splashFinished;
}

export function notifySplashDone(): void {
  notifyCardLanded();
  if (splashFinished) return;
  splashFinished = true;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(SPLASH_DONE_EVENT));
  }
}

export function onSplashDone(callback: () => void): () => void {
  if (splashFinished) {
    callback();
    return () => {};
  }
  if (typeof window === "undefined") return () => {};
  window.addEventListener(SPLASH_DONE_EVENT, callback, { once: true });
  return () => window.removeEventListener(SPLASH_DONE_EVENT, callback);
}
