// Ahb - REGNO
import { useState } from "react";

const EMPTY = { subject: "", topic: "", minutes: 30, priority: "medium", done: false };

function validate(f) { // client validation
  const e = {};
  if (!f.subject.trim()) e.subject = "Subject is required";
  if (!f.topic.trim()) e.topic = "Topic is required";
  const m = Number(f.minutes);
  if (!Number.isInteger(m) || m < 10 || m > 240) e.minutes = "Minutes must be 10 to 240";
  return e;
}

export default function SessionForm({ initial = EMPTY, onSubmit, label }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  function handleChange(e) { // ONE handler for all inputs
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");
    const clientErrors = validate(form);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length) return; // stop if client errors
    setSaving(true);
    try { await onSubmit(form); }
    catch (err) {
      if (err.status === 400) setErrors(err.errors); // server validation messages
      else setFormError(err.message);
    } finally { setSaving(false); }
  }

  return (
    <form className="box" onSubmit={handleSubmit}>
      {formError && <div className="status error">{formError}</div>}

      <label className="field">Subject
        <input type="text" name="subject" value={form.subject} onChange={handleChange} className={errors.subject ? "bad" : ""} />
      </label>
      {errors.subject && <small className="err">{errors.subject}</small>}

      <label className="field">Topic
        <input type="text" name="topic" value={form.topic} onChange={handleChange} className={errors.topic ? "bad" : ""} />
      </label>
      {errors.topic && <small className="err">{errors.topic}</small>}

      <label className="field">Minutes (10 to 240)
        <input type="number" name="minutes" value={form.minutes} onChange={handleChange} className={errors.minutes ? "bad" : ""} />
      </label>
      {errors.minutes && <small className="err">{errors.minutes}</small>}

      <div className="radios">Priority:{" "}
        {["low", "medium", "high"].map(p => (
          <label key={p}>
            <input type="radio" name="priority" value={p} checked={form.priority === p} onChange={handleChange} /> {p}
          </label>
        ))}
      </div>
      {errors.priority && <small className="err">{errors.priority}</small>}

      <label className="check">
        <input type="checkbox" name="done" checked={form.done} onChange={handleChange} /> Done
      </label>

      <button className="btn" disabled={saving} style={{ marginTop: 18 }}>{saving ? "Saving..." : label}</button>
    </form>
  );
}
