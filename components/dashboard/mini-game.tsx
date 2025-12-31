"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Zap } from "lucide-react"

export function MiniGame() {
  const [isActive, setIsActive] = useState(false)
  const [clicks, setClicks] = useState(0)
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([])

  const handleClick = (e: React.MouseEvent) => {
    setClicks((prev) => prev + 1)

    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newParticle = {
      id: Date.now(),
      x,
      y,
    }

    setParticles((prev) => [...prev, newParticle])

    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== newParticle.id))
    }, 600)
  }

  useEffect(() => {
    if (clicks > 0) {
      setIsActive(true)
      const timer = setTimeout(() => setIsActive(false), 500)
      return () => clearTimeout(timer)
    }
  }, [clicks])

  return (
    <div className="relative">
      <button
        onClick={handleClick}
        className={`relative w-10 h-10 rounded-lg border transition-all duration-300 flex items-center justify-center overflow-hidden group ${
          isActive
            ? "border-accent/50 bg-accent/10 shadow-lg shadow-accent/20"
            : "border-border/40 bg-card/50 hover:border-accent/30"
        }`}
        title="Click to earn points!"
      >
        <Zap className={`w-5 h-5 transition-all ${isActive ? "text-accent scale-110" : "text-muted-foreground"}`} />

        {/* Particles */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute pointer-events-none"
            style={{
              left: particle.x,
              top: particle.y,
              animation: `sparkle 0.6s ease-out forwards`,
            }}
          >
            <div className="w-2 h-2 bg-accent rounded-full" />
          </div>
        ))}

        {/* Score tooltip */}
        {clicks > 0 && (
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs font-bold text-accent whitespace-nowrap animate-pulse">
            +{clicks}
          </div>
        )}
      </button>

      <style jsx>{`
        @keyframes sparkle {
          0% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(var(--tx, 0px), var(--ty, -20px)) scale(0);
          }
        }
      `}</style>
    </div>
  )
}
