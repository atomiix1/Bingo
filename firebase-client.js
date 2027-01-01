import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getDatabase,
  ref,
  get,
  set,
  update,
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

export function gameRef() {
  return ref(database, "partidas/partida-unica");
}

export function gameEventRef() {
  return ref(database, "partidas/partida-unica/evento");
}

export { get, set, update, onValue };
