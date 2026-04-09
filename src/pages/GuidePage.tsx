import { useParams, useNavigate } from 'react-router-dom'
import type { GuideTopic } from '../siteSections'

type GuideTopicContent = {
  // ... rest of type ...
}

type GuidePageProps = {
  onShop: () => void
  onSupport: () => void
}

const GUIDE_CONTENT: Record<GuideTopic, GuideTopicContent> = {
  // ... rest of content ...
}

const TOPIC_LABELS: Record<GuideTopic, string> = {
  // ... rest of labels ...
}

function GuidePage({ onShop, onSupport }: GuidePageProps) {
  const { topic } = useParams<{ topic: string }>()
  const navigate = useNavigate()
  
  const activeTopic: GuideTopic = (topic as GuideTopic) || 'guide'
  const content = GUIDE_CONTENT[activeTopic]

  const handleTopicChange = (newTopic: GuideTopic) => {
    navigate(`/guide/${newTopic}`)
  }

  return (
    <section className="editorial-view">
      <header className="editorial-hero">
        <p className="eyebrow">{content.eyebrow}</p>
        <h1>{content.title}</h1>
        <p className="lede">{content.lede}</p>
      </header>

      <div className="editorial-tabs" role="tablist" aria-label="Guide topics">
        {(Object.keys(TOPIC_LABELS) as GuideTopic[]).map((t) => (
          <button
            key={t}
            className={`editorial-tab ${t === activeTopic ? 'is-active' : ''}`}
            type="button"
            role="tab"
            aria-selected={t === activeTopic}
            onClick={() => handleTopicChange(t)}
          >
            {TOPIC_LABELS[t]}
          </button>
        ))}
      </div>

      <section className="editorial-split">
        <article className="panel editorial-card">
          <p className="eyebrow">What this page should do</p>
          <ul className="editorial-list">
            {content.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="panel editorial-card">
          <p className="eyebrow">Next step</p>
          <h3>{content.cta}</h3>
          <div className="cart-actions">
            <button className="solid" type="button" onClick={onShop}>
              Shop collection
            </button>
            <button className="ghost" type="button" onClick={onSupport}>
              Ask concierge
            </button>
          </div>
        </article>
      </section>

      <section className="editorial-grid">
        {content.cards.map((item) => (
          <article className="editorial-card panel" key={item.title}>
            <h3>{item.title}</h3>
            <p className="mini">{item.copy}</p>
          </article>
        ))}
      </section>
    </section>
  )
}

export default GuidePage
