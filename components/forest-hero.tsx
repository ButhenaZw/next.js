"use client"

import { useEffect, useState } from "react"

interface Firefly {
  id: number
  x: number
  y: number
  duration: number
  delay: number
}

export default function ForestHero() {
  const [fireflies, setFireflies] = useState<Firefly[]>([])

  useEffect(() => {
   
    const newFireflies = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 60 + 20,
      duration: Math.random() * 4 + 6,
      delay: Math.random() * 2,
    }))
    setFireflies(newFireflies)
  }, [])

  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0A152A] to-[#0D3B35]">
      {/* Fog/Haze Layer */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-blue-900/20 to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-teal-900/20 to-transparent blur-3xl" />
      </div>

      {/* Stars - Static, no parallax */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full opacity-40 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 40}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Moon - Full visual moon with glass effect */}
      <div className="absolute top-20 right-20">
        <div className="relative w-32 h-32">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#DCE1FF] to-[#B8C5FF] rounded-full blur-2xl opacity-40" />
          {/* Moon SVG */}
          <svg
            className="absolute inset-0 w-full h-full filter drop-shadow-lg"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <radialGradient id="moonGradient" cx="35%" cy="35%">
                <stop offset="0%" stopColor="#F5F5DC" stopOpacity="1" />
                <stop offset="100%" stopColor="#D4D4B0" stopOpacity="1" />
              </radialGradient>
            </defs>
            {/* Moon circle */}
            <circle cx="100" cy="100" r="90" fill="url(#moonGradient)" />
            {/* Moon craters */}
            <circle cx="70" cy="70" r="8" fill="#B0B090" opacity="0.6" />
            <circle cx="110" cy="85" r="5" fill="#B0B090" opacity="0.5" />
            <circle cx="130" cy="120" r="6" fill="#B0B090" opacity="0.55" />
            <circle cx="80" cy="130" r="4" fill="#B0B090" opacity="0.4" />
          </svg>
        </div>
      </div>

      {/* Forest Trees - Static silhouettes */}
      <div className="absolute inset-0">
        {/* Far back trees */}
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 1000 800" preserveAspectRatio="none">
          <polygon points="100,800 150,400 200,800" fill="#0A3D35" />
          <polygon points="300,800 350,350 400,800" fill="#0A3D35" />
          <polygon points="550,800 600,380 650,800" fill="#0A3D35" />
          <polygon points="750,800 800,420 850,800" fill="#0A3D35" />
        </svg>

        {/* Mid trees */}
        <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 1000 800" preserveAspectRatio="none">
          <polygon points="50,800 100,300 150,800" fill="#0D4D3F" />
          <polygon points="200,800 270,250 340,800" fill="#0D4D3F" />
          <polygon points="450,800 530,280 610,800" fill="#0D4D3F" />
          <polygon points="700,800 770,320 840,800" fill="#0D4D3F" />
          <polygon points="900,800 950,350 1000,800" fill="#0D4D3F" />
        </svg>

        {/* Front trees */}
        <svg className="absolute inset-0 w-full h-full opacity-60" viewBox="0 0 1000 800" preserveAspectRatio="none">
          <polygon points="0,800 80,200 160,800" fill="#0F5C4B" />
          <polygon points="150,800 240,180 330,800" fill="#0F5C4B" />
          <polygon points="380,800 480,150 580,800" fill="#0F5C4B" />
          <polygon points="620,800 710,190 800,800" fill="#0F5C4B" />
          <polygon points="850,800 920,220 990,800" fill="#0F5C4B" />
        </svg>
      </div>

      {/* Fireflies */}
      <div className="absolute inset-0">
        {fireflies.map((firefly) => (
          <div
            key={firefly.id}
            className="absolute w-1.5 h-1.5 bg-[#F9F5B2] rounded-full animate-drift"
            style={{
              left: `${firefly.x}%`,
              top: `${firefly.y}%`,
              animation: `drift ${firefly.duration}s ease-in-out ${firefly.delay}s infinite`,
              filter: "drop-shadow(0 0 8px #F9F5B2)",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 mt-20">
        <h1 className="text-5xl md:text-6xl font-bold text-[#DCE1FF] mb-4 text-balance leading-tight">Slow down</h1>
        <p className="text-2xl md:text-3xl text-[#5FAE9E] mb-8">the night is here</p>
        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
          A peaceful forest for sound, thought, and stillness
        </p>
      </div>

      {/* Sleeping indicator (bottom right) */}
      <div className="absolute bottom-1/4 right-10 opacity-50">
        <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  )
}
