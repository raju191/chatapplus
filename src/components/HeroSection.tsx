'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Download, Lock, Smartphone, Zap } from 'lucide-react'

// ─── Phone Mockup ────────────────────────────────────────────────────────────

function PhoneMockup() {
  const messages = [
    { id: 1, from: 'them', text: "Hey! 👋 Let's connect!", time: '9:41' },
    { id: 2, from: 'me', text: 'Absolutely! ChatApplus rocks 🚀', time: '9:41' },
    { id: 3, from: 'them', text: 'Video quality is insane 📹', time: '9:42' },
    { id: 4, from: 'me', text: 'And fully encrypted 🔒', time: '9:42' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.35 }}
      className="relative mx-auto w-[272px]"
    >
      {/* Soft glow behind phone */}
      <div className="absolute -inset-12 bg-[#00AEEF]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Phone frame */}
      <div
        className="relative rounded-[38px] overflow-hidden bg-[#0f1923] border border-white/10"
        style={{
          boxShadow:
            '0 0 0 1px rgba(255,255,255,0.06), 0 50px 100px rgba(0,0,0,0.65)',
        }}
      >
        {/* Status bar */}
        <div className="bg-[#0f1923] pt-5 pb-1 px-5 flex items-center justify-between">
          <span className="text-[10px] text-slate-500 font-medium">9:41</span>
          <div className="w-14 h-1 bg-slate-700/80 rounded-full" />
          <span className="text-[10px] text-slate-500">●●●</span>
        </div>

        {/* Chat header */}
        <div className="px-4 py-3 bg-[#111c28] border-b border-white/5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#00AEEF] to-[#0077B6] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            AM
          </div>
          <div>
            <p className="text-white text-xs font-semibold leading-none mb-0.5">
              Alex Morgan
            </p>
            <p className="text-emerald-400 text-[10px]">● Online</p>
          </div>
          <div className="ml-auto flex gap-1.5">
            <div className="w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="bg-[#0a1018] px-3 py-4 space-y-2.5 min-h-[230px]">
          {messages.map((msg, i) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.2 }}
              className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] px-3 py-2 rounded-2xl text-[11px] leading-relaxed ${
                  msg.from === 'me'
                    ? 'bg-[#00AEEF] text-white rounded-tr-sm'
                    : 'bg-[#1d2b3a] text-slate-200 rounded-tl-sm'
                }`}
              >
                {msg.text}
              </div>
            </motion.div>
          ))}

          {/* Typing indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.9 }}
            className="flex justify-start"
          >
            <div className="bg-[#1d2b3a] px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1 items-center">
              {[0, 150, 300].map((d) => (
                <span
                  key={d}
                  className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: `${d}ms` }}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Input bar */}
        <div className="bg-[#0f1923] border-t border-white/5 px-3 py-3 flex items-center gap-2">
          <div className="flex-1 bg-[#1d2b3a] rounded-full px-4 py-2 text-[11px] text-slate-500">
            Type a message...
          </div>
          <div className="w-8 h-8 rounded-full bg-[#00AEEF] flex items-center justify-center shadow-lg shadow-[#00AEEF]/30 flex-shrink-0">
            <ArrowRight className="w-3.5 h-3.5 text-white" />
          </div>
        </div>
      </div>

      {/* Floating "2 new" badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.1, type: 'spring', stiffness: 220 }}
        className="absolute -top-2 -right-3 bg-emerald-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg shadow-emerald-500/30"
      >
        2 new
      </motion.div>

      {/* Floating "Story live" pill */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.7 }}
        className="absolute -left-20 top-[72px] hidden sm:flex items-center gap-2 bg-slate-900/90 backdrop-blur border border-white/10 rounded-xl px-3 py-2 shadow-xl"
      >
        <div className="w-5 h-5 rounded-full ring-2 ring-[#00AEEF] bg-slate-700" />
        <span className="text-white text-[10px] font-medium whitespace-nowrap">
          Story live
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse flex-shrink-0" />
      </motion.div>
    </motion.div>
  )
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

export default function HeroSection() {
  const handleScroll = (href: string) => {
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-slate-950 overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 right-0 w-[700px] h-[700px] bg-[#00AEEF]/7 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 -left-20 w-[500px] h-[500px] bg-[#0077B6]/7 rounded-full blur-[120px]" />
      </div>

      {/* Dot-grid background (WhatsApp / Discord style) */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-20 md:pt-32 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* ── Left: Copy ── */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00AEEF]/10 border border-[#00AEEF]/25 text-[#00AEEF] text-sm font-medium mb-7"
            >
              <Zap className="w-3.5 h-3.5" />
              Now Available on Android
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-[4.5rem] font-extrabold tracking-tight leading-[1.06] mb-6"
            >
              <span className="text-white">Connect</span>
              <br />
              <span className="text-white">Instantly.</span>
              <br />
              <span className="bg-gradient-to-r from-[#00AEEF] via-sky-300 to-[#0077B6] bg-clip-text text-transparent">
                Chat Freely.
              </span>
            </motion.h1>

            {/* Sub-text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-slate-400 leading-relaxed mb-10 max-w-[480px]"
            >
              ChatApplus brings people closer with real-time messaging, HD video
              calls, stories, and end-to-end encryption - all in one beautiful
              app.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <button
                id="hero-get-started"
                onClick={() => handleScroll('#contact')}
                className="group inline-flex items-center gap-2.5 px-7 py-4 text-base font-semibold text-white bg-[#00AEEF] hover:bg-[#00AEEF]/90 rounded-2xl transition-all duration-200 shadow-xl shadow-[#00AEEF]/25 hover:shadow-[#00AEEF]/40 hover:scale-[1.03] active:scale-95"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                id="hero-download"
                href="https://play.google.com/store/apps/details?id=com.chatawayplus.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-4 text-base font-semibold text-white border border-white/12 hover:border-[#00AEEF]/40 rounded-2xl bg-white/5 hover:bg-[#00AEEF]/8 transition-all duration-200 hover:scale-[1.03] active:scale-95"
              >
                <Download className="w-5 h-5" />
                Google Play
              </a>
            </motion.div>

            {/* Trust row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-6"
            >
              {[
                { icon: Lock, text: 'End-to-end encrypted' },
                { icon: Smartphone, text: 'Free to download' },
                { icon: Zap, text: 'No ads, ever' },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 text-sm text-slate-500"
                >
                  <Icon className="w-4 h-4 text-[#00AEEF]" />
                  {text}
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: Phone mockup ── */}
          <div className="flex justify-center lg:justify-end">
            <PhoneMockup />
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
    </section>
  )
}
