import { useState, useEffect, useCallback } from "react";
import { Lock, RefreshCw, Mail, Clock, LogOut, Inbox, AlertCircle } from "lucide-react";

/* ============================================================================
   ADMIN — private view of contact-form submissions.
   Visit /admin on the deployed site. Enter your ADMIN_KEY to unlock.
   The key is kept only in this browser tab's memory + localStorage for
   convenience (so you don't retype it every visit) — never sent anywhere
   except as a query param to your own API.
   ============================================================================ */

const STORAGE_KEY = "portfolio_admin_key";

function timeAgo(iso) {
  const d = new Date(iso);
  const diffMs = Date.now() - d.getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

export default function Admin() {
  const [key, setKey] = useState(() => localStorage.getItem(STORAGE_KEY) || "");
  const [inputKey, setInputKey] = useState("");
  const [messages, setMessages] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | loading | error | unauthorized
  const [errorMsg, setErrorMsg] = useState("");

  const API = import.meta.env.VITE_API_URL || "";

  const fetchMessages = useCallback(async (theKey) => {
    if (!theKey) return;
    setStatus("loading");
    try {
      const res = await fetch(`${API}/api/messages?key=${encodeURIComponent(theKey)}`);
      if (res.status === 401) {
        setStatus("unauthorized");
        localStorage.removeItem(STORAGE_KEY);
        setKey("");
        return;
      }
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const data = await res.json();
      setMessages(data);
      setStatus("idle");
    } catch (e) {
      setErrorMsg(e.message || "Something went wrong.");
      setStatus("error");
    }
  }, [API]);

  useEffect(() => {
    if (key) fetchMessages(key);
  }, [key, fetchMessages]);

  const unlock = (e) => {
    e.preventDefault();
    if (!inputKey.trim()) return;
    localStorage.setItem(STORAGE_KEY, inputKey.trim());
    setKey(inputKey.trim());
    setInputKey("");
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setKey("");
    setMessages(null);
    setStatus("idle");
  };

  return (
    <div className="admin-root">
      <style>{ADMIN_CSS}</style>

      {!key ? (
        <div className="admin-gate">
          <div className="admin-gate-card">
            <div className="admin-gate-icon"><Lock size={22} /></div>
            <h1>Admin access</h1>
            <p>Enter your admin key to view submitted messages.</p>
            <form onSubmit={unlock}>
              <input
                type="password"
                placeholder="Admin key"
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                autoFocus
              />
              <button type="submit">Unlock</button>
            </form>
            {status === "unauthorized" && (
              <p className="admin-gate-error"><AlertCircle size={14} /> That key was rejected. Try again.</p>
            )}
          </div>
        </div>
      ) : (
        <div className="admin-panel">
          <div className="admin-header">
            <div>
              <h1><Inbox size={20} /> Messages</h1>
              <p className="admin-sub">
                {messages ? `${messages.length} message${messages.length === 1 ? "" : "s"}` : "Loading…"}
              </p>
            </div>
            <div className="admin-actions">
              <button className="admin-btn" onClick={() => fetchMessages(key)} disabled={status === "loading"}>
                <RefreshCw size={15} className={status === "loading" ? "spin" : ""} /> Refresh
              </button>
              <button className="admin-btn ghost" onClick={logout}>
                <LogOut size={15} /> Lock
              </button>
            </div>
          </div>

          {status === "error" && (
            <div className="admin-error-banner"><AlertCircle size={16} /> {errorMsg} — check your backend is awake and try Refresh.</div>
          )}

          {status === "loading" && !messages && (
            <div className="admin-empty">Loading messages…</div>
          )}

          {messages && messages.length === 0 && (
            <div className="admin-empty">
              <Inbox size={32} />
              <p>No messages yet. They'll show up here as soon as someone uses your contact form.</p>
            </div>
          )}

          {messages && messages.length > 0 && (
            <div className="admin-list">
              {messages.map((m) => (
                <div key={m._id} className="admin-card">
                  <div className="admin-card-top">
                    <span className="admin-name">{m.name}</span>
                    <span className="admin-time"><Clock size={12} /> {timeAgo(m.createdAt)}</span>
                  </div>
                  <a className="admin-email" href={`mailto:${m.email}`}><Mail size={13} /> {m.email}</a>
                  <p className="admin-message">{m.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const ADMIN_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Inter:wght@400;450;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

.admin-root{
  --bg:#0b0e14; --surface:#12161f; --surface-2:#171c27;
  --line:#232a37; --text:#e6edf3; --muted:#8b96a8;
  --primary:#7c8cff; --cyan:#39d6e6; --danger:#f5716a;
  --grad:linear-gradient(120deg,#7c8cff 0%,#39d6e6 100%);
  font-family:'Inter',system-ui,sans-serif; color:var(--text); background:var(--bg);
  min-height:100vh;
}
.admin-root *{box-sizing:border-box}
.admin-root button{font-family:inherit;cursor:pointer}
.admin-root a{color:inherit}

.admin-gate{min-height:100vh;display:grid;place-items:center;padding:24px}
.admin-gate-card{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:36px 32px;max-width:360px;width:100%;text-align:center}
.admin-gate-icon{width:48px;height:48px;border-radius:12px;background:var(--surface-2);display:grid;place-items:center;margin:0 auto 18px;color:var(--cyan)}
.admin-gate-card h1{font-family:'Space Grotesk';font-size:1.4rem;margin-bottom:8px}
.admin-gate-card p{color:var(--muted);font-size:.9rem;margin-bottom:22px}
.admin-gate-card form{display:flex;flex-direction:column;gap:12px}
.admin-gate-card input{background:var(--surface-2);border:1px solid var(--line);border-radius:11px;padding:12px 14px;color:var(--text);font-family:inherit;font-size:.94rem}
.admin-gate-card input:focus{outline:none;border-color:var(--primary)}
.admin-gate-card button[type=submit]{background:var(--grad);color:#08101c;border:none;border-radius:11px;padding:12px;font-weight:600;font-size:.94rem}
.admin-gate-error{display:flex;align-items:center;gap:6px;justify-content:center;color:var(--danger);font-size:.82rem;margin-top:14px}

.admin-panel{max-width:760px;margin:0 auto;padding:40px 24px 80px}
.admin-header{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:28px;flex-wrap:wrap}
.admin-header h1{font-family:'Space Grotesk';font-size:1.5rem;display:flex;align-items:center;gap:9px}
.admin-header h1 svg{color:var(--cyan)}
.admin-sub{color:var(--muted);font-size:.85rem;margin-top:4px;font-family:'JetBrains Mono'}
.admin-actions{display:flex;gap:10px}
.admin-btn{display:flex;align-items:center;gap:7px;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:9px 14px;color:var(--text);font-size:.85rem;transition:.2s}
.admin-btn:hover{border-color:var(--primary)}
.admin-btn.ghost{color:var(--muted)}
.admin-btn:disabled{opacity:.5;cursor:default}
.spin{animation:spin 0.9s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}

.admin-error-banner{display:flex;align-items:center;gap:8px;background:rgba(245,113,106,.1);border:1px solid var(--danger);color:var(--danger);border-radius:12px;padding:12px 16px;font-size:.85rem;margin-bottom:20px}

.admin-empty{text-align:center;color:var(--muted);padding:60px 20px;display:flex;flex-direction:column;align-items:center;gap:12px;font-size:.9rem}
.admin-empty svg{color:var(--line)}

.admin-list{display:flex;flex-direction:column;gap:14px}
.admin-card{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:20px;transition:.2s}
.admin-card:hover{border-color:var(--primary)}
.admin-card-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:10px}
.admin-name{font-family:'Space Grotesk';font-weight:600;font-size:1.02rem}
.admin-time{display:flex;align-items:center;gap:5px;color:var(--muted);font-size:.76rem;font-family:'JetBrains Mono';flex-shrink:0}
.admin-email{display:inline-flex;align-items:center;gap:6px;color:var(--cyan);font-size:.85rem;margin-bottom:12px}
.admin-email:hover{text-decoration:underline}
.admin-message{color:var(--text);font-size:.94rem;line-height:1.6;white-space:pre-wrap}

@media(max-width:480px){
  .admin-header{flex-direction:column}
}
`;
