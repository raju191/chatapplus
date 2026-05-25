import Link from 'next/link'
import { ArrowLeft, Mail, Trash2, Clock, AlertTriangle, Shield, CheckCircle2, Smartphone } from 'lucide-react'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Delete Account - ChatApp+',
  description:
    'Learn how to delete your ChatApp+ account and understand what data is removed during the process.',
}

export default function DeleteAccountPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top nav bar */}
      <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-xl border-b border-[#00AEEF]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group" id="delete-logo">
            <div className="w-8 h-8 rounded-lg overflow-hidden shadow-lg shadow-[#00AEEF]/30 group-hover:shadow-[#00AEEF]/50 transition-shadow flex-shrink-0">
              <Image
                src="/logo.jpeg"
                alt="ChatApp+ Logo"
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-white to-[#00AEEF] bg-clip-text text-transparent">
              ChatApp+
            </span>
          </Link>
          <Link
            href="/"
            id="delete-back-btn"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#00AEEF] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </header>

      {/* Hero */}
      <div className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 via-transparent to-[#00AEEF]/5" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-red-400 bg-red-500/10 border border-red-500/20 rounded-full px-3 py-1 mb-6">
            <Trash2 className="w-3.5 h-3.5" />
            Account Deletion
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Delete Your Account
          </h1>
          <p className="text-slate-400 text-base max-w-2xl leading-relaxed">
            We respect your right to control your data. This page explains how to delete your
            ChatApp+ account and what happens when you do.
          </p>
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="max-w-3xl mx-auto space-y-14">

          {/* How to Delete */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#00AEEF]/10 border border-[#00AEEF]/20 flex items-center justify-center">
                <Smartphone className="w-5 h-5 text-[#00AEEF]" />
              </div>
              <h2 className="text-2xl font-bold text-white">How to Delete Your Account</h2>
            </div>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Follow these simple steps to request account deletion from within the ChatApp+ app:
            </p>
            <div className="space-y-4">
              {[
                {
                  step: '1',
                  title: 'Open ChatApp+',
                  detail: 'Launch the ChatApp+ application on your device.',
                },
                {
                  step: '2',
                  title: 'Go to Settings',
                  detail: 'Tap on the Settings icon from the main screen or navigation menu.',
                },
                {
                  step: '3',
                  title: 'Select "Delete Account"',
                  detail: 'Scroll down in Settings and tap on the "Delete Account" option.',
                },
                {
                  step: '4',
                  title: 'Confirm Deletion',
                  detail: 'You will be asked to confirm your decision. Once confirmed, your account deletion request will be submitted.',
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 p-5 rounded-2xl bg-slate-900/50 border border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-[#00AEEF]/10 border border-[#00AEEF]/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-[#00AEEF]">{item.step}</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">{item.title}</p>
                    <p className="text-sm text-slate-400 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 30-Day Retention */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                <Clock className="w-5 h-5 text-amber-400" />
              </div>
              <h2 className="text-2xl font-bold text-white">30-Day Deletion Period</h2>
            </div>
            <div className="p-6 rounded-2xl bg-amber-500/5 border border-amber-500/20">
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                Once you request account deletion, we begin a <span className="text-amber-400 font-semibold">30-day processing period</span>.
                During this time:
              </p>
              <ul className="space-y-3">
                {[
                  'Your account will be deactivated immediately and will not be visible to other users.',
                  'You will not be able to send or receive messages during this period.',
                  'Within 30 days, all your data will be permanently deleted from our servers.',
                  'If you change your mind, you can contact us within the 30-day window to cancel the deletion request.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0 mt-1.5" />
                    <span className="text-sm text-slate-400 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* What Data is Deleted */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <Trash2 className="w-5 h-5 text-red-400" />
              </div>
              <h2 className="text-2xl font-bold text-white">What Data is Deleted</h2>
            </div>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              After the 30-day period, the following data will be permanently removed from our servers:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Phone number and account credentials',
                'Profile information (name, photo, status)',
                'All messages and chat history',
                'Contact lists and synced contacts',
                'Chat pictures and media files',
                'Stories and shared content',
                'Push notification tokens',
                'Usage data and activity logs',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-red-400 flex-shrink-0" />
                  <span className="text-sm text-slate-400">{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Important Notes */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
              </div>
              <h2 className="text-2xl font-bold text-white">Important Information</h2>
            </div>
            <div className="space-y-3">
              {[
                {
                  title: 'Irreversible After 30 Days',
                  detail: 'Once the 30-day period ends, account deletion is permanent and cannot be undone. You will need to create a new account to use ChatApp+ again.',
                },
                {
                  title: 'Group Chats',
                  detail: 'Messages you sent in group conversations may still be visible to other group members, but your profile will show as "Deleted Account".',
                },
                {
                  title: 'Backup Your Data',
                  detail: 'We recommend saving any important messages or media before requesting account deletion, as recovery is not possible after the process is complete.',
                },
                {
                  title: 'Re-registration',
                  detail: 'After your account is fully deleted, you may register again using the same phone number to create a fresh account.',
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-3 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <span className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0 mt-1.5" />
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">{item.title}</p>
                    <p className="text-sm text-slate-400 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Data Protection */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#00AEEF]/10 border border-[#00AEEF]/20 flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#00AEEF]" />
              </div>
              <h2 className="text-2xl font-bold text-white">Our Commitment</h2>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#00AEEF]/10 to-[#0077B6]/10 border border-[#00AEEF]/20">
              <p className="text-sm text-slate-300 leading-relaxed">
                At ChatApp+, we take your privacy seriously. When you delete your account, we ensure
                that all your personal information is permanently removed from our servers within the
                30-day processing period. We do not retain any identifiable data after deletion is complete.
                For more details, please read our{' '}
                <Link href="/privacy-policy" className="text-[#00AEEF] hover:underline">
                  Privacy Policy
                </Link>.
              </p>
            </div>
          </section>

          {/* Contact */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#00AEEF]/10 border border-[#00AEEF]/20 flex items-center justify-center">
                <Mail className="w-5 h-5 text-[#00AEEF]" />
              </div>
              <h2 className="text-2xl font-bold text-white">Need Help?</h2>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#00AEEF]/10 to-[#0077B6]/10 border border-[#00AEEF]/20 space-y-4">
              <p className="text-sm text-slate-300 leading-relaxed">
                If you have any questions about account deletion or need assistance, contact us:
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#00AEEF] flex-shrink-0" />
                  <a href="mailto:support@chatapplus.com" className="text-sm text-[#00AEEF] hover:underline">
                    support@chatapplus.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#00AEEF] flex-shrink-0" />
                  <a href="mailto:contact@chatapplus.com" className="text-sm text-[#00AEEF] hover:underline">
                    contact@chatapplus.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#00AEEF] flex-shrink-0" />
                  <a href="mailto:admin@chatapplus.com" className="text-sm text-[#00AEEF] hover:underline">
                    admin@chatapplus.com
                  </a>
                </div>
              </div>
              <div className="pt-2">
                <p className="text-xs text-slate-500">
                  Response Time: Within 48 hours &bull; Subject Line: Account Deletion Inquiry
                </p>
              </div>
            </div>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} ChatApp+. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="text-xs text-slate-500 hover:text-[#00AEEF] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-slate-500 hover:text-[#00AEEF] transition-colors">
              Terms of Service
            </Link>
            <Link href="/" className="text-xs text-slate-500 hover:text-[#00AEEF] transition-colors">
              Home
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
