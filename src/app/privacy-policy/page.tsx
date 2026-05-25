import Link from 'next/link'
import { ArrowLeft, Mail, Shield, MessageCircle } from 'lucide-react'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy - ChatApplus',
  description:
    'ChatApplus privacy policy explaining how we collect, use, and protect your personal information.',
}

const sections = [
  {
    id: 'information-we-collect',
    title: '1. Information We Collect',
    subsections: [
      {
        subtitle: 'Personal Information',
        items: [
          {
            term: 'Phone Number',
            detail: 'Required for account creation and verification via OTP',
          },
          {
            term: 'Profile Information',
            detail:
              'Name, profile picture, and status messages you choose to set',
          },
          {
            term: 'Contact Information',
            detail:
              'Phone numbers from your device contacts (with your permission)',
          },
        ],
      },
      {
        subtitle: 'Communication Data',
        items: [
          {
            term: 'Messages',
            detail: 'Text messages you send and receive through ChatAway+',
          },
          {
            term: 'Message Metadata',
            detail: 'Timestamps, delivery status, and read receipts',
          },
          {
            term: 'Contact Lists',
            detail:
              'Information about who you communicate with on ChatAway+',
          },
        ],
      },
      {
        subtitle: 'Technical Information',
        items: [
          {
            term: 'Device Information',
            detail:
              'Device model, operating system, app version, and unique device identifiers',
          },
          {
            term: 'Usage Data',
            detail:
              'App features used, session duration, and interaction patterns',
          },
          {
            term: 'Push Notification Tokens',
            detail: 'FCM tokens to deliver message notifications',
          },
          {
            term: 'Connection Data',
            detail:
              'IP address, network type, and connection quality metrics',
          },
        ],
      },
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top nav bar */}
      <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-xl border-b border-[#00AEEF]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 group"
            id="privacy-logo"
          >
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
            id="privacy-back-btn"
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
          <div className="absolute top-0 left-1/4 w-80 h-80 bg-[#00AEEF]/8 rounded-full blur-[100px]" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#00AEEF]/10 border border-[#00AEEF]/30 rounded-full text-[#00AEEF] text-sm font-medium mb-6">
            <Shield className="w-4 h-4" />
            Legal Document
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-slate-400 text-base">
            Last updated:{' '}
            <span className="text-[#00AEEF] font-medium">August 15, 2025</span>
          </p>
          <p className="mt-4 text-slate-400 max-w-2xl leading-relaxed">
            ChatAway+ (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your
            privacy. This Privacy Policy explains how we collect, use, disclose,
            and safeguard your information when you use our messaging
            application.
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
                { href: '#information-we-collect', label: '1. Information We Collect' },
                { href: '#how-we-use', label: '2. How We Use Your Info' },
                { href: '#sharing', label: '3. Information Sharing' },
                { href: '#security', label: '4. Data Security' },
                { href: '#rights', label: '5. Your Privacy Rights' },
                { href: '#retention', label: '6. Data Retention' },
                { href: '#permissions', label: '7. App Permissions' },
                { href: '#notifications', label: '8. Push Notifications' },
                { href: '#changes', label: '9. Policy Changes' },
                { href: '#contact', label: '10. Contact Us' },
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

            {/* Section 1 */}
            <section id="information-we-collect">
              <SectionHeading number="1" title="Information We Collect" />
              {sections[0].subsections.map((sub) => (
                <div key={sub.subtitle} className="mb-8">
                  <SubHeading title={sub.subtitle} />
                  <dl className="space-y-3">
                    {sub.items.map((item) => (
                      <div key={item.term} className="flex gap-3 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                        <dt className="min-w-[140px] text-sm font-semibold text-[#00AEEF]">
                          {item.term}
                        </dt>
                        <dd className="text-sm text-slate-400 leading-relaxed">
                          {item.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </section>

            {/* Section 2 */}
            <section id="how-we-use">
              <SectionHeading number="2" title="How We Use Your Information" />
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                We use collected information to:
              </p>
              <ul className="space-y-2">
                {[
                  ['Enable Messaging', 'Facilitate secure text communication between users'],
                  ['Account Management', 'Create and maintain your ChatAway+ account'],
                  ['Contact Discovery', 'Help you find friends and contacts who use ChatAway+'],
                  ['Message Delivery', 'Send push notifications for new messages and updates'],
                  ['Service Improvement', 'Analyze usage patterns to enhance app performance'],
                  ['Security', 'Prevent spam, fraud, and unauthorized access to accounts'],
                  ['Support', 'Respond to your questions and technical issues'],
                ].map(([term, detail]) => (
                  <li key={term} className="flex gap-3 p-3.5 rounded-xl bg-slate-900/50 border border-slate-800">
                    <span className="w-2 h-2 rounded-full bg-[#00AEEF] flex-shrink-0 mt-1.5" />
                    <span>
                      <span className="text-sm font-semibold text-white">{term}: </span>
                      <span className="text-sm text-slate-400">{detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 3 */}
            <section id="sharing">
              <SectionHeading number="3" title="Information Sharing and Disclosure" />
              <SubHeading title="We Share Your Information With:" />
              <ul className="space-y-2 mb-6">
                {[
                  ['Message Recipients', 'People you choose to send messages to'],
                  ['Contacts', 'Your profile information with users in your contact list who also use ChatAway+'],
                  ['Service Providers', 'Third-party services that support app infrastructure (hosting, notifications, analytics)'],
                ].map(([term, detail]) => (
                  <li key={term} className="flex gap-3 p-3.5 rounded-xl bg-slate-900/50 border border-slate-800">
                    <span className="w-2 h-2 rounded-full bg-[#00AEEF] flex-shrink-0 mt-1.5" />
                    <span>
                      <span className="text-sm font-semibold text-white">{term}: </span>
                      <span className="text-sm text-slate-400">{detail}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <SubHeading title="We Do NOT:" />
              <div className="p-5 rounded-xl bg-red-500/5 border border-red-500/20 space-y-2 mb-6">
                {[
                  'Sell your personal information to third parties',
                  'Share your messages with advertisers',
                  'Use your conversations for marketing purposes',
                  'Access or read your private messages except for security purposes',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <span className="text-red-400 text-lg leading-none mt-0.5">✕</span>
                    <span className="text-sm text-slate-400 leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>

              <SubHeading title="Legal Disclosure:" />
              <Prose>
                We may disclose information when required by law, court order, or to
                protect the safety and security of our users and services.
              </Prose>
            </section>

            {/* Section 4 */}
            <section id="security">
              <SectionHeading number="4" title="Data Security" />
              <Prose>We implement robust security measures including:</Prose>
              <ul className="mt-4 space-y-2">
                {[
                  'End-to-end encryption for message transmission',
                  'Secure token storage for authentication',
                  'Regular security audits and updates',
                  'Data encryption both in transit and at rest',
                  'Access controls limiting who can access user data',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                    <span className="text-emerald-400 text-lg leading-none">✓</span>
                    <span className="text-sm text-slate-400">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 5 */}
            <section id="rights">
              <SectionHeading number="5" title="Your Privacy Rights" />
              <Prose>You have the right to:</Prose>
              <ul className="mt-4 space-y-2">
                {[
                  'Access your personal information stored in ChatAway+',
                  'Update your profile, name, and status at any time',
                  'Delete specific messages or your entire account',
                  'Control who can message you and see your profile',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 p-3.5 rounded-xl bg-[#00AEEF]/5 border border-[#00AEEF]/15">
                    <span className="w-2 h-2 rounded-full bg-[#00AEEF] flex-shrink-0" />
                    <span className="text-sm text-slate-400">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 6 */}
            <section id="retention">
              <SectionHeading number="6" title="Data Retention" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: 'Active Accounts', detail: 'We retain your data while your account is active' },
                  { label: 'Message History', detail: 'Messages stored locally and on servers for synchronization' },
                  { label: 'Deleted Messages', detail: 'Permanently removed from our servers within 30 days' },
                  { label: 'Account Deletion', detail: 'All associated data deleted within 90 days of account closure' },
                ].map((item) => (
                  <div key={item.label} className="p-5 rounded-xl bg-slate-900/50 border border-slate-800">
                    <p className="text-sm font-semibold text-[#00AEEF] mb-1">{item.label}</p>
                    <p className="text-sm text-slate-400 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 7 */}
            <section id="permissions">
              <SectionHeading number="7" title="App Permissions" />
              <Prose>ChatAway+ requests access to:</Prose>
              <div className="mt-4 space-y-4">
                {[
                  {
                    name: 'Device Contacts',
                    reasons: [
                      'Help you find friends who use the app',
                      'Enable easy messaging to people in your phonebook',
                      'Sync contact information for better user experience',
                    ],
                  },
                  {
                    name: 'Photo Gallery',
                    reasons: [
                      'Allow you to select and upload profile pictures',
                      'Enable photo sharing in conversations',
                      'Access your saved images for profile customization',
                    ],
                  },
                ].map((perm) => (
                  <div key={perm.name} className="p-5 rounded-xl bg-slate-900/50 border border-slate-800">
                    <p className="text-sm font-semibold text-white mb-3">{perm.name}</p>
                    <ul className="space-y-1.5">
                      {perm.reasons.map((r) => (
                        <li key={r} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00AEEF] mt-1.5 flex-shrink-0" />
                          <span className="text-sm text-slate-400">{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <Prose className="mt-4">
                You can revoke these permissions at any time through your device settings.
              </Prose>
            </section>

            {/* Section 8 */}
            <section id="notifications">
              <SectionHeading number="8" title="Push Notifications" />
              <Prose>
                We use Firebase Cloud Messaging (FCM) to send:
              </Prose>
              <ul className="mt-4 space-y-2">
                {['New message notifications', 'Important account updates', 'Security alerts'].map((item) => (
                  <li key={item} className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/50 border border-slate-800">
                    <span className="w-2 h-2 rounded-full bg-[#00AEEF] flex-shrink-0" />
                    <span className="text-sm text-slate-400">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 9 */}
            <section id="changes">
              <SectionHeading number="9" title="Changes to This Privacy Policy" />
              <Prose>
                We may update this Privacy Policy periodically. When we make material changes:
              </Prose>
              <ul className="mt-4 space-y-2">
                {[
                  "We'll notify you through the app",
                  'We\'ll update the "Last updated" date',
                  'Continued use of ChatAway+ constitutes acceptance of changes',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/50 border border-slate-800">
                    <span className="w-2 h-2 rounded-full bg-[#00AEEF] flex-shrink-0" />
                    <span className="text-sm text-slate-400">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 10 */}
            <section id="contact">
              <SectionHeading number="10" title="Contact Us" />
              <Prose>
                For questions about this Privacy Policy or our privacy practices:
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
                  <Shield className="w-5 h-5 text-[#00AEEF] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">Response Time</p>
                    <p className="text-sm text-slate-400">Within 48 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-[#00AEEF] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">Subject Line</p>
                    <p className="text-sm text-slate-400">Privacy Policy Inquiry</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Back to top */}
            <div className="pt-8 border-t border-slate-800 flex items-center justify-between">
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

// ─── Sub-components ─────────────────────────────────────────────────────────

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

function SubHeading({ title }: { title: string }) {
  return (
    <h3 className="text-base font-semibold text-[#00AEEF] mb-3 mt-6">
      {title}
    </h3>
  )
}

function Prose({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-sm text-slate-400 leading-relaxed ${className}`}>
      {children}
    </p>
  )
}
