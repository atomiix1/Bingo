import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getDatabase,
  ref,
  get,
  set,
  onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { firebaseConfig } from "./firebase-config.js";

const requiredConfig = ["apiKey", "authDomain", "databaseURL", "projectId", "appId"];
const missingConfig = requiredConfig.filter(key => {
  const value = firebaseConfig[key];
  return !value || value.startsWith("REEMPLAZAR_");
});

if (missingConfig.length) {
  throw new Error(`Completa firebase-config.js con los valores que faltan: ${missingConfig.join(", ")}.`);
}

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export function gameRef(sessionId) {
  return ref(database, `partidas/${sessionId}`);
}

export { get, set, onValue };
