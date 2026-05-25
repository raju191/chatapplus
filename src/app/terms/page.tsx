import Link from 'next/link'
import { ArrowLeft, Mail, FileText, MessageCircle } from 'lucide-react'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms & Conditions - ChatApplus',
  description:
    'Read the ChatApplus Terms and Conditions governing your use of our messaging application.',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top nav bar */}
      <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-xl border-b border-[#00AEEF]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group" id="terms-logo">
            <div className="w-8 h-8 rounded-lg overflow-hidden shadow-lg shadow-[#00AEEF]/30 group-hover:shadow-[#00AEEF]/50 transition-shadow flex-shrink-0">
              <Image
                src="/logo.jpeg"
                alt="ChatApplus Logo"
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-white to-[#00AEEF] bg-clip-text text-transparent">
              ChatApplus
            </span>
          </Link>
          <Link
            href="/"
            id="terms-back-btn"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#00AEEF] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </header>

      {/* Hero */}
      <div className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#00AEEF]/8 rounded-full blur-[100px]" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#00AEEF]/10 border border-[#00AEEF]/30 rounded-full text-[#00AEEF] text-sm font-medium mb-6">
            <FileText className="w-4 h-4" />
            Legal Document
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Terms &amp; Conditions
          </h1>
          <p className="text-slate-400 text-base">
            Last updated:{' '}
            <span className="text-[#00AEEF] font-medium">August 15, 2025</span>
          </p>
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sticky TOC */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-1">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Contents
              </p>
              {[
                { href: '#acceptance', label: '1. Acceptance of Terms' },
                { href: '#description', label: '2. Description of Service' },
                { href: '#accounts', label: '3. User Accounts' },
                { href: '#conduct', label: '4. User Content & Conduct' },
                { href: '#privacy', label: '5. Privacy & Data' },
                { href: '#ip', label: '6. Intellectual Property' },
                { href: '#prohibited', label: '7. Prohibited Uses' },
                { href: '#availability', label: '8. Service Availability' },
                { href: '#messages', label: '9. Message Delivery' },
                { href: '#termination', label: '10. Termination' },
                { href: '#disclaimers', label: '11. Disclaimers' },
                { href: '#liability', label: '12. Limitation of Liability' },
                { href: '#law', label: '13. Governing Law' },
                { href: '#changes', label: '14. Changes to Terms' },
                { href: '#contact', label: '15. Contact Information' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block text-xs text-slate-500 hover:text-[#00AEEF] transition-colors py-1 pl-3 border-l-2 border-transparent hover:border-[#00AEEF]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </aside>

          {/* Article body */}
          <article className="lg:col-span-3 space-y-14">

            {/* 1 */}
            <section id="acceptance">
              <SectionHeading number="1" title="Acceptance of Terms" />
              <Prose>
                By downloading, accessing, or using the ChatAway+ mobile application, you agree to
                be bound by these Terms and Conditions. If you do not agree to these terms, we
                kindly ask that you refrain from using our service.
              </Prose>
            </section>

            {/* 2 */}
            <section id="description">
              <SectionHeading number="2" title="Description of Service" />
              <Prose>ChatAway+ is a messaging application that allows users to:</Prose>
              <BulletList
                items={[
                  'Send and receive secure text messages',
                  'Connect and chat with friends and contacts',
                  'Create and customize user profiles with photos and status messages',
                  'Sync contacts to find friends using the app',
                  'Receive push notifications for new messages',
                ]}
              />
            </section>

            {/* 3 */}
            <section id="accounts">
              <SectionHeading number="3" title="User Accounts" />
              <Prose>
                To use ChatAway+, you must create an account using your phone number and provide
                accurate, current, and complete information. You are responsible for:
              </Prose>
              <BulletList
                items={[
                  'Maintaining the confidentiality of your account credentials',
                  'All activities that occur under your account',
                  'Notifying us immediately of any unauthorized use',
                  'Keeping your profile information current and accurate',
                ]}
              />
            </section>

            {/* 4 */}
            <section id="conduct">
              <SectionHeading number="4" title="User Content and Conduct" />
              <Prose>
                You retain ownership of content you share (messages, profile photos, status updates)
                but grant us a license to store, transmit, and display it within our service. You
                agree not to:
              </Prose>
              <ul className="mt-4 space-y-2">
                {[
                  'Send illegal, harmful, threatening, or offensive messages',
                  "Violate others' intellectual property rights",
                  'Harass, threaten, or impersonate other users',
                  'Share false, misleading, or spam content',
                  'Attempt to hack, disrupt, or compromise the service',
                  'Use the service for commercial or promotional purposes without permission',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-red-500/5 border border-red-500/15"
                  >
                    <span className="text-red-400 font-bold leading-none mt-0.5 flex-shrink-0">✕</span>
                    <span className="text-sm text-slate-400">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 5 */}
            <section id="privacy">
              <SectionHeading number="5" title="Privacy and Data Protection" />
              <Prose>
                Your privacy is important to us. Our collection and use of personal information is
                governed by our{' '}
                <Link
                  href="/privacy-policy"
                  className="text-[#00AEEF] hover:underline font-medium"
                >
                  Privacy Policy
                </Link>
                , which is incorporated into these terms by reference.
              </Prose>
            </section>

            {/* 6 */}
            <section id="ip">
              <SectionHeading number="6" title="Intellectual Property" />
              <Prose>
                The ChatAway+ app, including its design, features, and content (excluding
                user-generated content), is owned by us and protected by copyright and other
                intellectual property laws.
              </Prose>
            </section>

            {/* 7 */}
            <section id="prohibited">
              <SectionHeading number="7" title="Prohibited Uses" />
              <Prose>You may not use our service:</Prose>
              <ul className="mt-4 space-y-2">
                {[
                  'For any unlawful purpose or to solicit unlawful acts',
                  'To violate any international, federal, provincial, or state regulations or laws',
                  'To transmit spam, advertising, or unsolicited promotional material',
                  'To impersonate or attempt to impersonate other users or entities',
                  'In any way that could damage, disable, or impair the service',
                  'To collect or harvest user information without consent',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-red-500/5 border border-red-500/15"
                  >
                    <span className="text-red-400 font-bold leading-none mt-0.5 flex-shrink-0">✕</span>
                    <span className="text-sm text-slate-400">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 8 */}
            <section id="availability">
              <SectionHeading number="8" title="Service Availability" />
              <Prose>
                We strive to keep the messaging service available 24/7, but we cannot guarantee
                100% uptime. We may temporarily or permanently discontinue features or the entire
                service with or without notice for maintenance, updates, or other operational
                reasons.
              </Prose>
            </section>

            {/* 9 */}
            <section id="messages">
              <SectionHeading number="9" title="Message Delivery and Storage" />
              <BulletList
                items={[
                  'We make reasonable efforts to deliver messages but cannot guarantee delivery',
                  'Messages are stored locally on your device and on our servers for synchronization',
                  'We are not responsible for lost, delayed, or undelivered messages',
                  'Message history may be limited based on storage constraints',
                ]}
              />
            </section>

            {/* 10 */}
            <section id="termination">
              <SectionHeading number="10" title="Termination" />
              <Prose>
                We may terminate or suspend your account and access to the service immediately,
                without prior notice, if you breach these terms. Upon termination:
              </Prose>
              <BulletList
                items={[
                  'Your right to use the service stops immediately',
                  'Your messages and account data may be deleted',
                  'You must stop using the ChatAway+ application',
                ]}
              />
            </section>

            {/* 11 */}
            <section id="disclaimers">
              <SectionHeading number="11" title="Disclaimers" />
              <Prose>
                The service is provided &quot;as is&quot; and &quot;as available&quot; without any warranties of any
                kind. We do not guarantee that the service will:
              </Prose>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Meet your specific requirements',
                  'Be uninterrupted, secure, or error-free',
                  'Deliver all messages successfully',
                  'Maintain data indefinitely',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 p-4 rounded-xl bg-slate-900/50 border border-slate-800"
                  >
                    <span className="w-2 h-2 rounded-full bg-slate-600 flex-shrink-0" />
                    <span className="text-sm text-slate-400">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* 12 */}
            <section id="liability">
              <SectionHeading number="12" title="Limitation of Liability" />
              <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/20">
                <Prose>
                  To the fullest extent permitted by law, we shall not be liable for any indirect,
                  incidental, special, consequential, or punitive damages, including but not limited
                  to loss of profits, data, or revenue arising from your use of ChatAway+.
                </Prose>
              </div>
            </section>

            {/* 13 */}
            <section id="law">
              <SectionHeading number="13" title="Governing Law" />
              <Prose>
                These terms are governed by and construed in accordance with applicable laws,
                without regard to conflict of law principles.
              </Prose>
            </section>

            {/* 14 */}
            <section id="changes">
              <SectionHeading number="14" title="Changes to Terms" />
              <Prose>
                We reserve the right to modify these terms at any time. We&apos;ll notify users of
                material changes through the app or by other means. Continued use after changes
                constitutes acceptance of the new terms.
              </Prose>
            </section>

            {/* 15 */}
            <section id="contact">
              <SectionHeading number="15" title="Contact Information" />
              <Prose>
                For questions about these Terms and Conditions, please contact us at:
              </Prose>
              <div className="mt-6 p-6 rounded-2xl bg-gradient-to-br from-[#00AEEF]/10 to-[#0077B6]/10 border border-[#00AEEF]/20 space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#00AEEF] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">Email</p>
                    <p className="text-sm text-slate-400">
                      <a href="mailto:support@chatapplus.com" className="text-[#00AEEF] hover:underline">
                        support@chatapplus.com
                      </a>{' '}
                      /{' '}
                      <a href="mailto:contact@chatapplus.com" className="text-[#00AEEF] hover:underline">
                        contact@chatapplus.com
                      </a>{' '}
                      /{' '}
                      <a href="mailto:admin@chatapplus.com" className="text-[#00AEEF] hover:underline">
                        admin@chatapplus.com
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-[#00AEEF] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">Response Time</p>
                    <p className="text-sm text-slate-400">Within 48 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-[#00AEEF] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">Subject Line</p>
                    <p className="text-sm text-slate-400">Terms &amp; Conditions Inquiry</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Bottom */}
            <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-slate-600">
                &copy; {new Date().getFullYear()} ChatApplus. All rights reserved.
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm text-[#00AEEF] hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>
            </div>
          </article>
        </div>
      </main>
    </div>
  )
}

// ─── Shared sub-components ───────────────────────────────────────────────────

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <h2 className="flex items-center gap-3 text-xl md:text-2xl font-bold text-white mb-5">
      <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-[#00AEEF] to-[#0077B6] flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-[#00AEEF]/20">
        {number}
      </span>
      {title}
    </h2>
  )
}

function Prose({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm text-slate-400 leading-relaxed">{children}</p>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/50 border border-slate-800"
        >
          <span className="w-2 h-2 rounded-full bg-[#00AEEF] flex-shrink-0 mt-1.5" />
          <span className="text-sm text-slate-400 leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  )
}
