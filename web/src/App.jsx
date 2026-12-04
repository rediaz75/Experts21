import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import team from "./generated/team.json";
import { getPassword, health, newJobId, setPassword, startJob, waitForJob } from "./api.js";

const TEAM_ID = "orchestrator";
const AGENTS = team.agents;
const byId = Object.fromEntries(AGENTS.map((a) => [a.id, a]));
const orchestrator = byId[TEAM_ID];

const STARTERS = {
  [TEAM_ID]: [
    "We can only focus on one vertical for the first 6 months: home services or med-spas. Which should we pick, what should our first offer be, and what should we charge?",
    "Create our 90-day go-to-market plan to land our first 10 clients in Miami: positioning, channels and budget, bilingual content, events, referral partners, and the sales process.",
    "I have $40,000 to start. Build me a 12-month plan: setup, first hire, insurance and licenses, and runway. Flag what I must verify with a CPA or attorney.",
  ],
  default: [
    "Introduce yourself and tell me how you can help with our Miami agency launch.",
    "What are the top three risks in your area for our launch, and what should we do about each?",
  ],
};

const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
const usePersisted = (key, initial) => {
  const [value, setValue] = useState(() => load(key, initial));
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
};

// Text-only history for the API: drop failed turns and merge any back-to-back messages from the same role.
function historyFor(thread) {
  const out = [];
  for (const m of thread) {
    if (m.error || !m.content?.trim()) continue;
    const last = out.at(-1);
    if (last && last.role === m.role) last.content += `\n\n${m.content}`;
    else out.push({ role: m.role, content: m.content });
  }
  while (out.length && out[0].role !== "user") out.shift();
  return out;
}

const modelClass = (model) => `model model-${String(model).replace(/[^a-z]/g, "") || "other"}`;
const ModelBadge = ({ agent }) => (
  <span className={modelClass(agent.model)} title={agent.modelId}>
    {agent.model}
  </span>
);
const Avatar = ({ agent, size = "" }) => <span className={`avatar ${modelClass(agent.model)} ${size}`}>{agent.name[0]}</span>;

function Markdown({ children }) {
  return (
    <div className="md">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ a: (p) => <a {...p} target="_blank" rel="noreferrer" /> }}>
        {children}
      </ReactMarkdown>
    </div>
  );
}

function Sidebar({ selected, onSelect, pending, open }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const matches = (a) => !q || [a.name, a.id, a.voice, a.workingStyle, a.description, a.group].join(" ").toLowerCase().includes(q);
  const groups = useMemo(() => {
    const g = new Map();
    for (const a of AGENTS) {
      if (a.id === TEAM_ID || !matches(a)) continue;
      if (!g.has(a.group)) g.set(a.group, []);
      g.get(a.group).push(a);
    }
    return [...g.entries()];
  }, [q]);

  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="brand">
        <strong>Experts28</strong>
        <span>{AGENTS.length} agents · Miami web + AI agency</span>
      </div>
      <button className={`team-card ${selected === TEAM_ID ? "active" : ""}`} onClick={() => onSelect(TEAM_ID)}>
        <div className="team-title">
          <span>Ask the whole team</span>
          {pending[TEAM_ID] && <span className="dot" title="Working" />}
        </div>
        <div className="team-sub">
          <Avatar agent={orchestrator} size="sm" /> {orchestrator.name}, the orchestrator, picks the experts, has them
          work together, and gives you one answer. <ModelBadge agent={orchestrator} />
        </div>
      </button>
      <input className="search" placeholder="Search experts, roles, personalities…" value={query} onChange={(e) => setQuery(e.target.value)} />
      <nav className="agent-list">
        {groups.map(([group, list]) => (
          <section key={group}>
            <h3>{group}</h3>
            {list.map((a) => (
              <button key={a.id} className={`agent ${selected === a.id ? "active" : ""}`} onClick={() => onSelect(a.id)} title={a.description}>
                <Avatar agent={a} />
                <span className="agent-text">
                  <span className="agent-line">
                    <strong>{a.name}</strong> <span className="role">{a.id}</span>
                    <ModelBadge agent={a} />
                    {pending[a.id] && <span className="dot" title="Working" />}
                  </span>
                  <span className="voice">{a.voice}</span>
                </span>
              </button>
            ))}
          </section>
        ))}
        {groups.length === 0 && <p className="empty">No agent matches “{query}”.</p>}
      </nav>
    </aside>
  );
}

function AgentHeader({ agent, onNewChat, hasMessages }) {
  const isTeam = agent.id === TEAM_ID;
  return (
    <header className="chat-header">
      <div className="who">
        <Avatar agent={agent} size="lg" />
        <div>
          <h1>
            {isTeam ? "The whole team" : agent.name} <span className="role">{isTeam ? `via ${agent.name}, the orchestrator` : agent.id}</span>
          </h1>
          <p className="meta">
            <ModelBadge agent={agent} /> <code>{agent.modelId}</code> · {agent.group}
          </p>
        </div>
        {hasMessages && (
          <button className="ghost" onClick={onNewChat}>
            New chat
          </button>
        )}
      </div>
      <details className="persona">
        <summary>Personality, job and knowledge</summary>
        <dl>
          <dt>Voice</dt>
          <dd>{agent.voice}</dd>
          <dt>Working style</dt>
          <dd>{agent.workingStyle}</dd>
          <dt>Job</dt>
          <dd>{agent.description}</dd>
          <dt>Knowledge folder</dt>
          <dd>
            {agent.knowledgeFiles.length ? agent.knowledgeFiles.map((f) => <code key={f} className="chip">knowledge/{agent.id}/{f}</code>) : "No documents yet."}
          </dd>
          <dt>Skills</dt>
          <dd>{agent.skills.length ? agent.skills.map((s) => <span key={s} className="chip">{s}</span>) : "None"}</dd>
        </dl>
        {agent.id === "team-architect" && <p className="note">In this web app Ada can advise on changes to the team but can't edit files. Use Claude Code for that.</p>}
      </details>
    </header>
  );
}

function Steps({ steps, live }) {
  if (!steps?.length) return null;
  const rounds = [...new Set(steps.map((s) => s.round))];
  return (
    <div className="steps">
      {rounds.map((r) => (
        <div key={r} className="round">
          <div className="round-title">Round {r}</div>
          {steps
            .filter((s) => s.round === r)
            .map((s, i) => {
              const a = byId[s.agent] || { name: s.agent, model: "", id: s.agent };
              return (
                <details key={`${s.agent}-${i}`} className={`step ${s.status}`}>
                  <summary>
                    <Avatar agent={a} size="sm" /> <strong>{a.name}</strong> <span className="role">{s.agent}</span>
                    <span className="status">{s.status === "running" ? (live ? "working…" : "unfinished") : s.status === "error" ? "failed" : "done"}</span>
                  </summary>
                  <div className="brief">
                    <strong>Brief:</strong> {s.brief}
                  </div>
                  {s.answer && <Markdown>{s.answer}</Markdown>}
                </details>
              );
            })}
        </div>
      ))}
    </div>
  );
}

function Usage({ usage }) {
  if (!usage || !Object.keys(usage).length) return null;
  const parts = Object.entries(usage).map(
    ([model, u]) => `${model}: ${u.calls} call${u.calls === 1 ? "" : "s"}, ${(u.input + u.cacheRead + u.cacheWrite).toLocaleString()} in (${u.cacheRead.toLocaleString()} cached) / ${u.output.toLocaleString()} out`,
  );
  return <div className="usage">Tokens · {parts.join(" · ")}</div>;
}

function Message({ m, agent }) {
  if (m.role === "user") return <div className="msg user">{m.content}</div>;
  const who = m.mode === "team" ? "Team answer" : agent.name;
  return (
    <div className={`msg assistant ${m.error ? "error" : ""}`}>
      <div className="msg-head">
        <Avatar agent={agent} size="sm" /> <strong>{who}</strong>
      </div>
      {m.error ? <p>{m.error}</p> : <Markdown>{m.content}</Markdown>}
      {m.steps?.length > 0 && (
        <details className="expert-notes">
          <summary>Expert notes ({m.steps.length})</summary>
          <Steps steps={m.steps} />
        </details>
      )}
      <Usage usage={m.usage} />
    </div>
  );
}

function Pending({ job, agent }) {
  const [, tick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => tick((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, []);
  const secs = Math.floor((Date.now() - job.startedAt) / 1000);
  const time = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
  const team = agent.id === TEAM_ID;
  const label = !job.steps?.length
    ? team
      ? `${agent.name} is planning which experts to bring in…`
      : `${agent.name} is thinking…`
    : job.steps.some((s) => s.status === "running")
      ? "Experts are working…"
      : `${agent.name} is combining the answers…`;
  return (
    <div className="msg assistant pending">
      <div className="msg-head">
        <span className="spinner" /> <strong>{label}</strong> <span className="elapsed">{time}</span>
      </div>
      {team && <p className="hint">Team answers usually take 2–8 minutes. You can switch to another expert meanwhile; this keeps running.</p>}
      <Steps steps={job.steps} live />
    </div>
  );
}

function PasswordGate({ onDone }) {
  const [value, setValue] = useState(getPassword());
  const [error, setError] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    setPassword(value);
    const info = await health().catch(() => null);
    if (info?.passwordOk) onDone(info);
    else setError("That password isn't right.");
  };
  return (
    <div className="gate">
      <form onSubmit={submit}>
        <h2>Experts28</h2>
        <p>Enter the app password to talk to your experts.</p>
        <input type="password" autoFocus value={value} onChange={(e) => setValue(e.target.value)} placeholder="App password" />
        {error && <p className="err">{error}</p>}
        <button type="submit">Continue</button>
      </form>
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = usePersisted("experts28.selected", TEAM_ID);
  const [threads, setThreads] = usePersisted("experts28.threads", {});
  const [pending, setPending] = usePersisted("experts28.pending", {});
  const [server, setServer] = useState(null);
  const [draft, setDraft] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const polling = useRef(new Set());
  const bottom = useRef(null);

  const agent = byId[selected] || orchestrator;
  const thread = threads[agent.id] || [];
  const job = pending[agent.id];

  useEffect(() => {
    health()
      .then(setServer)
      .catch(() => setServer({ unreachable: true }));
  }, []);

  const append = (id, message) => setThreads((t) => ({ ...t, [id]: [...(t[id] || []), message] }));

  // Poll every job that is still running (including ones from before a page reload).
  useEffect(() => {
    for (const [id, p] of Object.entries(pending)) {
      if (polling.current.has(p.jobId)) continue;
      polling.current.add(p.jobId);
      waitForJob(p.jobId, p.startedAt, (snap) =>
        setPending((all) => (all[id]?.jobId === p.jobId ? { ...all, [id]: { ...all[id], steps: snap.steps || [] } } : all)),
      )
        .then((done) => append(id, { role: "assistant", content: done.answer, steps: done.steps, usage: done.usage, mode: p.mode }))
        .catch((err) => append(id, { role: "assistant", error: err.message, steps: [], mode: p.mode }))
        .finally(() => {
          polling.current.delete(p.jobId);
          setPending(({ [id]: _, ...rest }) => rest);
        });
    }
  }, [pending]);

  // Block body on purpose: scrollIntoView can return a Promise, which React would treat as a cleanup function.
  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: "smooth" });
  }, [thread.length, agent.id, job?.steps?.length]);

  const send = async (text) => {
    const content = text.trim();
    if (!content || job) return;
    const mode = agent.id === TEAM_ID ? "team" : "agent";
    const next = [...thread, { role: "user", content }];
    setThreads((t) => ({ ...t, [agent.id]: next }));
    setDraft("");
    const jobId = newJobId();
    try {
      await startJob({ jobId, mode, agent: agent.id, messages: historyFor(next) });
      setPending((p) => ({ ...p, [agent.id]: { jobId, startedAt: Date.now(), mode, steps: [] } }));
    } catch (err) {
      append(agent.id, { role: "assistant", error: err.message });
    }
  };

  const newChat = () => {
    if (job || !confirm(`Clear your conversation with ${agent.id === TEAM_ID ? "the team" : agent.name}?`)) return;
    setThreads(({ [agent.id]: _, ...rest }) => rest);
  };

  if (server?.passwordRequired && !server.passwordOk) return <PasswordGate onDone={setServer} />;

  const starters = STARTERS[agent.id] || STARTERS.default;
  return (
    <div className="app">
      <button className="menu" onClick={() => setMenuOpen((o) => !o)} aria-label="Show experts">
        ☰ Experts
      </button>
      <Sidebar
        selected={agent.id}
        pending={pending}
        open={menuOpen}
        onSelect={(id) => {
          setSelected(id);
          setMenuOpen(false);
        }}
      />
      <main className="chat">
        {server?.unreachable && (
          <div className="banner warn">
            The server functions aren't reachable. Run the app with <code>netlify dev</code> locally, or deploy it to Netlify (see web/README.md).
          </div>
        )}
        {server && !server.unreachable && !server.apiKeyConfigured && (
          <div className="banner warn">
            <code>ANTHROPIC_API_KEY</code> isn't set on the server. Add it in Netlify under Site configuration → Environment variables, then redeploy.
          </div>
        )}
        {server && !server.unreachable && !server.passwordRequired && (
          <div className="banner info">
            No <code>APP_PASSWORD</code> is set, so anyone with this link can use your API key. Set one in Netlify (see web/README.md).
          </div>
        )}
        <AgentHeader agent={agent} onNewChat={newChat} hasMessages={thread.length > 0} />
        <div className="messages">
          {thread.length === 0 && !job && (
            <div className="welcome">
              <p>{agent.id === TEAM_ID ? "Ask a question that needs several experts. Elena will route it and return one combined answer." : `Ask ${agent.name} anything in their area.`}</p>
              <div className="starters">
                {starters.map((s) => (
                  <button key={s} onClick={() => setDraft(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {thread.map((m, i) => (
            <Message key={i} m={m} agent={agent} />
          ))}
          {job && <Pending job={job} agent={agent} />}
          <div ref={bottom} />
        </div>
        <form
          className="composer"
          onSubmit={(e) => {
            e.preventDefault();
            send(draft);
          }}
        >
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(draft);
              }
            }}
            placeholder={agent.id === TEAM_ID ? "Ask the whole team…" : `Message ${agent.name}…`}
            rows={3}
            disabled={Boolean(job)}
          />
          <button type="submit" disabled={Boolean(job) || !draft.trim()}>
            {job ? "Working…" : "Send"}
          </button>
        </form>
      </main>
    </div>
  );
}
