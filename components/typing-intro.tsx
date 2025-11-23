"use client"

import { useEffect, useState } from "react"
import { Instrument_Serif } from "next/font/google"
import Image from "next/image"

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
})

const lines = [
  "hi there.",
  "I'm Supun, but you probably know me as chutte.",
  "There is nothing to see much yet.",
  "still building this thing, so... yeah.",
  "but for now? we're just keeping it chill.",
  "thanks for sticking around.",
]

export function TypingIntro() {
  const [showLogo, setShowLogo] = useState(true)
  const [showIntro, setShowIntro] = useState(false)
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [showFinalLogo, setShowFinalLogo] = useState(false)
  const [fadeOut, setFadeOut] = useState(false)

  // Show logo first, then transition to intro
  useEffect(() => {
    const logoTimer = setTimeout(() => {
      setShowLogo(false)
      setTimeout(() => {
        setShowIntro(true)
      }, 500) // Small delay for smooth transition
    }, 10000) // Show logo for 10 seconds

    return () => clearTimeout(logoTimer)
  }, [])

  // Handle line progression
  useEffect(() => {
    if (!showIntro) return

    const lineDelay = setTimeout(() => {
      if (currentLineIndex < lines.length - 1) {
        // Fade out current line
        setFadeOut(true)
        setTimeout(() => {
          setCurrentLineIndex((prev) => prev + 1)
          setFadeOut(false)
        }, 400) // Fade out duration
      } else {
        // After last line, wait a bit then show logo again
        setTimeout(() => {
          setShowIntro(false)
          setTimeout(() => {
            setShowFinalLogo(true)
          }, 500)
        }, 2500) // Wait 2.5s on last line
      }
    }, 2500)

    return () => clearTimeout(lineDelay)
  }, [currentLineIndex, showIntro])

  return (
    <div
      className={`${instrumentSerif.className} text-white text-center max-w-3xl mx-auto px-6 min-h-48 flex items-center justify-center`}
      aria-live="polite"
    >
      {showLogo && (
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-normal tracking-tight">
            chutte.dev
          </h1>
        </div>
      )}

      {showIntro && (
        <div className={`transition-opacity duration-700 ease-in-out ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
          <p className="text-3xl md:text-4xl font-normal tracking-tight leading-relaxed">
            {lines[currentLineIndex]}
          </p>
        </div>
      )}

      {showFinalLogo && (
        <div className="animate-fade-in duration-1000">
          <Image
            src="/logo.png"
            alt="Chutte.dev Logo"
            width={300}
            height={300}
            className="w-full max-w-md opacity-90"
            priority
          />
        </div>
      )}
    </div>
  )
}
