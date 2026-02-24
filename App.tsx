import {
  motion,
  useScroll,
  useSpring,
  useTransform
} from "framer-motion"
import { useEffect, useState, useRef } from "react"

/* =========================
   ROOT APP
========================= */

export default function App() {
  const [loading, setLoading] = useState(true)

  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30
  })

  const bgY = useTransform(scrollYProgress, [0, 1], [0, -200])
  const gridY = useTransform(scrollYProgress, [0, 1], [0, -100])

  useEffect(() => {
    const timeout = setTimeout(() => {
      setLoading(false)
    }, 2000)
    return () => clearTimeout(timeout)
  }, [])

  return (
    <>
      {loading && <IntroLoader />}

      <motion.div
        ref={containerRef}
        className="relative text-white font-light overflow-x-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 1 }}
      >
        <CursorAura />
        <ParallaxBackground bgY={bgY} gridY={gridY} />
        <ProgressBar scaleX={scaleX} />
        <Navbar />

        <HeroSection />
        <FeaturesSection />
        <AIDemoSection />
        <FinalCTA />
      </motion.div>
    </>
  )
}
/* =========================
   CURSOR AURA
========================= */

function CursorAura() {
  useEffect(() => {
    const aura = document.createElement("div")
    aura.className = "cursor-aura"
    document.body.appendChild(aura)

    const move = (e: MouseEvent) => {
      aura.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
    }

    window.addEventListener("mousemove", move)

    return () => {
      window.removeEventListener("mousemove", move)
      document.body.removeChild(aura)
    }
  }, [])

  return null
}

/* =========================
   BACKGROUND SYSTEM
========================= */

function BackgroundSystem() {
  return <div className="background-system" />
}

function GridLines() {
  return <div className="lines" />
}

/* =========================
   SCROLL PROGRESS BAR
========================= */

function ProgressBar({ scaleX }: any) {
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-white origin-left z-50"
    />
  )
}

/* =========================
   NAVBAR (GLASS FLOATING)
========================= */

function Navbar() {
  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-40">
      <div className="glass px-8 py-3 rounded-full text-sm tracking-wide">
        Aura Automations
      </div>
    </div>
  )
}

/* =========================
   HERO SECTION
========================= */

function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="max-w-5xl"
      >
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-tight">
          <TextReveal text="Your business. Running itself." />
        </h1>

        <p className="mt-8 text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
          Autonomous systems that detect inefficiencies,
          deploy automation, and optimize operations without intervention.
        </p>

        <div className="mt-14 flex flex-col items-center gap-3">
          <MagneticButton />
          <span className="text-xs text-white/40 tracking-widest uppercase">
            Qualification required
          </span>
        </div>
      </motion.div>

    </section>
  )
}

/* =========================
   TEXT REVEAL
========================= */

function TextReveal({ text }: { text: string }) {
  const words = text.split(" ")

  return (
    <div className="flex flex-wrap justify-center">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: i * 0.05,
            duration: 0.6,
            ease: "easeOut",
          }}
          className="mr-3"
        >
          {word}
        </motion.span>
      ))}
    </div>
  )
}

/* =========================
   MAGNETIC BUTTON
========================= */

function MagneticButton() {
  return (
    <button
      className="cta px-10 py-4 rounded-full text-black font-medium text-sm tracking-wide"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2
        e.currentTarget.style.transform =
          `translate(${x * 0.08}px, ${y * 0.08}px)`
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translate(0px, 0px)"
      }}
    >
      Enter the System
    </button>
  )
}

/* =========================
   FEATURES
========================= */

function FeaturesSection() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

        {[
          {
            title: "Autonomous Analysis",
            text: "Continuous workflow monitoring to detect inefficiencies before escalation."
          },
          {
            title: "Adaptive Automation",
            text: "Systems that deploy automation dynamically without manual configuration."
          },
          {
            title: "Self Optimization",
            text: "Ongoing refinement to ensure peak operational performance."
          }
        ].map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="card p-8"
          >
            <h3 className="text-xl font-medium mb-4">{feature.title}</h3>
            <p className="text-white/60">{feature.text}</p>
          </motion.div>
        ))}

      </div>
    </section>
  )
}

/* =========================
   AI DEMO
========================= */

function AIDemoSection() {
  const messages = [
    "Analyzing workflows...",
    "Identifying inefficiencies...",
    "Deploying automation...",
    "System optimized."
  ]

  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index >= messages.length - 1) return
    const timeout = setTimeout(() => {
      setIndex(index + 1)
    }, 2000)
    return () => clearTimeout(timeout)
  }, [index])

  return (
    <section className="py-32 text-center">
      <h2 className="text-4xl md:text-5xl font-semibold mb-16">
        See It Work
      </h2>

      <div className="card max-w-2xl mx-auto p-10 text-left">
        <motion.div
          key={messages[index]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-lg text-white/80"
        >
          {messages[index]}
        </motion.div>

        <div className="mt-6 h-1 bg-white/10 rounded">
          <div
            className="h-1 bg-white transition-all duration-700"
            style={{
              width: `${((index + 1) / messages.length) * 100}%`
            }}
          />
        </div>
      </div>
    </section>
  )
}

/* =========================
   IntroLoader
========================= */

function IntroLoader() {
  return (
    <motion.div
      className="fixed inset-0 bg-black flex items-center justify-center z-50"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 1.5, duration: 0.8 }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-sm tracking-widest text-white/60"
      >
        Initializing System...
      </motion.div>
    </motion.div>
  )
}

/* =========================
   ParallaxBackground
========================= */

function ParallaxBackground({ bgY, gridY }: any) {
  return (
    <>
      <motion.div
        style={{ y: bgY }}
        className="background-system"
      />

      <motion.div
        style={{ y: gridY }}
        className="lines"
      />
    </>
  )
}

/* =========================
   FINAL CTA
========================= */

function FinalCTA() {
  return (
    <section className="py-40 text-center px-6">
      <h2 className="text-4xl md:text-6xl font-semibold mb-10">
        Ready to enter?
      </h2>

      <MagneticButton />

      <p className="mt-6 text-white/40 text-sm">
        Limited system onboarding available.
      </p>
    </section>
  )
}