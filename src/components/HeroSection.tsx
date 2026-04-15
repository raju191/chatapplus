'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Download, Sparkles } from 'lucide-react'

export default function HeroSection() {
  const handleScroll = (href: string) => {
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950"
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-[#00AEEF]/15 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-[#0077B6]/15 rounded-full blur-[120px] animate-pulse [animation-delay:1s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#00AEEF]/8 rounded-full blur-[80px]" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,174,239,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,174,239,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating chat bubbles */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute top-32 left-8 md:left-24 hidden md:block"
      >
        <div className="bg-gradient-to-br from-[#00AEEF] to-[#0077B6] text-white text-xs px-4 py-2 rounded-2xl rounded-bl-sm shadow-xl shadow-[#00AEEF]/30 max-w-[160px]">
          Hey! 👋 Let&apos;s connect
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="absolute top-48 right-8 md:right-24 hidden md:block"
      >
        <div className="bg-slate-800 border border-slate-700 text-slate-200 text-xs px-4 py-2 rounded-2xl rounded-br-sm shadow-xl max-w-[160px]">
          End-to-end 🔒 encrypted
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-32 left-16 md:left-32 hidden md:block"
      >
        <div className="bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 text-xs px-4 py-2 rounded-2xl shadow-xl">
          📹 Calling...
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#00AEEF]/10 border border-[#00AEEF]/30 rounded-full text-[#00AEEF] text-sm font-medium mb-8"
        >
          <Sparkles className="w-4 h-4" />
          Next generation messaging
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight tracking-tight mb-6"
        >
          <span className="text-white">Connect </span>
          <span className="bg-gradient-to-r from-[#00AEEF] via-sky-300 to-[#0077B6] bg-clip-text text-transparent">
            Instantly,
          </span>
          <br />
          <span className="text-white">Share </span>
          <span className="bg-gradient-to-r from-[#0077B6] via-[#00AEEF] to-sky-300 bg-clip-text text-transparent">
            Freely
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          ChatApplus brings people closer with real-time messaging, HD video
          calls, stories, and end-to-end encryption - all in one beautiful app.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            id="hero-get-started"
            onClick={() => handleScroll('#contact')}
            className="group inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-[#00AEEF] to-[#0077B6] rounded-2xl hover:from-[#00AEEF]/90 hover:to-[#0077B6]/90 transition-all duration-200 shadow-2xl shadow-[#00AEEF]/30 hover:shadow-[#00AEEF]/50 hover:scale-105 active:scale-95"
          >
            Get Started
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            id="hero-download"
            href="https://play.google.com/store/apps/details?id=com.chatawayplus.app"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white border border-slate-600 hover:border-[#00AEEF]/50 rounded-2xl bg-white/5 hover:bg-[#00AEEF]/10 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <Download className="w-5 h-5" />
            Download App
          </a>
        </motion.div>


      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
    </section>
  )
}
