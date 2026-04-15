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
  gradient: string
  iconBg: string
}

const features: Feature[] = [
  {
    icon: MessageCircle,
    title: 'One-to-One Chat',
    description:
      'Private, real-time messaging with read receipts, typing indicators, and rich media support.',
    gradient: 'from-[#00AEEF]/10 to-[#0077B6]/10',
    iconBg: 'from-[#00AEEF] to-[#0077B6]',
  },
  {
    icon: Image,
    title: 'Share Photos & Videos',
    description:
      'Send high-quality photos and videos effortlessly. View them inline with our beautiful media viewer.',
    gradient: 'from-pink-600/10 to-rose-600/10',
    iconBg: 'from-pink-500 to-rose-500',
  },
  {
    icon: BookOpen,
    title: 'Stories',
    description:
      'Share your moments with the world. Post photos, videos, and text stories that disappear in 24 hours.',
    gradient: 'from-amber-600/10 to-orange-600/10',
    iconBg: 'from-amber-500 to-orange-500',
  },
  {
    icon: Users,
    title: 'Contacts Hub',
    description:
      "Manage your connections in one place. Discover who's on ChatApplus and stay organized effortlessly.",
    gradient: 'from-sky-500/10 to-[#00AEEF]/10',
    iconBg: 'from-sky-400 to-[#00AEEF]',
  },
  {
    icon: Smile,
    title: 'Express Hub',
    description:
      'A rich library of stickers, GIFs, and emoji reactions so you can express exactly how you feel.',
    gradient: 'from-yellow-600/10 to-lime-600/10',
    iconBg: 'from-yellow-500 to-lime-500',
  },
  {
    icon: Heart,
    title: 'Likes Hub',
    description:
      'React to messages and stories with likes and emoji. See who loved your content at a glance.',
    gradient: 'from-red-600/10 to-pink-600/10',
    iconBg: 'from-red-500 to-pink-500',
  },
  {
    icon: Phone,
    title: 'Voice Calls',
    description:
      'Crystal-clear voice calls with noise cancellation. Stay connected wherever you are in the world.',
    gradient: 'from-emerald-600/10 to-teal-600/10',
    iconBg: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Video,
    title: 'Video Calls',
    description:
      'HD video calling with virtual backgrounds and group video support. Face-to-face from anywhere.',
    gradient: 'from-[#0077B6]/10 to-[#00AEEF]/10',
    iconBg: 'from-[#0077B6] to-[#00AEEF]',
  },
  {
    icon: Lock,
    title: 'End-to-End Encryption',
    description:
      'Military-grade encryption on every message and call. Zero access - not even us.',
    gradient: 'from-slate-600/20 to-slate-700/20',
    iconBg: 'from-slate-500 to-slate-600',
  },
]

interface FeatureCardProps {
  feature: Feature
  index: number
}

export function FeatureCard({ feature, index }: FeatureCardProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      className={`group relative flex flex-col gap-4 p-6 rounded-2xl bg-gradient-to-br ${feature.gradient} border border-slate-800 hover:border-slate-600 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-default`}
      id={`feature-card-${index}`}
    >
      <div
        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.iconBg} flex items-center justify-center shadow-lg flex-shrink-0`}
      >
        <feature.icon className="w-6 h-6 text-white" />
      </div>

      <div>
        <h3 className="text-base font-semibold text-white mb-2 group-hover:text-[#00AEEF] transition-colors">
          {feature.title}
        </h3>
        <p className="text-sm text-slate-400 leading-relaxed">
          {feature.description}
        </p>
      </div>

      <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/5 to-transparent" />
      </div>
    </motion.article>
  )
}

export default function FeaturesSection() {
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, margin: '-60px' })

  return (
    <section id="features" className="relative bg-slate-950 py-24 md:py-32">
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
            Everything You Need
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Packed with{' '}
            <span className="bg-gradient-to-r from-[#00AEEF] to-[#0077B6] bg-clip-text text-transparent">
              Powerful Features
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            From encrypted chats to HD video calls - everything you need to
            stay connected, express yourself, and share life&apos;s moments.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
