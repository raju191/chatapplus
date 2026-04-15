'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Shield, Zap, Users, Globe } from 'lucide-react'

const pillars = [
  {
    icon: Zap,
    title: 'Real-Time Communication',
    description:
      'Messages, photos, and videos delivered in milliseconds. Stay in the moment with zero-lag chat.',
    color: 'from-yellow-500 to-orange-500',
    glow: 'shadow-yellow-500/20',
  },
  {
    icon: Shield,
    title: 'Privacy First',
    description:
      'End-to-end encryption on every message and call. Your data belongs to you - always.',
    color: 'from-emerald-500 to-teal-500',
    glow: 'shadow-emerald-500/20',
  },
  {
    icon: Users,
    title: 'Built for Everyone',
    description:
      'Individuals, families, and teams thrive on ChatApplus. Simple enough for anyone, powerful enough for all.',
    color: 'from-[#00AEEF] to-[#0077B6]',
    glow: 'shadow-[#00AEEF]/20',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description:
      'Connect with friends and family across 180+ countries with crystal-clear quality regardless of distance.',
    color: 'from-sky-400 to-[#00AEEF]',
    glow: 'shadow-sky-400/20',
  },
]

function PillarCard({
  pillar,
  index,
}: {
  pillar: (typeof pillars)[0]
  index: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group relative flex flex-col gap-4 p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all duration-300 hover:-translate-y-1 shadow-xl ${pillar.glow}`}
    >
      <div
        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${pillar.color} flex items-center justify-center shadow-lg`}
      >
        <pillar.icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed">
        {pillar.description}
      </p>
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${pillar.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none`}
      />
    </motion.div>
  )
}

export default function AboutSection() {
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' })

  return (
    <section id="about" className="relative bg-slate-950 py-24 md:py-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-[#00AEEF] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-[#00AEEF]/10 border border-[#00AEEF]/30 rounded-full text-[#00AEEF] text-sm font-medium mb-4">
            About ChatApplus
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Communication,{' '}
            <span className="bg-gradient-to-r from-[#00AEEF] to-[#0077B6] bg-clip-text text-transparent">
              Reimagined
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            ChatApplus was born from a simple idea: everyone deserves a fast,
            private, and beautiful way to stay connected. We built a platform
            that respects your privacy and keeps your conversations flowing -
            no compromises.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, i) => (
            <PillarCard key={pillar.title} pillar={pillar} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 rounded-3xl bg-gradient-to-br from-[#00AEEF]/15 to-[#0077B6]/15 border border-[#00AEEF]/20 p-8 md:p-12 text-center"
        >
          <p className="text-xl md:text-2xl font-semibold text-white leading-relaxed">
            &ldquo;We believe every conversation matters. That&apos;s why we built
            ChatApplus to be{' '}
            <span className="bg-gradient-to-r from-[#00AEEF] to-[#0077B6] bg-clip-text text-transparent">
              fast, private, and beautifully simple.
            </span>
            &rdquo;
          </p>
          <p className="mt-4 text-slate-400 text-sm">
            - The ChatApplus Team
          </p>
        </motion.div>
      </div>
    </section>
  )
}
