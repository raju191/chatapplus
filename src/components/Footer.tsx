'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Globe, Mail, Share2, Code2 } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Features', href: '#features' },
  // { label: 'Contact Us', href: '#contact' },
]

const socialLinks = [
  { icon: Globe, label: 'Website', href: 'https://www.chatapplus.com' },
  { icon: Mail, label: 'Email', href: 'mailto:support@chatapplus.com' },
  { icon: Share2, label: 'Share', href: 'https://www.rbirdone.com' },
  { icon: Code2, label: 'GitHub', href: 'https://github.com/raju191' },
]

export default function Footer() {
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-slate-950 border-t border-slate-800">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00AEEF]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-2 group w-fit"
            >
              <div className="w-9 h-9 rounded-xl overflow-hidden shadow-lg shadow-[#00AEEF]/30 group-hover:shadow-[#00AEEF]/50 transition-shadow flex-shrink-0">
                <Image
                  src="/logo.jpeg"
                  alt="ChatApplus Logo"
                  width={36}
                  height={36}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-white to-[#00AEEF] bg-clip-text text-transparent">
                ChatApplus
              </span>
            </a>
            <p className="text-sm text-slate-500 leading-relaxed max-w-[280px]">
              The next generation messaging app. Connect instantly, share freely,
              and stay protected with end-to-end encryption.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  id={`footer-social-${label.toLowerCase()}`}
                  className="w-9 h-9 rounded-lg bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-[#00AEEF]/40 hover:bg-[#00AEEF]/10 transition-all duration-200 hover:scale-110"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    id={`footer-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-sm text-slate-400 hover:text-[#00AEEF] transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-[#00AEEF] transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Stay Updated */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-5">
              Stay Updated
            </h3>
            <p className="text-sm text-slate-500 mb-4">
              Get in touch with us for support, feedback, or partnerships.
            </p>
            <div className="space-y-2">
              <a href="mailto:support@chatapplus.com" className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#00AEEF] transition-colors">
                <Mail className="w-4 h-4" />
                support@chatapplus.com
              </a>
              <a href="mailto:contact@chatapplus.com" className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#00AEEF] transition-colors">
                <Mail className="w-4 h-4" />
                contact@chatapplus.com
              </a>
              <a href="mailto:admin@chatapplus.com" className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#00AEEF] transition-colors">
                <Mail className="w-4 h-4" />
                admin@chatapplus.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} ChatApplus. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              id="footer-privacy-link"
              className="text-xs text-slate-500 hover:text-[#00AEEF] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              id="footer-terms-link"
              className="text-xs text-slate-500 hover:text-[#00AEEF] transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
