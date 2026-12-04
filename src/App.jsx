import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const COURSE_TOPICS = [
  {
    id: 'html-css',
    name: 'HTML5 & CSS3',
    desc: 'Bố cục Flexbox, Grid & Responsive',
    color: 'orange',
  },
  {
    id: 'js',
    name: 'JavaScript ES6+',
    desc: 'DOM, Events & Async/Await',
    color: 'amber',
  },
  {
    id: 'react',
    name: 'React Hooks',
    desc: 'Component, Props & State',
    color: 'cyan',
  },
  {
    id: 'vite',
    name: 'Vite & GitHub',
    desc: 'Build nhanh & quản lý mã nguồn',
    color: 'violet',
  },
]

function App() {
  const [count, setCount] = useState(0)
  const [completed, setCompleted] = useState(['html-css', 'js'])

  const toggleTopic = (id) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const progress = Math.round((completed.length / COURSE_TOPICS.length) * 100)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Phạm Minh Lộc</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div className="panel panel-course">
          <div className="panel-header">
            <div className="panel-badge badge-course">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </div>
            <div className="panel-title-group">
              <div className="panel-title-row">
                <h2>Ứng dụng Web</h2>
                <span className="progress-pill">
                  {completed.length}/{COURSE_TOPICS.length} hoàn thành
                </span>
              </div>
              <p>Nhấn vào từng chủ đề để đánh dấu tiến độ học tập</p>
            </div>
          </div>

          <div className="progress-track" aria-hidden="true">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <ul className="topic-list">
            {COURSE_TOPICS.map((topic) => {
              const isDone = completed.includes(topic.id)
              return (
                <li key={topic.id}>
                  <button
                    type="button"
                    className={`topic-item topic-${topic.color} ${isDone ? 'is-done' : ''}`}
                    onClick={() => toggleTopic(topic.id)}
                    aria-pressed={isDone}
                  >
                    <span className="topic-check" aria-hidden="true">
                      {isDone && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </span>
                    <span className="topic-text">
                      <strong>{topic.name}</strong>
                      <small>{topic.desc}</small>
                    </span>
                    <span className="topic-dot" aria-hidden="true"></span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="panel panel-resources">
          <div className="panel-header">
            <div className="panel-badge badge-resources">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              </svg>
            </div>
            <div className="panel-title-group">
              <h2>Tài liệu &amp; Công cụ</h2>
              <p>Nguồn tra cứu nhanh phục vụ thực hành và đồ án</p>
            </div>
          </div>

          <div className="resource-grid">
            <a
              className="resource-card card-blue"
              href="https://developer.mozilla.org/vi/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="resource-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </span>
              <span className="resource-meta">
                <strong>MDN Web Docs</strong>
                <small>Chuẩn HTML, CSS &amp; JS</small>
              </span>
            </a>

            <a
              className="resource-card card-cyan"
              href="https://react.dev/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="resource-icon">
                <img src={reactLogo} alt="" />
              </span>
              <span className="resource-meta">
                <strong>React Docs</strong>
                <small>Component &amp; Hooks</small>
              </span>
            </a>

            <a
              className="resource-card card-violet"
              href="https://vite.dev/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="resource-icon">
                <img src={viteLogo} alt="" />
              </span>
              <span className="resource-meta">
                <strong>Vite Docs</strong>
                <small>Build tool &amp; HMR</small>
              </span>
            </a>

            <a
              className="resource-card card-emerald"
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="resource-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </span>
              <span className="resource-meta">
                <strong>GitHub</strong>
                <small>Lưu trữ &amp; nộp bài</small>
              </span>
            </a>
          </div>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
