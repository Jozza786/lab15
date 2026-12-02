// Ahb - REGNO
const KEY = "sessions";
const wait = () => new Promise(r => setTimeout(r, 300)); // fake 300ms delay

export class ApiError extends Error {
  constructor(status, message, errors = {}) {
    super(message);
    this.status = status; // 400 or 404
    this.errors = errors; // { field: message }
  }
}

const SEED = [
  { id: 1, subject: "Math", topic: "Integrals", minutes: 60, priority: "high", done: false },
  { id: 2, subject: "CS", topic: "React Router", minutes: 45, priority: "medium", done: true },
];

function save(data) { localStorage.setItem(KEY, JSON.stringify(data)); }
function load() {
  const raw = localStorage.getItem(KEY);
  if (!raw) { save(SEED); return [...SEED]; } // first run uses seed
  return JSON.parse(raw);
}

// validate and clean a full object, throw 400 if bad
function clean(b) {
  const errors = {};
  const subject = String(b.subject ?? "").trim();
  const topic = String(b.topic ?? "").trim();
  const minutes = Number(b.minutes);
  if (!subject) errors.subject = "Subject is required";
  if (!topic) errors.topic = "Topic is required";
  if (!Number.isInteger(minutes) || minutes < 10 || minutes > 240)
    errors.minutes = "Minutes must be a whole number from 10 to 240";
  if (!["low", "medium", "high"].includes(b.priority))
    errors.priority = "Priority must be low, medium or high";
  if (Object.keys(errors).length) throw new ApiError(400, "Validation failed", errors);
  return { subject, topic, minutes, priority: b.priority, done: Boolean(b.done) };
}

// find index by id, throw 404 if missing
function find(data, id) {
  const i = data.findIndex(s => s.id === Number(id));
  if (i === -1) throw new ApiError(404, "Session not found");
  return i;
}

export const sessionsApi = {
  async list() { await wait(); return load(); },
  async get(id) { await wait(); const d = load(); return d[find(d, id)]; },
  async create(body) {
    await wait();
    const item = { id: Date.now(), ...clean(body) };
    const d = load(); d.push(item); save(d);
    return item;
  },
  async update(id, body) { // PUT: replace whole item
    await wait();
    const d = load(); const i = find(d, id);
    d[i] = { id: d[i].id, ...clean(body) }; save(d);
    return d[i];
  },
  async patch(id, body) { // PATCH: change some fields
    await wait();
    const d = load(); const i = find(d, id);
    d[i] = { id: d[i].id, ...clean({ ...d[i], ...body }) }; save(d);
    return d[i];
  },
  async remove(id) {
    await wait();
    const d = load(); const i = find(d, id);
    d.splice(i, 1); save(d);
  },
};
