import { useState, type MouseEvent } from 'react'

type TiltState = {
  x: number
  y: number
  active: boolean
}

export function useTilt() {
  const [tilt, setTilt] = useState<TiltState>({ x: 0, y: 0, active: false })

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    const bounds = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - bounds.left) / bounds.width - 0.5) * 18
    const y = ((e.clientY - bounds.top) / bounds.height - 0.5) * -18
    setTilt({ x, y, active: true })
  }

  function resetTilt() {
    setTilt((prev) => ({ ...prev, x: 0, y: 0, active: false }))
  }

  return { tilt, handleMove, resetTilt }
}
