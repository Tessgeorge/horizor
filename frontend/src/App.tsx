
import { useEffect, useState } from 'react'
import './App.css'

type ConnectionStatus = 'checking' | 'connected' | 'disconnected'

function App() {
  const [connection, setConnection] =
    useState<ConnectionStatus>('checking')

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/hello')
      .then((response) => {
        if (!response.ok) throw new Error('Backend unavailable')
        return response.json()
      })
      .then(() => setConnection('connected'))
      .catch(() => setConnection('disconnected'))
  }, [])

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">HORIZOR<span>.</span></div>
        <p className="sidebar-label">WORKSPACE</p>

        <nav className="navigation">
          <a className="nav-link active" href="#hub">◫ <span>Hub</span></a>
          <a className="nav-link" href="#import">＋ <span>Import</span></a>
          <a className="nav-link" href="#workspaces">▦ <span>Workspaces</span></a>
          <a className="nav-link" href="#intelligence">⌘ <span>Code Intelligence</span></a>
          <a className="nav-link" href="#impact">⌁ <span>Impact Analysis</span></a>
        </nav>

        <div className="sidebar-bottom">
          <div className="local-indicator">
            <span className="local-dot" />
            LOCAL-FIRST
          </div>
          <p>Your code stays under your control.</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / Hub</p>
            <h2>Overview</h2>
          </div>

          <div className="connection">
            <span className={`connection-dot ${connection}`} />
            {connection === 'checking'
              ? 'Checking connection'
              : connection === 'connected'
                ? 'Backend connected'
                : 'Backend disconnected'}
          </div>
        </header>

        <section className="hero" id="hub">
          <p className="eyebrow">AGENTIC CODEBASE INTELLIGENCE TWIN</p>
          <h1>Understand your codebase.<br />
            <span>Before you change it.</span>
          </h1>
          <p className="hero-description">
            Build a living representation of your software repository.
            Explore its structure, discover dependencies and understand
            potential change impacts.
          </p>
        </section>

        <section className="section-heading">
          <div>
            <h2>Workspace overview</h2>
            <p>Your repository intelligence at a glance.</p>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon">▦</span>
            <p>Repositories</p>
            <h3>0</h3>
            <small>Imported repositories</small>
          </div>

          <div className="stat-card">
            <span className="stat-icon">⌘</span>
            <p>Code entities</p>
            <h3>—</h3>
            <small>Awaiting repository analysis</small>
          </div>

          <div className="stat-card">
            <span className="stat-icon">⌁</span>
            <p>Relationships</p>
            <h3>—</h3>
            <small>Awaiting dependency analysis</small>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel import-panel" id="import">
            <div className="panel-icon">＋</div>
            <p className="eyebrow">GET STARTED</p>
            <h2>Bring your codebase into HORIZOR</h2>
            <p>
              Start with a local project folder or Git repository.
              HORIZOR will analyse its structure and build its codebase
              representation.
            </p>
            <span className="feature-status">Repository import — Coming next</span>
          </div>

          <div className="panel system-panel">
            <p className="eyebrow">SYSTEM STATUS</p>
            <h2>Core services</h2>

            <div className="service-row">
              <div>
                <strong>API Server</strong>
                <small>FastAPI backend</small>
              </div>
              <span className={`service-status ${connection}`}>
                {connection === 'connected' ? 'Online' :
                  connection === 'checking' ? 'Checking' : 'Offline'}
              </span>
            </div>

            <div className="service-row">
              <div>
                <strong>Repository Parser</strong>
                <small>Code analysis engine</small>
              </div>
              <span className="service-status pending">Not built</span>
            </div>

            <div className="service-row">
              <div>
                <strong>Knowledge Graph</strong>
                <small>Neo4j integration</small>
              </div>
              <span className="service-status pending">Not integrated</span>
            </div>
          </div>
        </section>

        <section className="panel lower-panel" id="workspaces">
          <div>
            <p className="eyebrow">YOUR PROJECTS</p>
            <h2>Workspaces</h2>
            <p>No repositories have been imported yet.</p>
          </div>
          <span className="empty-indicator">0 workspaces</span>
        </section>

        <section className="future-sections" id="intelligence">
          <div>
            <h2>Code Intelligence</h2>
            <p>Repository structure, functions, classes and dependencies will appear here after analysis.</p>
          </div>
          <div id="impact">
            <h2>Impact Analysis</h2>
            <p>Potentially affected code will be explored once dependency analysis is implemented.</p>
          </div>
        </section>

        <footer>
          HORIZOR <span>·</span> Local-first codebase intelligence
        </footer>
      </main>
    </div>
  )
}

export default App
