import { GradientBackground } from "@/components/gradient-background"
import { TypingIntro } from "@/components/typing-intro"
import { Instrument_Serif } from "next/font/google"

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
})

export default function Page() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <GradientBackground />
      <div className="absolute inset-0 -z-10 bg-black/20" />

      <div className="flex-1 flex items-center justify-center w-full">
        <TypingIntro />
      </div>

      <footer className={`${instrumentSerif.className} w-full py-8 text-center text-white/60 text-sm`}>
        <p>© {new Date().getFullYear()} chutte.dev</p>
      </footer>
    </main>
  )
}
