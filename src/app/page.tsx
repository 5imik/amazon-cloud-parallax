'use client'

import { useEffect, useState } from 'react'

export default function Home() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="relative bg-white overflow-x-hidden">
      {/* Navigation Sidebar */}
      <nav className="fixed left-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-8">
        <button className="w-8 h-8 flex items-center justify-center">
          <svg className="w-6 h-6 text-gray-400 hover:text-gray-700 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        </button>
        <div className="w-0.5 h-16 bg-gray-300 mx-auto" />
        <button className="w-8 h-8 flex items-center justify-center">
          <svg className="w-6 h-6 text-gray-400 hover:text-gray-700 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </nav>

      {/* Hero Section with Mountain */}
      <section className="relative h-[120vh] overflow-hidden">
        {/* Mountain Background - moves slower */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        >
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2400&q=80"
            alt="Snowy mountain peak"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Cloud Layer 1 - Closest (fastest) */}
        <div
          className="absolute inset-0 w-full h-full opacity-90"
          style={{ transform: `translateY(${scrollY * 0.8}px)` }}
        >
          <div className="absolute top-[10%] left-[5%] w-[600px] h-[300px]">
            <div className="w-full h-full bg-gradient-to-br from-white/60 to-white/30 blur-3xl rounded-full" />
          </div>
          <div className="absolute top-[20%] right-[10%] w-[500px] h-[250px]">
            <div className="w-full h-full bg-gradient-to-bl from-white/50 to-white/20 blur-3xl rounded-full" />
          </div>
        </div>

        {/* Cloud Layer 2 - Middle */}
        <div
          className="absolute inset-0 w-full h-full opacity-80"
          style={{ transform: `translateY(${scrollY * 0.6}px)` }}
        >
          <div className="absolute top-[30%] left-[15%] w-[700px] h-[350px]">
            <div className="w-full h-full bg-gradient-to-tr from-white/40 to-white/10 blur-3xl rounded-full" />
          </div>
          <div className="absolute top-[25%] right-[5%] w-[550px] h-[280px]">
            <div className="w-full h-full bg-gradient-to-tl from-white/45 to-white/15 blur-3xl rounded-full" />
          </div>
        </div>

        {/* Cloud Layer 3 - Farthest (slowest) */}
        <div
          className="absolute inset-0 w-full h-full opacity-70"
          style={{ transform: `translateY(${scrollY * 0.4}px)` }}
        >
          <div className="absolute top-[40%] left-[25%] w-[800px] h-[400px]">
            <div className="w-full h-full bg-gradient-to-br from-white/30 to-transparent blur-3xl rounded-full" />
          </div>
          <div className="absolute top-[35%] right-[20%] w-[650px] h-[320px]">
            <div className="w-full h-full bg-gradient-to-bl from-white/35 to-transparent blur-3xl rounded-full" />
          </div>
        </div>

        {/* Bottom gradient overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-white via-white/70 to-transparent" />
      </section>

      {/* Content Section 1 */}
      <section className="relative min-h-screen flex items-center justify-center px-8 py-32 bg-gradient-to-b from-white via-gray-50 to-white">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif leading-tight">
            <span className="font-bold tracking-tight text-gray-900">A SNOWY MOUNTAINTOP</span>
            <span className="font-light text-gray-700"> may seem like a strange place to study the Amazon Basin.</span>
          </h2>
        </div>
      </section>

      {/* Content Section 2 with moving clouds */}
      <section className="relative min-h-screen flex items-center justify-center px-8 py-32">
        {/* Background clouds for this section */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute top-[10%] left-[10%] w-[500px] h-[250px] opacity-20"
            style={{ transform: `translateX(${scrollY * 0.05}px)` }}
          >
            <div className="w-full h-full bg-gradient-to-r from-gray-200/50 to-transparent blur-2xl rounded-full" />
          </div>
          <div
            className="absolute top-[60%] right-[5%] w-[600px] h-[300px] opacity-15"
            style={{ transform: `translateX(${-scrollY * 0.03}px)` }}
          >
            <div className="w-full h-full bg-gradient-to-l from-gray-200/50 to-transparent blur-2xl rounded-full" />
          </div>
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
          <p className="text-3xl md:text-4xl lg:text-5xl font-serif leading-relaxed text-gray-800">
            Yet it is on peaks like Peru's Nevado Ausangate where much of the Amazonian water cycle begins. This intricate cycle sustains the Amazon from the Andes across South America to the Atlantic.
          </p>
        </div>
      </section>

      {/* Content Section 3 */}
      <section className="relative min-h-screen flex items-center justify-center px-8 py-32 bg-gradient-to-b from-white via-gray-50 to-white">
        {/* Subtle cloud movement */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div
            className="absolute top-[20%] left-[5%] w-[700px] h-[350px]"
            style={{ transform: `translateY(${scrollY * 0.02}px) translateX(${scrollY * 0.01}px)` }}
          >
            <div className="w-full h-full bg-gradient-to-br from-gray-300 to-transparent blur-3xl rounded-full" />
          </div>
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-gray-900 leading-tight">
            And what impacts the Amazon impacts the world.
          </h3>
        </div>
      </section>

      {/* Additional sections with parallax clouds */}
      <section className="relative min-h-screen flex items-center justify-center px-8 py-32">
        {/* More cloud layers */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute top-[5%] right-[15%] w-[450px] h-[225px] opacity-25"
            style={{ transform: `translateY(${scrollY * 0.04}px)` }}
          >
            <div className="w-full h-full bg-gradient-to-l from-white to-gray-100 blur-3xl rounded-full" />
          </div>
          <div
            className="absolute bottom-[10%] left-[20%] w-[550px] h-[275px] opacity-20"
            style={{ transform: `translateY(${-scrollY * 0.03}px)` }}
          >
            <div className="w-full h-full bg-gradient-to-r from-gray-100 to-white blur-3xl rounded-full" />
          </div>
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <p className="text-2xl md:text-3xl font-serif text-gray-700 leading-relaxed">
            From glacial peaks to tropical rainforests, the Amazon Basin contains some of Earth's most diverse ecosystems.
          </p>
          <p className="text-2xl md:text-3xl font-serif text-gray-700 leading-relaxed">
            Understanding this connection is crucial for protecting our planet's future.
          </p>
        </div>
      </section>

      {/* Final section */}
      <section className="relative min-h-[60vh] flex items-center justify-center px-8 py-24 bg-gradient-to-t from-gray-50 to-white">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xl md:text-2xl text-gray-600 font-light">
            Scroll to explore the journey
          </p>
        </div>
      </section>
    </main>
  )
}
