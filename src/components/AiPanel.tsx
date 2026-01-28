import { useMemo, useState } from 'react'
import { products } from '../features/products/productsApi'

type ChatMessage = {
  role: 'user' | 'assistant'
  content: string
}

const suggestions = [
  'Find me a beard oil for coarse beard hair',
  'Recommend a matte styling clay for fine hair',
  'Bundle wash + hydrate for curls',
  'Suggest a cooling post-shave routine'
]

function AiPanel() {
  const featuredNames = useMemo(() => products.map((p) => p.name).slice(0, 3), [])
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        'Hi! I am your AI merch guide. Ask for size, fit, or bundle ideas and I will assemble a 3D cart for you.'
    }
  ])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)

  function buildAnswer(userText: string): string {
    const lower = userText.toLowerCase()
    if (lower.includes('beard') || lower.includes('oil')) {
      return `${featuredNames[1]} is best for coarse beards; I can pair it with ${featuredNames[2]} to clear buildup before oiling.`
    }
    if (lower.includes('curl') || lower.includes('hydrate')) {
      return `${featuredNames[0]} hydrates curls with soft hold. I’ll stage a cleanse + condition + cream stack in 3D.`
    }
    if (lower.includes('clay') || lower.includes('matte') || lower.includes('style')) {
      return `${featuredNames[2]} cleans first, then ${featuredNames[3]} adds matte texture without weight. Want medium or firm hold?`
    }
    if (lower.includes('shave') || lower.includes('cool')) {
      return `For post-shave, I’ll queue ${featuredNames[1]} plus a cooling tonic. I can adjust for sensitive skin.`
    }
    return 'Got it. I’ll build a grooming set, check texture/length, and queue a 3D preview. Connect your AI endpoint to replace this local assistant.'
  }

  function handleSend(prompt?: string) {
    const userText = prompt ?? input.trim()
    if (!userText) return

    const userMessage: ChatMessage = { role: 'user', content: userText }
    setMessages((prev) => [...prev.slice(-3), userMessage])
    setInput('')
    setThinking(true)

    setTimeout(() => {
      const aiReply: ChatMessage = {
        role: 'assistant',
        content: buildAnswer(userText)
      }
      setMessages((prev) => [...prev.slice(-5), aiReply])
      setThinking(false)
    }, 500)
  }

  return (
    <section className="ai-panel">
      <div className="ai-header">
        <div>
          <p className="eyebrow">AI copilot</p>
          <h2>Ask, refine, and stage in 3D</h2>
          <p className="lede">
            Let the AI curate bundles, check sizing, and push products into the 3D showroom.
          </p>
        </div>
        <div className="ai-pills">
          {suggestions.map((text) => (
            <button key={text} className="pill" onClick={() => handleSend(text)}>
              {text}
            </button>
          ))}
        </div>
      </div>

      <div className="ai-console">
        <div className="ai-messages">
          {messages.map((msg, idx) => (
            <div key={`${msg.role}-${idx}`} className={`ai-message ${msg.role}`}>
              <span className="bubble">{msg.content}</span>
            </div>
          ))}
          {thinking && (
            <div className="ai-message assistant">
              <span className="bubble typing">
                <span />
                <span />
                <span />
              </span>
            </div>
          )}
        </div>
        <div className="ai-input">
          <input
            type="text"
            placeholder="Ask the AI to build or refine your cart..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button className="solid" onClick={() => handleSend()}>
            Ask AI
          </button>
        </div>
      </div>
    </section>
  )
}

export default AiPanel
