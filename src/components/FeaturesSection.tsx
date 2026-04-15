'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  MessageCircle,
  Image as ImageIcon,
  BookOpen,
  Users,
  Smile,
  Heart,
  Phone,
  Video,
  Lock,
  LucideIcon,
  Zap,
} from 'lucide-react'

// ─── Bento Sub-Visuals ────────────────────────────────────────────────────────

function ChatVisual() {
  return (
    <div className="absolute inset-y-0 right-4 w-32 hidden md:flex items-center justify-center pointer-events-none">
      <div className="w-full space-y-1.5 opacity-20 group-hover:opacity-40 transition-opacity duration-700">
        <div className="w-full h-3 bg-[#00AEEF]/20 rounded-full" />
        <div className="w-3/4 h-3 bg-slate-800 rounded-full ml-auto" />
      </div>
    </div>
  )
}

function VideoVisual() {
  return (
    <div className="absolute inset-y-0 right-6 w-32 hidden md:flex items-center justify-center pointer-events-none">
        <div className="relative w-24 h-16 bg-slate-900 rounded-xl border border-white/10 shadow-2xl flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#00AEEF]/10 to-transparent" />
            <Video className="w-8 h-8 text-[#00AEEF] group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full" />
        </div>
    </div>
  )
}

function StoriesVisual() {
  return (
    <div className="absolute -bottom-4 right-0 flex items-center justify-center -space-x-3 px-4">
        {[0, 1].map((i) => (
            <div key={i} className={`w-12 h-12 rounded-full p-[2px] bg-gradient-to-tr ${i === 1 ? 'from-[#00AEEF] to-sky-300' : 'from-pink-500 to-orange-500'} shadow-xl transition-all duration-500 group-hover:scale-110 group-hover:-translate-y-2 opacity-30 group-hover:opacity-100 flex-shrink-0`} style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="w-full h-full rounded-full bg-slate-900 border border-slate-950 flex items-center justify-center text-[8px] font-bold text-white/30 italic">
                    {['JP', 'AM'][i]}
                </div>
            </div>
        ))}
    </div>
  )
}

function LockVisual() {
  return (
    <div className="absolute bottom-4 right-4 pointer-events-none opacity-20 group-hover:opacity-50 transition-opacity">
      <div className="relative w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex flex-col items-center justify-center group-hover:scale-110 transition-transform">
        <Lock className="w-6 h-6 text-emerald-400" />
      </div>
    </div>
  )
}

// ─── Main Bento Component ─────────────────────────────────────────────────────

interface Feature {
  id: number
  title: string
  description: string
  icon: LucideIcon
  span: string
  color: string
  visual?: React.ReactNode
}

const features: Feature[] = [
  {
    id: 1,
    title: 'Messaging',
    description: 'Real-time sync and delivery.',
    icon: MessageCircle,
    span: 'md:col-span-2',
    color: 'from-[#00AEEF] to-[#0077B6]',
    visual: <ChatVisual />,
  },
  {
    id: 3,
    title: 'Stories',
    description: 'Moments that vanish.',
    icon: BookOpen,
    span: 'md:col-span-1',
    color: 'from-orange-500 to-pink-500',
    visual: <StoriesVisual />,
  },
  {
    id: 6,
    title: 'Encryption',
    description: 'Total privacy.',
    icon: Lock,
    span: 'md:col-span-1',
    color: 'from-emerald-500 to-teal-500',
    visual: <LockVisual />,
  },
  {
    id: 2,
    title: 'HD Video Calls',
    description: 'Crystal-clear face-to-face from anywhere.',
    icon: Video,
    span: 'md:col-span-2',
    color: 'from-sky-400 to-indigo-500',
    visual: <VideoVisual />,
  },
  {
    id: 7,
    title: 'Express Hub',
    description: 'Stickers, GIFs, and reactions.',
    icon: Smile,
    span: 'md:col-span-2',
    color: 'from-yellow-400 to-lime-500',
  },
  {
    id: 4,
    title: 'Contacts Hub',
    description: 'Sync connections.',
    icon: Users,
    span: 'md:col-span-1',
    color: 'from-amber-400 to-[#00AEEF]',
  },
  {
    id: 5,
    title: 'Rich Media',
    description: 'Share high-quality.',
    icon: ImageIcon,
    span: 'md:col-span-1',
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 8,
    title: 'Likes Hub',
    description: 'Story reactions.',
    icon: Heart,
    span: 'md:col-span-1',
    color: 'from-red-500 to-pink-400',
  },
  {
    id: 9,
    title: 'Voice Calls',
    description: 'Crystal audio.',
    icon: Phone,
    span: 'md:col-span-1',
    color: 'from-cyan-400 to-sky-500',
  },
]

export default function FeaturesSection() {
  const containerRef = useRef(null)
  const inView = useInView(containerRef, { once: true, margin: '-100px' })

  return (
    <section id="features" className="relative bg-slate-950 py-24 md:py-36 overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00AEEF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-block px-4 py-1.5 bg-[#00AEEF]/10 border border-[#00AEEF]/25 rounded-full text-[#00AEEF] text-sm font-medium mb-4"
          >
            The Full Suite
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight"
          >
            Everything you need for{' '}
            <span className="bg-gradient-to-r from-[#00AEEF] via-sky-300 to-[#0077B6] bg-clip-text text-transparent">
              seamless connection.
            </span>
          </motion.h2>
        </div>

        {/* Bento Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[180px]"
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: i * 0.05,
                type: 'spring',
                stiffness: 100,
              }}
              className={`group relative overflow-hidden rounded-[2rem] bg-[#0d121b]/50 border border-white/8 hover:border-[#00AEEF]/40 transition-all duration-300 ${feature.span}`}
            >
              {/* Feature Content */}
              <div className={`relative z-20 p-6 h-full flex ${feature.id === 2 ? 'flex-col md:flex-row' : 'flex-col'} justify-between items-start gap-4`}>
                <div className="flex-1">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg shadow-black/20 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-5 h-5 text-white" />
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#00AEEF] transition-colors leading-tight">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Video Call specific visual placement */}
                {feature.id === 2 && (
                  <div className="relative w-full md:w-32 h-24 md:h-full flex-shrink-0">
                    <VideoVisual />
                  </div>
                )}
              </div>

              {/* General Mini Visuals (Only if not handled above) */}
              {feature.visual && feature.id !== 2 && feature.visual}

              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#00AEEF]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              
              {/* Subtle top-light gradient */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-white/[0.05] to-transparent" />
            </motion.div>
          ))}
        </div>

        {/* Bottom text */}
        <div className="mt-16 text-center">
            <p className="text-slate-500 text-sm italic">
                And dozens of more minor features updated weekly...
            </p>
        </div>
      </div>
    </section>
  )
}
