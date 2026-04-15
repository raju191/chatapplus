'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  MessageCircle,
  Image,
  BookOpen,
  Users,
  Smile,
  Heart,
  Phone,
  Video,
  Lock,
  LucideIcon,
} from 'lucide-react'

interface Feature {
  icon: LucideIcon
  title: string
  description: string
  iconGradient: string
  glowColor: string
}

const features: Feature[] = [
  {
    icon: MessageCircle,
    title: 'One-to-One Chat',
    description:
      'Private real-time messaging with read receipts, typing indicators, and rich media support.',
    iconGradient: 'from-[#00AEEF] to-[#0077B6]',
    glowColor: '#00AEEF',
  },
  {
    icon: Image,
    title: 'Share Photos & Videos',
    description:
      'Send full-quality photos and videos. View them inline with a beautiful media viewer.',
    iconGradient: 'from-pink-500 to-rose-500',
    glowColor: '#ec4899',
  },
  {
    icon: BookOpen,
    title: 'Stories',
    description:
      'Post photos, videos, and text stories that disappear in 24 hours - just like that.',
    iconGradient: 'from-amber-500 to-orange-500',
    glowColor: '#f59e0b',
  },
  {
    icon: Users,
    title: 'Contacts Hub',
    description:
      "Discover who's on ChatApplus and manage all your connections in one beautiful place.",
    iconGradient: 'from-sky-400 to-[#00AEEF]',
    glowColor: '#38bdf8',
  },
  {
    icon: Smile,
    title: 'Express Hub',
    description:
      'A rich library of stickers, GIFs, and emoji reactions to express exactly how you feel.',
    iconGradient: 'from-yellow-400 to-lime-500',
    glowColor: '#a3e635',
  },
  {
    icon: Heart,
    title: 'Likes Hub',
    description:
      'React to messages and stories with likes and emoji. See who loved your content.',
    iconGradient: 'from-red-500 to-pink-500',
    glowColor: '#ef4444',
  },
  {
    icon: Phone,
    title: 'Voice Calls',
    description:
      'Crystal-clear voice calls with noise cancellation. Connected, wherever you are.',
    iconGradient: 'from-emerald-500 to-teal-500',
    glowColor: '#10b981',
  },
  {
    icon: Video,
    title: 'Video Calls',
    description:
      'HD video calling with virtual backgrounds and group video. Face-to-face from anywhere.',
    iconGradient: 'from-[#0077B6] to-[#00AEEF]',
    glowColor: '#00AEEF',
  },
  {
    icon: Lock,
    title: 'End-to-End Encryption',
    description:
      'Encryption on every message and call. Zero access - not even us.',
    iconGradient: 'from-slate-500 to-slate-600',
    glowColor: '#94a3b8',
  },
]

interface FeatureCardProps {
  feature: Feature
  index: number
}

export function FeatureCard({ feature, index }: FeatureCardProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="group relative flex flex-col gap-5 p-6 rounded-2xl bg-[#0d1117] border border-white/7 hover:border-white/15 transition-all duration-300 hover:-translate-y-1.5"
      id={`feature-card-${index}`}
      style={{
        boxShadow: '0 1px 0 0 rgba(255,255,255,0.04) inset',
      }}
    >
      {/* Icon */}
      <div className="relative w-fit">
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.iconGradient} flex items-center justify-center shadow-lg`}
          style={{ boxShadow: `0 8px 24px ${feature.glowColor}25` }}
        >
          <feature.icon className="w-6 h-6 text-white" strokeWidth={1.75} />
        </div>
      </div>

      {/* Text */}
      <div>
        <h3 className="text-base font-semibold text-white mb-2 group-hover:text-[#00AEEF] transition-colors duration-300">
          {feature.title}
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed">
          {feature.description}
        </p>
      </div>

      {/* Subtle hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${feature.glowColor}08, transparent 70%)`,
        }}
      />
    </motion.article>
  )
}

export default function FeaturesSection() {
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, margin: '-60px' })

  return (
    <section id="features" className="relative bg-slate-950 py-24 md:py-36">
      {/* Top border accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-[#00AEEF]/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-[#00AEEF]/10 border border-[#00AEEF]/25 rounded-full text-[#00AEEF] text-sm font-medium mb-4">
            Everything You Need
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Packed with{' '}
            <span className="bg-gradient-to-r from-[#00AEEF] to-[#0077B6] bg-clip-text text-transparent">
              Powerful Features
            </span>
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto leading-relaxed">
            From encrypted chats to HD video calls - everything you need to stay
            connected and express yourself freely.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
