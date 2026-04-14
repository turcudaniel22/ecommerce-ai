import { useParams, useNavigate } from 'react-router-dom'
import { type PolicyTab, POLICY_TAB_LABELS, POLICY_TAB_CONTENT } from '../siteSections'

type PoliciesPageProps = {
  onSupport: () => void
}

function PoliciesPage({ onSupport }: PoliciesPageProps) {
  const { tab } = useParams<{ tab: string }>()
  const navigate = useNavigate()
  
  const activeTab: PolicyTab = (tab as PolicyTab) || 'shipping'
  const content = POLICY_TAB_CONTENT[activeTab] || POLICY_TAB_CONTENT['shipping']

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
        {(Object.keys(POLICY_TAB_LABELS) as PolicyTab[]).map((t) => (
          <button
            key={t}
            className={`editorial-tab ${t === activeTab ? 'is-active' : ''}`}
            type="button"
            role="tab"
            aria-selected={t === activeTab}
            onClick={() => handleTabChange(t)}
          >
            {POLICY_TAB_LABELS[t]}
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
          <p className="eyebrow">Client Care</p>
          <p className="mini">
            Have a specific inquiry regarding our artisanal policies or your order? 
            Our concierge is available for personalized assistance.
          </p>
        </div>
        <button className="ghost" type="button" onClick={onSupport}>
          Contact Concierge
        </button>
      </section>
    </section>
  )
}

export default PoliciesPage
