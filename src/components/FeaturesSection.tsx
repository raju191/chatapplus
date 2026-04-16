'use client'

import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  MessageCircle,
  Image as ImageIcon,
  BookOpen,
  Users,
  Smile,
  Phone,
  Video,
  Lock,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react'

// ─── Feature Preview Panels ──────────────────────────────────────────────────

function ChatPreview() {
  const msgs = [
    { from: 'them', text: "Hey! On my way 🚗", time: '9:41' },
    { from: 'me', text: "Take your time! See you soon 👋", time: '9:42' },
    { from: 'them', text: "Video quality is insane on this app 🎥", time: '9:43' },
    { from: 'me', text: "And all encrypted 🔒 Love it!", time: '9:43' },
  ]
  return (
    <div className="w-full h-full flex flex-col gap-2 p-2 overflow-hidden">
      {/* Chat header */}
      <div className="flex items-center gap-3 pb-3 border-b border-white/10">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#00AEEF] to-[#0077B6] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">TM</div>
        <div>
          <p className="text-white text-xs font-semibold">Taylor Morgan</p>
          <p className="text-emerald-400 text-[10px]">● Online</p>
        </div>
      </div>
      {/* Messages */}
      <div className="flex flex-col gap-2 flex-1">
        {msgs.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12 }}
            className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-[11px] leading-relaxed ${m.from === 'me' ? 'bg-[#00AEEF] text-white rounded-tr-sm' : 'bg-slate-800 text-slate-200 rounded-tl-sm'}`}>
              {m.text}
              <span className="block text-[9px] opacity-60 mt-0.5 text-right">{m.time}</span>
            </div>
          </motion.div>
        ))}
        {/* Typing indicator */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="flex gap-1 ml-1">
          {[0, 1, 2].map(i => (
            <motion.div key={i} animate={{ y: [0, -4, 0] }} transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }} className="w-1.5 h-1.5 bg-slate-500 rounded-full" />
          ))}
        </motion.div>
      </div>
    </div>
  )
}

function VideoPreview() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-4 relative">
      {/* Background shimmer */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 via-indigo-500/10 to-transparent rounded-xl" />
      {/* Pulse rings */}
      {[0, 1, 2].map(i => (
        <motion.div key={i} animate={{ scale: [1, 1.6, 1], opacity: [0.3, 0, 0.3] }} transition={{ duration: 3, repeat: Infinity, delay: i * 1 }} className="absolute w-24 h-24 border border-sky-400/30 rounded-full" />
      ))}
      {/* Avatar */}
      <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-sky-400 to-indigo-600 flex items-center justify-center z-10 shadow-2xl shadow-sky-500/30">
        <Video className="w-10 h-10 text-white" />
      </div>
      <div className="z-10 text-center">
        <p className="text-white font-semibold text-sm">HD Video Call</p>
        <p className="text-slate-400 text-xs mt-0.5">Crystal clear • Low latency</p>
      </div>
      {/* Controls */}
      <div className="z-10 flex gap-3">
        {[Phone, Video, MessageCircle].map((Icon, i) => (
          <motion.div key={i} whileHover={{ scale: 1.1 }} className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer ${i === 0 ? 'bg-red-500' : 'bg-white/10 border border-white/20'}`}>
            <Icon className="w-4 h-4 text-white" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function StoriesPreview() {
  const stories = [
    { name: 'Alex', gradient: 'from-pink-500 to-orange-400', active: true },
    { name: 'Jamie', gradient: 'from-purple-500 to-pink-500', active: true },
    { name: 'Sam', gradient: 'from-[#00AEEF] to-emerald-400', active: false },
    { name: 'Kim', gradient: 'from-amber-400 to-orange-500', active: false },
  ]
  return (
    <div className="w-full h-full flex flex-col gap-3 p-1">
      {/* Stories row */}
      <div className="flex gap-3 overflow-hidden">
        {stories.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }} className="flex flex-col items-center gap-1.5 flex-shrink-0">
            <div className={`p-[2px] rounded-full bg-gradient-to-tr ${s.active ? s.gradient : 'from-slate-700 to-slate-600'}`}>
              <div className="w-12 h-12 rounded-full bg-slate-900 border-2 border-slate-900 flex items-center justify-center text-xs font-bold text-white">
                {s.name[0]}
              </div>
            </div>
            <span className="text-[9px] text-slate-400">{s.name}</span>
          </motion.div>
        ))}
      </div>
      {/* Story content preview */}
      <div className="flex-1 rounded-xl bg-gradient-to-br from-pink-500/20 to-orange-500/10 border border-pink-500/20 flex items-center justify-center relative overflow-hidden">
        <div className="absolute top-2 left-2 right-2 flex gap-1">
          {[1, 0.4, 0.4].map((w, i) => <div key={i} className="h-0.5 flex-1 bg-white/30 rounded-full overflow-hidden"><motion.div animate={{ width: i === 0 ? '100%' : '0%' }} transition={{ duration: 3, repeat: Infinity }} className="h-full bg-white" /></div>)}
        </div>
        <p className="text-slate-300 text-xs text-center px-4 font-medium">Disappears in 24h ✨</p>
      </div>
    </div>
  )
}

function EncryptionPreview() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/8 to-transparent" />
      {/* Shield */}
      <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} className="relative">
        <div className="absolute inset-0 bg-emerald-500/20 blur-2xl rounded-full" />
        <div className="relative w-20 h-20 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
          <Lock className="w-9 h-9 text-emerald-400" strokeWidth={1.5} />
        </div>
      </motion.div>
      {/* Encrypted message stream */}
      <div className="flex flex-col gap-1.5 w-full px-2">
        {['AES-256-GCM encrypted', 'Zero-knowledge keys', 'No server access'].map((text, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.15 + 0.3 }} className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/5 border border-emerald-500/15 rounded-lg">
            <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />
            <span className="text-[11px] text-slate-300">{text}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function EmojiPreview() {
  const emojis = ['😂', '❤️', '🔥', '🎉', '👍', '😍', '🙌', '💯', '✨', '🚀', '😎', '👏']
  return (
    <div className="w-full h-full flex flex-col gap-3 p-1">
      <div className="grid grid-cols-4 gap-2">
        {emojis.map((e, i) => (
          <motion.div key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: i * 0.04 }} whileHover={{ scale: 1.3 }} className="aspect-square flex items-center justify-center text-2xl rounded-xl bg-slate-800/60 border border-white/5 cursor-pointer hover:bg-slate-700/60 transition-colors">
            {e}
          </motion.div>
        ))}
      </div>
      <div className="flex gap-2 items-center px-2 py-2 bg-slate-800/60 border border-white/10 rounded-xl">
        <Smile className="w-4 h-4 text-slate-400" />
        <span className="text-xs text-slate-500">Search stickers & GIFs...</span>
      </div>
    </div>
  )
}

function ContactsPreview() {
  const contacts = [
    { name: 'Alex M.', status: 'Online', color: 'from-[#00AEEF] to-sky-400' },
    { name: 'Jamie K.', status: 'Away', color: 'from-amber-400 to-orange-500' },
    { name: 'Sam T.', status: 'Online', color: 'from-emerald-400 to-teal-500' },
    { name: 'Morgan L.', status: 'Offline', color: 'from-slate-500 to-slate-600' },
  ]
  return (
    <div className="w-full h-full flex flex-col gap-2">
      {contacts.map((c, i) => (
        <motion.div key={i} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-800/40 border border-white/5 hover:border-[#00AEEF]/30 transition-colors cursor-pointer group">
          <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${c.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>{c.name[0]}</div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-xs font-medium truncate">{c.name}</p>
            <p className={`text-[10px] ${c.status === 'Online' ? 'text-emerald-400' : c.status === 'Away' ? 'text-amber-400' : 'text-slate-500'}`}>● {c.status}</p>
          </div>
          <MessageCircle className="w-3.5 h-3.5 text-slate-600 group-hover:text-[#00AEEF] transition-colors" />
        </motion.div>
      ))}
    </div>
  )
}

// ─── Feature Data ─────────────────────────────────────────────────────────────

const features = [
  {
    id: 1,
    icon: MessageCircle,
    label: 'Messaging',
    title: 'Real-time chat, reimagined.',
    description: 'Send messages that arrive instantly with typing indicators, read receipts, and seamless media sharing. Every conversation feels alive.',
    color: '#00AEEF',
    gradient: 'from-[#00AEEF] to-[#0077B6]',
    bullets: ['Typing indicators & read receipts', 'Rich media — photos, videos, files', 'Group chats with up to 256 people'],
    preview: <ChatPreview />,
  },
  {
    id: 2,
    icon: Video,
    label: 'Video Calls',
    title: 'HD calls with zero lag.',
    description: 'See the people that matter, face-to-face, wherever they are. Adaptive quality ensures a perfect call even on weak connections.',
    color: '#6366f1',
    gradient: 'from-sky-400 to-indigo-500',
    bullets: ['Crystal-clear HD video', 'Noise cancellation built-in', 'Switch seamlessly to voice'],
    preview: <VideoPreview />,
  },
  {
    id: 3,
    icon: BookOpen,
    label: 'Stories',
    title: '24-hour moments that disappear.',
    description: 'Share snippets of your day that vanish after 24 hours. Post photos, videos, or text – no pressure, just moments.',
    color: '#f97316',
    gradient: 'from-orange-500 to-pink-500',
    bullets: ['Photos, videos & text stories', 'View who watched your story', 'Auto-deletes in 24 hours'],
    preview: <StoriesPreview />,
  },
  {
    id: 4,
    icon: Lock,
    label: 'Encryption',
    title: 'Private by design, secure by default.',
    description: 'Every message, call and file is wrapped in end-to-end encryption. Not even we can read your conversations.',
    color: '#10b981',
    gradient: 'from-emerald-500 to-teal-500',
    bullets: ['AES-256-GCM encryption', 'Zero-knowledge architecture', 'No ads, no data selling — ever'],
    preview: <EncryptionPreview />,
  },
  {
    id: 5,
    icon: Smile,
    label: 'Express Hub',
    title: 'Say it louder with expressions.',
    description: 'A curated library of stickers, GIFs and emoji reactions. Express exactly how you feel without typing a word.',
    color: '#eab308',
    gradient: 'from-yellow-400 to-lime-500',
    bullets: ['Thousands of stickers & GIFs', 'React to any message', 'Custom emoji support'],
    preview: <EmojiPreview />,
  },
  {
    id: 6,
    icon: Users,
    label: 'Contacts Hub',
    title: 'Your people, always close.',
    description: 'Automatically discover friends who use ChatApplus. See who\'s online, manage your connections, and start chatting in one tap.',
    color: '#f59e0b',
    gradient: 'from-amber-400 to-[#00AEEF]',
    bullets: ['Auto-sync from your phonebook', 'See online status in real-time', 'Fast one-tap messaging'],
    preview: <ContactsPreview />,
  },
]

// ─── Main Component ───────────────────────────────────────────────────────────

export default function FeaturesSection() {
  const [activeId, setActiveId] = useState(1)

  const active = features.find(f => f.id === activeId)!

  return (
    <section id="features" className="relative bg-slate-950 py-24 md:py-32 overflow-hidden">
      {/* BG glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-[#00AEEF]/6 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-block px-4 py-1.5 bg-[#00AEEF]/10 border border-[#00AEEF]/25 rounded-full text-[#00AEEF] text-sm font-medium mb-4">
            The Full Suite
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Everything in one{' '}
            <span className="bg-gradient-to-r from-[#00AEEF] via-sky-300 to-indigo-400 bg-clip-text text-transparent">
              powerful app.
            </span>
          </h2>
          <p className="mt-4 text-slate-500 max-w-xl mx-auto text-base">
            ChatApplus packs a full suite of communication tools in a single, beautifully designed app.
          </p>
        </motion.div>

        {/* Main interactive layout */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col lg:flex-row gap-4 lg:gap-6"
        >
          {/* Left: Tab list */}
          <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 lg:w-52 flex-shrink-0 scrollbar-none">
            {features.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveId(f.id)}
                suppressHydrationWarning={true}
                className={`group flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all duration-200 flex-shrink-0 lg:flex-shrink lg:w-full border ${
                  activeId === f.id
                    ? 'bg-slate-800 border-white/15 shadow-lg'
                    : 'bg-transparent border-transparent hover:bg-slate-900 hover:border-white/8'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                    activeId === f.id ? 'shadow-lg' : 'opacity-60 group-hover:opacity-80'
                  }`}
                  style={activeId === f.id ? {
                    background: `linear-gradient(135deg, ${f.color}33, ${f.color}11)`,
                    border: `1px solid ${f.color}40`,
                    boxShadow: `0 0 12px ${f.color}22`,
                  } : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  <f.icon className="w-4 h-4" style={{ color: activeId === f.id ? f.color : '#94a3b8' }} />
                </div>
                <span className={`text-sm font-medium hidden sm:block transition-colors duration-200 whitespace-nowrap ${activeId === f.id ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'}`}>
                  {f.label}
                </span>
                {activeId === f.id && (
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 ml-auto hidden lg:block" />
                )}
              </button>
            ))}
          </div>

          {/* Right: Detail panel */}
          <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Text content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`text-${activeId}`}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="flex flex-col justify-center p-6 md:p-8 rounded-2xl bg-slate-900/50 border border-white/8 order-2 md:order-1"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, ${active.color}33, ${active.color}15)`,
                    border: `1px solid ${active.color}40`,
                    boxShadow: `0 8px 24px ${active.color}25`,
                  }}
                >
                  <active.icon className="w-6 h-6" style={{ color: active.color }} />
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-3">
                  {active.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {active.description}
                </p>

                <ul className="space-y-2.5">
                  {active.bullets.map((b, i) => (
                    <motion.li
                      key={b}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-2.5"
                    >
                      <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${active.color}22`, border: `1px solid ${active.color}40` }}>
                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: active.color }} />
                      </div>
                      <span className="text-sm text-slate-300">{b}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            {/* Preview panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`preview-${activeId}`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="relative rounded-2xl overflow-hidden border border-white/8 order-1 md:order-2 min-h-[260px] md:min-h-[auto]"
                style={{
                  background: 'linear-gradient(135deg, #0d1117 60%, rgba(0,0,0,0.95))',
                  boxShadow: `inset 0 0 60px ${active.color}08`,
                }}
              >
                {/* Corner gradient accent */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl pointer-events-none"
                  style={{ background: `radial-gradient(circle, ${active.color}20, transparent)` }}
                />
                {/* Header bar */}
                <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/6">
                  {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
                    <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c }} />
                  ))}
                  <span className="ml-2 text-[10px] text-slate-600 font-mono">ChatApplus — {active.label}</span>
                </div>
                <div className="p-4 h-[calc(100%-44px)]">
                  {active.preview}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Bottom feature pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {['Voice Calls', 'Rich Media', 'Likes Hub', 'No Ads', 'Cross-Platform', 'Dark Mode'].map((pill) => (
            <span key={pill} className="px-3 py-1.5 text-xs font-medium text-slate-500 bg-slate-900/60 border border-slate-800 rounded-full hover:border-slate-700 hover:text-slate-400 transition-colors">
              {pill}
            </span>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
