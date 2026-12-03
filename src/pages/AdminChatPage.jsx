import React, { useState, useEffect } from 'react';
import {
  Lock,
  MessageSquare,
  Phone,
  Search,
  Trash2,
  RefreshCw,
  HardDrive,
  Users,
  Download,
  LogOut,
  AlertCircle,
} from 'lucide-react';
import SEO from '../components/SEO';

const API_BASE =
  import.meta.env.VITE_CHAT_API_URL ||
  (window.location.hostname === 'localhost' ||
  window.location.hostname === '127.0.0.1' ||
  /^192\.168\.|^10\./.test(window.location.hostname)
    ? `http://${window.location.hostname}:5050`
    : 'https://a2z-chat-api.onrender.com');

const ADMIN_TOKEN_KEY = 'a2z_admin_session_token';

function loadSavedAdminToken() {
  try {
    const raw = sessionStorage.getItem(ADMIN_TOKEN_KEY);
    if (!raw) return '';
    const parsed = JSON.parse(raw);
    if (parsed?.token && typeof parsed.expiresAt === 'number' && Date.now() < parsed.expiresAt) {
      return parsed.token;
    }
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    return '';
  } catch {
    return '';
  }
}

export default function AdminChatPage() {
  const [password, setPassword] = useState('');
  const [token, setToken] = useState(() => loadSavedAdminToken());
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(() => Boolean(loadSavedAdminToken()));
  const [error, setError] = useState('');
  const [sessions, setSessions] = useState([]);
  const [stats, setStats] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState('');

  const fetchChatsWithToken = async (activeToken = token) => {
    if (!activeToken) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/api/admin/chats`, {
        headers: { Authorization: `Bearer ${activeToken}` },
      });
      if (res.status === 401 || res.status === 423 || res.status === 429) {
        const errData = await res.json().catch(() => ({}));
        sessionStorage.removeItem(ADMIN_TOKEN_KEY);
        setToken('');
        setAuthed(false);
        setError(errData.error || 'Session expired. Please log in again.');
        setLoading(false);
        return;
      }
      if (!res.ok) throw new Error('Server error');
      const data = await res.json();
      setSessions(data.sessions || []);
      setStats(data.stats || null);
      setAuthed(true);
      if (data.sessions?.length && !selectedId) {
        setSelectedId(data.sessions[0].id);
      }
    } catch {
      setError('Could not connect to Chat Server. Please wait 20-30 seconds if the server is waking up, then try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch(`${API_BASE}/api/health`).catch(() => {});
    const saved = loadSavedAdminToken();
    if (saved) {
      fetchChatsWithToken(saved);
    }
  }, []);

  const handleLogin = async (pwd = password) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/api/admin/login`, {
        method: 'POST',
        headers: { 'x-admin-password': pwd },
      });
      if (res.status === 401 || res.status === 423 || res.status === 429) {
        const errData = await res.json().catch(() => ({}));
        setError(errData.error || 'Invalid Admin Password.');
        setAuthed(false);
        setLoading(false);
        return;
      }
      if (!res.ok) throw new Error('Server error');
      const data = await res.json();
      if (!data?.token) throw new Error('Invalid token response');
      sessionStorage.setItem(ADMIN_TOKEN_KEY, JSON.stringify({ token: data.token, expiresAt: data.expiresAt }));
      setToken(data.token);
      setPassword('');
      await fetchChatsWithToken(data.token);
    } catch {
      setError('Could not connect to Chat Server. Please wait 20-30 seconds if the server is waking up, then try again.');
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this chat session?')) return;
    try {
      const res = await fetch(`${API_BASE}/api/admin/chats/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setSessions((prev) => prev.filter((s) => s.id !== id));
        if (selectedId === id) setSelectedId(null);
      }
    } catch {}
  };

  const handleExportCsv = () => {
    const rows = [['Session ID', 'Updated At', 'Page', 'Name', 'Phone', 'Messages']];
    for (const s of sessions) {
      const transcript = (s.messages || [])
        .map((m) => `[${m.sender}]: ${m.text.replace(/"/g, '""')}`)
        .join(' | ');
      rows.push([
        s.id,
        s.updatedAt,
        s.page || '/',
        s.lead?.name || '',
        s.lead?.phone || '',
        `"${transcript}"`,
      ]);
    }
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `a2z-chats-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = sessions.filter((s) => {
    const q = search.toLowerCase();
    if (!q) return true;
    return (
      (s.lead?.name || '').toLowerCase().includes(q) ||
      (s.lead?.phone || '').toLowerCase().includes(q) ||
      (s.messages || []).some((m) => m.text.toLowerCase().includes(q))
    );
  });

  const activeSession = filtered.find((s) => s.id === selectedId) || filtered[0] || null;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 bg-slate-50 dark:bg-slate-950">
      <SEO
        title="Admin Chat & Leads Panel | A2Z Aaradhya"
        description="Private Admin Panel for A2Z Aaradhya AI Chat Transcripts."
        canonicalPath="/admin"
        noindex={true}
      />

      {!authed ? (
        <div className="max-w-md mx-auto mt-12 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl space-y-5">
          <div className="w-12 h-12 rounded-2xl bg-[#166B82]/10 text-[#166B82] dark:text-cyan-400 flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">A2Z Chat Admin Panel</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Enter your admin password to view AI Employee conversations and visitor leads.
            </p>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs font-bold text-red-700 dark:text-red-300">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleLogin(password);
            }}
            className="space-y-4"
          >
            <input
              type="password"
              required
              placeholder="Enter Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full py-3 px-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-[#166B82] hover:bg-[#0F5265] text-white font-extrabold text-sm shadow-md transition-all cursor-pointer"
            >
              {loading ? 'Verifying...' : 'Unlock Admin Panel'}
            </button>
          </form>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                AI Employee Chat Logs
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {stats?.retentionDays > 0
                  ? `Auto-cleanup active: chats older than ${stats.retentionDays} days are automatically deleted.`
                  : 'Permanent archive active: chats are never auto-deleted.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => fetchChatsWithToken(token)}
                className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Refresh
              </button>
              <button
                onClick={handleExportCsv}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Export CSV
              </button>
              <button
                onClick={() => {
                  sessionStorage.removeItem(ADMIN_TOKEN_KEY);
                  setToken('');
                  setAuthed(false);
                  setPassword('');
                  setSessions([]);
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" /> Lock
              </button>
            </div>
          </div>

          {/* Stats Row */}
          {stats && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
                <MessageSquare className="w-8 h-8 text-[#166B82]" />
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Total Chat Sessions</p>
                  <p className="text-xl font-black text-slate-900 dark:text-white">{stats.totalSessions}</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
                <Users className="w-8 h-8 text-emerald-600" />
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Leads With Phone</p>
                  <p className="text-xl font-black text-slate-900 dark:text-white">{stats.leadsCaptured}</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
                <HardDrive className="w-8 h-8 text-amber-500" />
                <div>
                  <p className="text-xs text-slate-500 font-semibold">VPS Chat Storage Used</p>
                  <p className="text-xl font-black text-slate-900 dark:text-white">
                    {stats.fileSizeKB} KB / {stats.maxStorageMB} MB
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Split Chat Viewer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Session List */}
            <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[580px]">
              <div className="p-3 border-b border-slate-200 dark:border-slate-800">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search name, phone, message..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full py-2 pl-9 pr-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs font-semibold focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                {filtered.length === 0 ? (
                  <p className="p-6 text-center text-xs text-slate-400">No chat sessions found.</p>
                ) : (
                  filtered.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedId(s.id)}
                      className={`w-full text-left p-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer ${
                        activeSession?.id === s.id ? 'bg-cyan-50/70 dark:bg-slate-800' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                          {s.lead?.name || 'Website Visitor'}
                        </span>
                        <span className="text-[10px] text-slate-400 shrink-0">
                          {new Date(s.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                      {s.lead?.phone && (
                        <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                          {s.lead.phone}
                        </p>
                      )}
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-1">
                        {s.messages?.[s.messages.length - 1]?.text || ''}
                      </p>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Transcript Viewer */}
            <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[580px]">
              {activeSession ? (
                <>
                  <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-base font-black text-slate-900 dark:text-white">
                        {activeSession.lead?.name || 'Website Visitor'}
                      </h2>
                      <p className="text-xs text-slate-500">
                        Page: {activeSession.page || '/'} • {new Date(activeSession.updatedAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {activeSession.lead?.phone && (
                        <a
                          href={`https://wa.me/${activeSession.lead.phone.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5"
                        >
                          <Phone className="w-3.5 h-3.5" /> WhatsApp Lead
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDelete(activeSession.id)}
                        className="p-2 rounded-xl bg-red-50 hover:bg-red-100 dark:bg-red-950/40 text-red-600 cursor-pointer"
                        title="Delete this chat session"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50 dark:bg-slate-950/40">
                    {(activeSession.messages || []).map((m) => (
                      <div
                        key={m.id}
                        className={`flex ${m.sender === 'visitor' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-xs leading-relaxed ${
                            m.sender === 'visitor'
                              ? 'bg-[#166B82] text-white'
                              : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <p className="text-[10px] font-bold opacity-70 mb-1 uppercase">
                            {m.sender === 'visitor' ? 'Visitor' : 'Riya (A2Z AI)'}
                          </p>
                          <p>{m.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center p-10 text-xs text-slate-400">
                  Select a chat session to view its transcript.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
