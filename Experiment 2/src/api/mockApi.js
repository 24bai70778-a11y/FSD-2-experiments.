// Simulates a backend server. localStorage stands in for the database,
// and the artificial delay mimics real network latency, so the rest of
// the app can be written exactly as it would be against a real API.

const DB_KEY = "drafts_db";
const NETWORK_DELAY = 500;

const readDB = () => JSON.parse(localStorage.getItem(DB_KEY)) || [];
const writeDB = (items) => localStorage.setItem(DB_KEY, JSON.stringify(items));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockApi = {
  async fetchDrafts() {
    await wait(NETWORK_DELAY);
    return readDB();
  },

  async saveDraft(draft) {
    await wait(NETWORK_DELAY);
    const items = readDB();
    const newDraft = {
      ...draft,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    writeDB([...items, newDraft]);
    return newDraft;
  },

  async updateDraft(id, changes) {
    await wait(NETWORK_DELAY);
    const items = readDB();
    const updated = items.map((d) => (d.id === id ? { ...d, ...changes } : d));
    writeDB(updated);
    return updated.find((d) => d.id === id);
  },

  async deleteDraft(id) {
    await wait(NETWORK_DELAY);
    const items = readDB();
    writeDB(items.filter((d) => d.id !== id));
    return id;
  },
};
