const STORAGE_KEY = "notes-app-items";

const form = document.getElementById("note-form");
const input = document.getElementById("note-input");
const list = document.getElementById("note-list");
const offlineMessage = document.getElementById("offline-message");

function loadNotes() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

let notes = loadNotes();

function showNotes() {
  list.replaceChildren();

  for (const note of notes) {
    const item = document.createElement("li");
    item.textContent = note;
    list.appendChild(item);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  const updatedNotes = [text, ...notes];

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedNotes));
  } catch {
    alert("Your note could not be saved. Browser storage may be full or blocked.");
    return;
  }

  notes = updatedNotes;
  input.value = "";
  showNotes();
});

function updateOfflineMessage() {
  offlineMessage.hidden = navigator.onLine;
}

window.addEventListener("online", updateOfflineMessage);
window.addEventListener("offline", updateOfflineMessage);

showNotes();
updateOfflineMessage();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch((error) => {
    console.error("Service worker registration failed:", error);
  });
}