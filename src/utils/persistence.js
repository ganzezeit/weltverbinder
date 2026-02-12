import { STORE_KEY } from "./constants";

export async function saveState(s) {
  try {
    await window.storage.set(STORE_KEY, JSON.stringify(s));
  } catch (e) {}
}

export async function loadState() {
  try {
    const r = await window.storage.get(STORE_KEY);
    return r ? JSON.parse(r.value) : null;
  } catch (e) {
    return null;
  }
}
