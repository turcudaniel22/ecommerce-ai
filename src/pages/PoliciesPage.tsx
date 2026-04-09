import { useParams, useNavigate } from 'react-router-dom'
import type { PolicyTab } from '../siteSections'

type PolicyContent = {
  // ... rest of type ...
}

type PoliciesPageProps = {
  onSupport: () => void
}

const POLICY_LABELS: Record<PolicyTab, string> = {
  // ... rest of labels ...
}

const POLICY_CONTENT: Record<PolicyTab, PolicyContent> = {
  // ... rest of content ...
}

function PoliciesPage({ onSupport }: PoliciesPageProps) {
  const { tab } = useParams<{ tab: string }>()
  const navigate = useNavigate()
  
  const activeTab: PolicyTab = (tab as PolicyTab) || 'terms'
  const content = POLICY_CONTENT[activeTab]

  const handleTabChange = (newTab: PolicyTab) => {
    navigate(`/policies/${newTab}`)
  }

  return (
    <section className="editorial-view">
      <header className="editorial-hero">
        <p className="eyebrow">{content.eyebrow}</p>
        <h1>{content.title}</h1>
        <p className="lede">{content.lede}</p>
      </header>

      <div className="editorial-tabs" role="tablist" aria-label="Policy tabs">
        {(Object.keys(POLICY_LABELS) as PolicyTab[]).map((t) => (
          <button
            key={t}
            className={`editorial-tab ${t === activeTab ? 'is-active' : ''}`}
            type="button"
            role="tab"
            aria-selected={t === activeTab}
            onClick={() => handleTabChange(t)}
          >
            {POLICY_LABELS[t]}
          </button>
        ))}
      </div>

      <section className="editorial-grid">
        {content.sections.map((section) => (
          <article className="editorial-card panel" key={section.title}>
            <h3>{section.title}</h3>
            <p className="mini">{section.copy}</p>
          </article>
        ))}
      </section>

      <section className="editorial-cta panel">
        <div>
          <p className="eyebrow">Need a custom policy pass?</p>
          <p className="mini">
            These pages are a solid storefront baseline, but final legal wording should be reviewed for your market and
            business model.
          </p>
        </div>
        <button className="ghost" type="button" onClick={onSupport}>
          Contact support
        </button>
      </section>
    </section>
  )
}

export default PoliciesPage
