'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Zap, Shield, Image, Check, Lock } from 'lucide-react'

// ─── Feature row visuals ──────────────────────────────────────────────────────

function MessagingVisual() {
  const messages = [
    { from: 'me', text: 'Hey! Did you get the file? 📄' },
    { from: 'them', text: 'Yes! Looks perfect 🎉' },
    { from: 'me', text: "Great! Let's hop on a call 📹" },
  ]
  return (
    <div className="relative p-6 rounded-3xl bg-[#0d1117] border border-white/8 overflow-hidden">
      <div className="absolute top-0 right-0 w-48 h-48 bg-[#00AEEF]/8 rounded-full blur-3xl pointer-events-none" />
      <div className="relative space-y-3">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-sm leading-snug ${msg.from === 'me'
                ? 'bg-[#00AEEF] text-white rounded-tr-sm'
                : 'bg-[#1d2b3a] text-slate-200 rounded-tl-sm'
                }`}
            >
              {msg.text}
              {msg.from === 'me' && (
                <div className="flex justify-end mt-0.5">
                  <span className="text-white/50 text-[9px]">✓✓ Seen</span>
                </div>
              )}
            </div>
          </div>
        ))}
        <div className="flex justify-center pt-2">
          <span className="text-[11px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Delivered instantly
          </span>
        </div>
      </div>
    </div>
  )
}

function EncryptionVisual() {
  return (
    <div className="relative p-6 rounded-3xl bg-[#0d1117] border border-white/8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/10 to-transparent pointer-events-none" />
      <div className="relative text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mx-auto mb-5 shadow-2xl shadow-emerald-500/25">
          <Lock className="w-8 h-8 text-white" />
        </div>
        <div className="font-mono text-xs text-emerald-400 bg-emerald-500/5 border border-emerald-500/15 rounded-xl p-3 mb-4 text-left">
          <div className="text-emerald-600 text-[10px] mb-1">AES-256 · End-to-End</div>
          <div className="text-[10px] opacity-50 break-all">a4f2e8b1...7f5a2e1b</div>
        </div>
        <div className="flex flex-wrap gap-2 justify-center">
          {['Messages', 'Calls', 'Files', 'Media'].map((item) => (
            <span
              key={item}
              className="text-xs px-2.5 py-1 bg-emerald-500/8 border border-emerald-500/15 text-emerald-400 rounded-full"
            >
              🔒 {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Alternating feature row ──────────────────────────────────────────────────

interface FeatureRowProps {
  badge: string
  badgeColor: string
  icon: React.ElementType
  iconColor: string
  title: string
  description: string
  bullets: string[]
  visual: React.ReactNode
  reverse: boolean
  index: number
}

function FeatureRow({
  badge,
  badgeColor,
  icon: Icon,
  iconColor,
  title,
  description,
  bullets,
  visual,
  reverse,
  index,
}: FeatureRowProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${reverse ? 'lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1' : ''
        }`}
    >
      {/* Visual */}
      <div>{visual}</div>

      {/* Text */}
      <div className="space-y-6">
        <span
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${badgeColor}`}
        >
          <Icon className={`w-3.5 h-3.5 ${iconColor}`} />
          {badge}
        </span>

        <h3 className="text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight">
          {title}
        </h3>

        <p className="text-slate-400 leading-relaxed">{description}</p>

        <ul className="space-y-3">
          {bullets.map((b) => (
            <li key={b} className="flex items-center gap-3 text-slate-300 text-sm">
              <span className="w-5 h-5 rounded-full bg-[#00AEEF]/15 border border-[#00AEEF]/30 flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3 text-[#00AEEF]" />
              </span>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

// ─── About Section ─────────────────────────────────────────────────────────────

const featureRows = [
  {
    badge: 'Lightning Fast',
    badgeColor: 'bg-[#00AEEF]/10 text-[#00AEEF] border border-[#00AEEF]/20',
    icon: Zap,
    iconColor: 'text-[#00AEEF]',
    title: 'Real-time messaging that never lags',
    description:
      'Experience instant message delivery with zero delays. Whether you\'re sending text, photos, or videos - ChatApplus ensures your messages arrive in milliseconds, every time.',
    bullets: [
      'Instant delivery with real-time sync',
      'Read receipts & typing indicators',
      'Group chats up to 256 people',
    ],
    visual: <MessagingVisual />,
    reverse: false,
  },
  {
    badge: 'Privacy First',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
    icon: Shield,
    iconColor: 'text-emerald-400',
    title: 'Encryption on everything',
    description:
      'Every message, call, and file is protected with end-to-end encryption. Not even we can read your conversations - only you and the recipient have the keys.',
    bullets: [
      'End-to-end encrypted messages & calls',
      'No ads, no data selling, ever',
      'Open-source encryption protocol',
    ],
    visual: <EncryptionVisual />,
    reverse: true,
  },
  {
    badge: 'Rich Media',
    badgeColor: 'bg-pink-500/10 text-pink-400 border border-pink-500/20',
    icon: Image,
    iconColor: 'text-pink-400',
    title: 'Share everything, express anything',
    description:
      'Send photos, videos, voice notes, GIFs, and documents in full quality. Use the Express Hub for reactions, stickers, and emoji to bring your conversations to life.',
    bullets: [
      'Full-quality photo & video sharing',
      'Voice messages with waveform display',
      'Rich sticker & GIF library',
    ],
    visual: (
      <div className="relative p-6 rounded-3xl bg-[#0d1117] border border-white/8 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-pink-500/8 rounded-full blur-3xl pointer-events-none" />
        <div className="relative grid grid-cols-2 gap-3">
          {[
            { emoji: '📸', label: 'Photos', color: 'from-pink-500 to-rose-500' },
            { emoji: '🎬', label: 'Videos', color: 'from-violet-500 to-purple-500' },
            { emoji: '🎤', label: 'Voice', color: 'from-[#00AEEF] to-[#0077B6]' },
            { emoji: '📎', label: 'Files', color: 'from-amber-500 to-orange-500' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/3 border border-white/6 hover:border-white/12 transition-colors"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl shadow-lg`}
              >
                {item.emoji}
              </div>
              <span className="text-slate-400 text-xs">{item.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2 p-3 rounded-xl bg-white/3 border border-white/6">
          <div className="flex -space-x-1 flex-shrink-0">
            {['#00AEEF', '#ec4899', '#f59e0b'].map((c) => (
              <div
                key={c}
                className="w-6 h-6 rounded-full border-2 border-[#0d1117]"
                style={{ background: c }}
              />
            ))}
          </div>
          <span className="text-slate-400 text-xs">😍 ❤️ 🔥 and 24 more reactions</span>
        </div>
      </div>
    ),
    reverse: false,
  },
]

export default function AboutSection() {
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, margin: '-60px' })

  return (
    <section id="about" className="relative bg-slate-950 py-24 md:py-36">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-[#00AEEF]/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28">
        {/* Section label */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-block px-4 py-1.5 bg-[#00AEEF]/10 border border-[#00AEEF]/25 rounded-full text-[#00AEEF] text-sm font-medium mb-4">
            Why ChatApplus
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Everything you need,{' '}
            <span className="bg-gradient-to-r from-[#00AEEF] to-[#0077B6] bg-clip-text text-transparent">
              nothing you don&apos;t
            </span>
          </h2>
        </motion.div>

        {/* Alternating rows */}
        {featureRows.map((row, i) => (
          <FeatureRow key={row.badge} {...row} index={i} />
        ))}
      </div>
    </section>
  )
}
