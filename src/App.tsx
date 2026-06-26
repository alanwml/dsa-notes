import { useMemo, useState } from 'react'
import { highlightCode } from './highlight'
import { topics } from './content'
import type { Topic } from './types'

const topicSections = ['Explanation', 'Complexity', 'When to use', 'Common mistakes', 'Code'] as const

function App() {
  const [activeTopicId, setActiveTopicId] = useState<Topic['id']>('arrays')
  const [showDeepDives, setShowDeepDives] = useState(true)
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({})
  const [activeCodeIndexByTopic, setActiveCodeIndexByTopic] = useState<Record<string, number>>({})

  const activeTopic = useMemo(
    () => topics.find((topic) => topic.id === activeTopicId) ?? topics[0],
    [activeTopicId],
  )

  const masteryProgress = Math.round(((topics.findIndex((topic) => topic.id === activeTopicId) + 1) / topics.length) * 100)

  const toggleSection = (topicId: string, section: string) => {
    const key = `${topicId}:${section}`
    setExpandedSections((current) => ({
      ...current,
      [key]: !current[key],
    }))
  }

  const setCodeIndex = (topicId: string, index: number) => {
    setActiveCodeIndexByTopic((current) => ({
      ...current,
      [topicId]: index,
    }))
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">DSA</div>
          <div>
            <p className="eyebrow">Interactive curriculum</p>
            <h1>Leetcodess</h1>
          </div>
        </div>

        <button className="toggle-all" type="button" onClick={() => setShowDeepDives((current) => !current)}>
          {showDeepDives ? 'Hide deep explanations' : 'Show deep explanations'}
        </button>

        <nav className="nav-list" aria-label="DSA topics">
          {topics.map((topic, index) => {
            const active = topic.id === activeTopicId
            return (
              <button
                key={topic.id}
                type="button"
                className={`nav-item ${active ? 'active' : ''}`}
                onClick={() => setActiveTopicId(topic.id)}
              >
                <span className="nav-index">0{index + 1}</span>
                <span className="nav-text">
                  <strong>{topic.title}</strong>
                  <span>{topic.subtitle}</span>
                </span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-card">
          <p className="eyebrow">Mastery path</p>
          <p className="sidebar-copy">
            Use the lesson cards first, then move to the cheatsheet when you want to connect patterns to interview
            signals.
          </p>
        </div>
      </aside>

      <main className="content">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Beginner to advanced</p>
            <h2>Learn patterns, not memorized answers.</h2>
            <p className="hero-text">
              Every topic is organized around the exact things interviewers test: recognition, reasoning, complexity,
              and the code skeleton you can reuse under pressure.
            </p>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <span>Current focus</span>
              <strong>{activeTopic.title}</strong>
            </div>
            <div className="stat-card">
              <span>Progress</span>
              <strong>{masteryProgress}%</strong>
            </div>
            <div className="stat-card">
              <span>Mode</span>
              <strong>{showDeepDives ? 'Deep dive' : 'Quick scan'}</strong>
            </div>
          </div>
        </section>

        <section className="topic-card">
          <div className="topic-header">
            <div>
              <p className="eyebrow">Selected topic</p>
              <h3>{activeTopic.title}</h3>
              <p className="topic-subtitle">{activeTopic.subtitle}</p>
            </div>
            <div className="topic-pills">
              <span>{activeTopic.complexity.time.split('.')[0]}</span>
              <span>{activeTopic.complexity.space.split('.')[0]}</span>
            </div>
          </div>

          <p className="topic-summary">{activeTopic.summary}</p>

          <div className="section-grid">
            {topicSections.map((section) => {
              const key = `${activeTopic.id}:${section}`
              const expanded = showDeepDives || expandedSections[key]
              const body =
                section === 'Explanation'
                  ? activeTopic.sections
                  : section === 'Complexity'
                    ? [
                        { title: 'Time', body: activeTopic.complexity.time },
                        { title: 'Space', body: activeTopic.complexity.space },
                      ]
                    : section === 'When to use'
                      ? activeTopic.whenToUse.map((entry, index) => ({ title: `Pattern ${index + 1}`, body: entry }))
                      : section === 'Common mistakes'
                        ? activeTopic.mistakes.map((entry, index) => ({ title: `Mistake ${index + 1}`, body: entry }))
                        : activeTopic.codeSamples.map((sample, index) => ({
                            title: `${sample.label} ${index + 1}`,
                            body: sample.description,
                          }))

              return (
                <article key={section} className="expandable-card">
                  <button type="button" className="expandable-head" onClick={() => toggleSection(activeTopic.id, section)}>
                    <span>{section}</span>
                    <span className={`chevron ${expanded ? 'open' : ''}`}>⌄</span>
                  </button>

                  <div className={`expandable-body ${expanded ? 'open' : ''}`}>
                    {section !== 'Code' &&
                      body.map((item) => (
                        <div key={item.title} className="detail-block">
                          <h4>{item.title}</h4>
                          <p>{item.body}</p>
                        </div>
                      ))}

                    {section === 'Code' && (
                      <CodeGallery
                        topic={activeTopic}
                        activeIndex={activeCodeIndexByTopic[activeTopic.id] ?? 0}
                        onSelectIndex={(index) => setCodeIndex(activeTopic.id, index)}
                      />
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="mastery-card" id="mastery">
          <div className="topic-header">
            <div>
              <p className="eyebrow">Mastery section</p>
              <h3>LeetCode / Hackerrank cheatsheet</h3>
            </div>
          </div>

          <div className="mastery-grid">
            <div className="mastery-panel">
              <h4>Pattern recognition guide</h4>
              <ul>
                <li>Subarray, window, contiguous, longest, shortest -&gt; sliding window.</li>
                <li>Sorted, range, first/last, lower bound -&gt; binary search.</li>
                <li>Pairs, nesting, undo, next greater -&gt; stack.</li>
                <li>Tree or hierarchy -&gt; DFS or BFS.</li>
                <li>Connected / components / groups -&gt; DFS, BFS, or Union Find.</li>
                <li>Repeat states / optimal choice / counts -&gt; dynamic programming.</li>
                <li>Try all choices with pruning -&gt; backtracking.</li>
                <li>Choose the best local option -&gt; greedy.</li>
              </ul>
            </div>

            <div className="mastery-panel">
              <h4>Decision tree</h4>
              <div className="decision-tree">
                <p>If the problem says <strong>sorted</strong> or can be made monotonic, start with binary search.</p>
                <p>If it says <strong>subarray</strong> or <strong>window</strong>, think sliding window.</p>
                <p>If it says <strong>all combinations</strong> or <strong>all paths</strong>, think backtracking.</p>
                <p>If it says <strong>minimum cost / maximum ways</strong> with repeated states, think DP.</p>
                <p>If the problem wants <strong>local optimal choices</strong>, test whether greedy is provably safe.</p>
              </div>
            </div>

            <div className="mastery-panel">
              <h4>Time complexity cheatsheet</h4>
              <ul>
                <li>O(1): direct access, constant work.</li>
                <li>O(log n): binary search or divide-and-conquer depth.</li>
                <li>O(n): one pass with two pointers, stack, or queue.</li>
                <li>O(n log n): sort then scan.</li>
                <li>O(n^2): nested loops over pairs or intervals.</li>
                <li>O(2^n): subsets, brute-force backtracking.</li>
              </ul>
            </div>
          </div>

          <CodeGallery
            topic={topics.find((topic) => topic.id === 'mastery') ?? topics[0]}
            activeIndex={activeCodeIndexByTopic.mastery ?? 0}
            onSelectIndex={(index) => setCodeIndex('mastery', index)}
          />
        </section>
      </main>
    </div>
  )
}

function CodeGallery({
  topic,
  activeIndex,
  onSelectIndex,
}: {
  topic: Topic
  activeIndex: number
  onSelectIndex: (index: number) => void
}) {
  const sample = topic.codeSamples[activeIndex] ?? topic.codeSamples[0]

  return (
    <div className="code-gallery">
      <div className="code-tabs">
        {topic.codeSamples.map((entry, index) => (
          <button
            key={`${entry.label}-${entry.language}-${index}`}
            type="button"
            className={`code-tab ${index === activeIndex ? 'active' : ''}`}
            onClick={() => onSelectIndex(index)}
          >
            <span>{entry.label}</span>
            <small>{entry.language.toUpperCase()}</small>
          </button>
        ))}
      </div>

      <div className="code-meta">
        <strong>{sample.description}</strong>
        <span>{sample.language === 'java' ? 'Java' : 'Python'} implementation</span>
      </div>

      <pre className={`code-block language-${sample.language}`}>
        <code
          dangerouslySetInnerHTML={{
            __html: highlightCode(sample.code, sample.language),
          }}
        />
      </pre>
    </div>
  )
}

export default App
