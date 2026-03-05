'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import {
  Flame, Star, Heart, Gem, Trophy, Zap, Upload, Brain,
  ChevronRight, Check, BookOpen, Target, Sparkles, Users,
  ArrowRight, Crown, Shield, Lock, X, Mail, User,
} from 'lucide-react';

// ── Animated counter ──────────────────────────────────────────────────────────
function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (target === 0) return;
    const step = target / 60;
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, 16);
    return () => clearInterval(timer);
  }, [target]);
  return <>{count.toLocaleString()}{suffix}</>;
}

// ── Demo Request Modal ─────────────────────────────────────────────────────────
function DemoModal({ onClose, spotsLeft, onSpotsClaimed }: { onClose: () => void; spotsLeft: number; onSpotsClaimed: (newSpotsLeft: number) => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [currentSpotsLeft, setCurrentSpotsLeft] = useState(spotsLeft);
  const [result, setResult] = useState<{ success: boolean; message: string; is_founder?: boolean; spots_left?: number } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch(`https://fenrzwkpoprenscanlhb.supabase.co/functions/v1/request-demo`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim() }),
      });
      const data = await res.json();
      if (res.ok) {
        const newSpotsLeft = data.spots_left ?? 0;
        setCurrentSpotsLeft(newSpotsLeft);
        onSpotsClaimed(newSpotsLeft);
        setResult({ success: true, message: data.message, is_founder: data.is_founder, spots_left: newSpotsLeft });
      } else {
        setResult({ success: false, message: data.error || 'Something went wrong. Please try again.' });
      }
    } catch {
      setResult({ success: false, message: 'Network error. Please check your connection and try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-3xl border-2 border-gray-200 shadow-2xl w-full max-w-md overflow-hidden" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-navy px-6 py-5 relative">
          <button onClick={onClose} className="absolute right-4 top-4 text-white/60 hover:text-white transition-colors">
            <X className="w-5 h-5" strokeWidth={2.5} />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-5 h-5 text-warning" fill="currentColor" />
            <span className="text-white/80 text-xs font-black uppercase tracking-widest">Founding Member Access</span>
          </div>
          <h2 className="text-2xl font-black text-white leading-tight">Request Early Access</h2>
          <p className="text-white/70 text-sm font-medium mt-1">
            First 10 people get <span className="text-warning font-black">lifetime access</span> when Zenix launches paid plans.
          </p>
        </div>

        {/* Spots indicator */}
        <div className="px-6 pt-5">
          <div className="bg-warning/10 border-2 border-warning/30 rounded-2xl px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-warning" fill="currentColor" />
              <span className="font-black text-warning text-sm">Founding Spots</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex gap-1">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className={`w-3 h-3 rounded-full transition-colors duration-300 ${i < (10 - currentSpotsLeft) ? 'bg-warning' : 'bg-warning/20'}`} />
                ))}
              </div>
              <span className="font-black text-warning text-sm">{currentSpotsLeft}/10 left</span>
            </div>
          </div>
        </div>

        {/* Form or Success */}
        <div className="px-6 pb-6 pt-4">
          {result?.success ? (
            <div className="text-center py-4">
              <div className={`w-16 h-16 ${result.is_founder ? 'bg-warning' : 'bg-success'} rounded-3xl flex items-center justify-center mx-auto mb-4`}>
                {result.is_founder ? <Crown className="w-8 h-8 text-white" fill="currentColor" /> : <Check className="w-8 h-8 text-white" strokeWidth={3} />}
              </div>
              <h3 className="text-xl font-black text-text-primary mb-2">
                {result.is_founder ? "You're a Founding Member!" : "You're on the list!"}
              </h3>
              <p className="text-text-secondary font-medium text-sm leading-relaxed mb-5">{result.message}</p>
              {result.spots_left !== undefined && result.spots_left > 0 && (
                <p className="text-xs font-bold text-text-secondary">
                  {result.spots_left} founding {result.spots_left === 1 ? 'spot' : 'spots'} remaining
                </p>
              )}
              <button onClick={onClose}
                className="mt-4 bg-primary text-white font-black px-8 py-3 rounded-2xl hover:brightness-110 transition-all border-b-4 border-sky-600">
                CLOSE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {result && !result.success && (
                <div className="bg-error/10 border-2 border-error/30 rounded-2xl px-4 py-3 flex items-center gap-2">
                  <X className="w-4 h-4 text-error shrink-0" strokeWidth={2.5} />
                  <p className="text-error text-sm font-bold">{result.message}</p>
                </div>
              )}
              <div>
                <label className="block text-xs font-black text-text-secondary uppercase tracking-widest mb-2">Your Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" strokeWidth={2} />
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="John Smith"
                    required
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-2 border-gray-200 focus:border-primary focus:outline-none font-bold text-text-primary placeholder:text-gray-300 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-black text-text-secondary uppercase tracking-widest mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" strokeWidth={2} />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    required
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-2 border-gray-200 focus:border-primary focus:outline-none font-bold text-text-primary placeholder:text-gray-300 transition-colors"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={submitting || !name.trim() || !email.trim()}
                className="w-full bg-warning disabled:bg-gray-200 disabled:text-gray-400 text-white font-black py-4 rounded-2xl hover:brightness-110 transition-all border-b-4 border-amber-600 disabled:border-gray-300 flex items-center justify-center gap-2 text-base"
              >
                {submitting ? (
                  <><span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />CLAIMING SPOT...</>
                ) : (
                  <><Crown className="w-5 h-5" fill="currentColor" />CLAIM MY FOUNDING SPOT</>
                )}
              </button>
              <p className="text-center text-xs text-text-secondary font-bold">
                No spam, ever. We'll only contact you when Zenix launches.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Mock lesson card ──────────────────────────────────────────────────────────
function MockLessonCard() {
  const [selected, setSelected] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const choices = ['Photosynthesis', 'Respiration', 'Fermentation', 'Transpiration'];
  const correct = 0;

  const handleCheck = () => {
    if (selected !== null) setConfirmed(true);
  };

  return (
    <div className="bg-white rounded-3xl border-2 border-gray-200 shadow-xl overflow-hidden w-full max-w-sm">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-navy px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {[1, 2, 3].map(i => (
            <Heart key={i} className="w-5 h-5" fill={i <= 3 ? '#EF4444' : 'none'} stroke={i <= 3 ? '#EF4444' : '#999'} strokeWidth={2} />
          ))}
        </div>
        <div className="flex-1 mx-4 h-2 bg-white/30 rounded-full overflow-hidden">
          <div className="h-full bg-white rounded-full w-2/5" />
        </div>
        <div className="flex items-center gap-1 text-white text-xs font-black">
          <Flame className="w-4 h-4 text-warning" fill="currentColor" />
          7
        </div>
      </div>

      {/* Question */}
      <div className="px-5 pt-5 pb-4">
        <p className="text-xs font-black text-text-secondary uppercase tracking-widest mb-3">Choose the correct answer</p>
        <h3 className="text-base font-bold text-text-primary leading-snug mb-4">
          Which process do plants use to convert sunlight into food?
        </h3>

        <div className="space-y-2">
          {choices.map((c, i) => (
            <button
              key={i}
              onClick={() => { if (!confirmed) setSelected(i); }}
              className={`w-full text-left px-4 py-3 rounded-2xl border-2 font-bold text-sm transition-all ${
                confirmed
                  ? i === correct ? 'border-success bg-success/10 text-success'
                    : i === selected && i !== correct ? 'border-error bg-error/10 text-error'
                    : 'border-gray-200 text-gray-400'
                  : selected === i ? 'border-primary bg-primary/10 text-primary scale-[1.01]'
                  : 'border-gray-200 text-text-primary hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${
                  confirmed
                    ? i === correct ? 'bg-success text-white'
                      : i === selected ? 'bg-error text-white'
                      : 'bg-gray-200 text-gray-400'
                    : selected === i ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400'
                }`}>
                  {['A','B','C','D'][i]}
                </span>
                {c}
                {confirmed && i === correct && <Check className="w-4 h-4 text-success ml-auto" strokeWidth={3} />}
              </div>
            </button>
          ))}
        </div>

        {confirmed ? (
          <div className="mt-3 bg-success/10 border-2 border-success/30 rounded-2xl px-4 py-3 flex items-center gap-2">
            <Check className="w-5 h-5 text-success shrink-0" strokeWidth={3} />
            <p className="text-success text-sm font-bold">Great job! +20 XP</p>
            <Star className="w-4 h-4 text-warning ml-auto" fill="currentColor" />
          </div>
        ) : (
          <button
            onClick={handleCheck}
            disabled={selected === null}
            className="mt-3 w-full bg-primary disabled:bg-gray-200 disabled:text-gray-400 text-white font-black py-3 rounded-2xl transition-all hover:brightness-110 disabled:cursor-not-allowed text-sm"
          >
            CHECK
          </button>
        )}
      </div>
    </div>
  );
}

// ── Feature card ──────────────────────────────────────────────────────────────
function FeatureCard({ icon: Icon, color, title, desc }: { icon: any; color: string; title: string; desc: string }) {
  return (
    <div className="bg-white rounded-3xl border-2 border-gray-100 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
      <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <Icon className="w-7 h-7 text-white" strokeWidth={2} />
      </div>
      <h3 className="text-lg font-black text-text-primary mb-2">{title}</h3>
      <p className="text-text-secondary text-sm leading-relaxed font-medium">{desc}</p>
    </div>
  );
}

// ── League badge ──────────────────────────────────────────────────────────────
function LeagueBadge({ name, color, bg, icon }: { name: string; color: string; bg: string; icon: string }) {
  return (
    <div className={`${bg} border-2 border-current rounded-2xl px-4 py-3 flex items-center gap-2 hover:scale-105 transition-transform`} style={{ borderColor: color }}>
      <span className="text-2xl">{icon}</span>
      <span className="font-black text-sm" style={{ color }}>{name}</span>
    </div>
  );
}

// ── Step card ─────────────────────────────────────────────────────────────────
function StepCard({ num, title, desc, color }: { num: string; title: string; desc: string; color: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className={`w-16 h-16 ${color} rounded-3xl flex items-center justify-center text-white text-2xl font-black mb-4 shadow-lg`}>
        {num}
      </div>
      <h3 className="text-lg font-black text-text-primary mb-2">{title}</h3>
      <p className="text-text-secondary text-sm leading-relaxed font-medium max-w-[200px]">{desc}</p>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [stats, setStats] = useState({ users: 0, lessons_completed: 0, courses_created: 0, demo_requests: 0 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    fetch(`https://fenrzwkpoprenscanlhb.supabase.co/functions/v1/get-public-stats`)
      .then(r => r.json())
      .then(d => { if (d && typeof d.users === 'number') setStats(d); })
      .catch(() => {});
  }, []);

  const spotsLeft = Math.max(0, 10 - stats.demo_requests);
  const openDemo = () => setDemoOpen(true);

  return (
    <div className="min-h-screen bg-white font-sans overflow-x-hidden">

      {demoOpen && (
        <DemoModal
          onClose={() => setDemoOpen(false)}
          spotsLeft={spotsLeft}
          onSpotsClaimed={(n) => setStats(s => ({ ...s, demo_requests: 10 - n }))}
        />
      )}

      {/* ── Sticky Header ── */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white border-b-2 border-gray-200 shadow-sm' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Image src="/zenixlogo.png" alt="Zenix" width={96} height={96} className="w-20 h-20 object-contain" />
          <nav className="hidden md:flex items-center gap-8">
            {['Features', 'How It Works', 'Leagues'].map(item => (
              <a key={item} href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                className={`font-bold text-sm transition-colors hover:text-primary ${scrolled ? 'text-text-secondary' : 'text-white/80'}`}>
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={openDemo}
              className="bg-warning text-white font-black text-sm px-5 py-2.5 rounded-2xl hover:brightness-110 transition-all shadow-md border-b-4 border-amber-600 flex items-center gap-1.5">
              <Crown className="w-4 h-4" fill="currentColor" />
              REQUEST DEMO
            </button>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #1E3A8A 60%, #0F172A 100%)' }}>

        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -left-32 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/3 w-64 h-64 bg-warning/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 grid lg:grid-cols-2 gap-12 items-center w-full">

          {/* Left */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-warning" fill="currentColor" />
              <span className="text-white/90 text-sm font-bold">AI-Powered Learning Platform</span>
            </div>

            <h1 className="text-5xl md:text-6xl xl:text-7xl font-black text-white leading-[1.05] mb-6">
              Learn anything.{' '}
              <span className="text-transparent" style={{ WebkitTextStroke: '2px #7DD3FC' }}>
                Level up.
              </span>{' '}
              <span className="text-warning">Win.</span>
            </h1>

            <p className="text-xl text-white/75 mb-8 max-w-lg leading-relaxed font-medium">
              Upload your study materials and Zenix turns them into bite-sized, gamified lessons. Earn XP, build streaks, and compete with friends — just like Duolingo, but for <strong className="text-white">any subject you choose.</strong>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button onClick={openDemo}
                className="bg-warning text-white font-black text-lg px-8 py-4 rounded-2xl hover:brightness-110 transition-all shadow-lg shadow-warning/30 border-b-4 border-amber-600 flex items-center justify-center gap-2 group">
                <Crown className="w-5 h-5" fill="currentColor" />
                REQUEST DEMO
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={3} />
              </button>
              <a href="#how-it-works"
                className="bg-white/15 border-2 border-white/30 text-white font-black text-lg px-8 py-4 rounded-2xl hover:bg-white/25 transition-all flex items-center justify-center gap-2">
                <BookOpen className="w-5 h-5" strokeWidth={2} />
                SEE HOW IT WORKS
              </a>
            </div>

            {/* Trust signals */}
            <div className="flex items-center gap-6 flex-wrap">
              {[
                { icon: '👑', text: `${spotsLeft} founding spots left` },
                { icon: '✓', text: 'Lifetime access for first 10' },
                { icon: '✓', text: 'Any subject, any level' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 text-white/70 text-sm font-bold">
                  <span className="text-warning font-black">{icon}</span>
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Right — Floating UI */}
          <div className="relative flex items-center justify-center lg:justify-end">
            {/* Mascot */}
            <div className="relative z-10">
              <Image src="/zenixlogo.png" alt="Zenix mascot" width={420} height={420}
                className="w-72 h-72 lg:w-96 lg:h-96 object-contain drop-shadow-2xl" priority />
            </div>

            {/* Floating XP badge */}
            <div className="absolute top-4 -left-4 bg-warning text-white font-black px-4 py-2.5 rounded-2xl shadow-lg border-b-4 border-amber-600 flex items-center gap-2 animate-bounce"
              style={{ animationDuration: '2s' }}>
              <Star className="w-5 h-5" fill="currentColor" />
              +25 XP
            </div>

            {/* Floating streak badge */}
            <div className="absolute bottom-16 -left-6 bg-white rounded-2xl shadow-xl border-2 border-gray-100 px-4 py-3 flex items-center gap-2">
              <Flame className="w-6 h-6 text-warning" fill="currentColor" />
              <div>
                <p className="font-black text-text-primary text-sm leading-none">14 Day Streak!</p>
                <p className="text-text-secondary text-xs font-bold">Keep going!</p>
              </div>
            </div>

            {/* Floating hearts */}
            <div className="absolute top-16 -right-2 bg-white rounded-2xl shadow-xl border-2 border-gray-100 px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1">
                {[1,2,3,4,5].map(i => (
                  <Heart key={i} className="w-5 h-5" fill="#EF4444" stroke="#EF4444" strokeWidth={2} />
                ))}
              </div>
              <span className="text-xs font-black text-text-secondary ml-1">Full hearts!</span>
            </div>

            {/* Floating gem badge */}
            <div className="absolute bottom-4 -right-4 bg-primary text-white font-black px-4 py-2.5 rounded-2xl shadow-lg border-b-4 border-sky-700 flex items-center gap-2">
              <Gem className="w-5 h-5" fill="currentColor" />
              +10 Gems
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 80L60 66.7C120 53.3 240 26.7 360 20C480 13.3 600 26.7 720 33.3C840 40 960 40 1080 36.7C1200 33.3 1320 26.7 1380 23.3L1440 20V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-white py-10 border-b-2 border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: stats.users, suffix: '+', label: 'Active Learners', color: 'text-primary', icon: Users },
              { value: stats.lessons_completed, suffix: '+', label: 'Lessons Completed', color: 'text-success', icon: BookOpen },
              { value: stats.courses_created, suffix: '+', label: 'Courses Created', color: 'text-warning', icon: Brain },
              { value: 10 - spotsLeft, suffix: '/10', label: 'Founding Spots Claimed', color: 'text-error', icon: Crown },
            ].map(({ value, suffix, label, color, icon: Icon }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <Icon className={`w-6 h-6 ${color}`} strokeWidth={2} />
                <p className={`text-3xl md:text-4xl font-black ${color}`}>
                  <Counter target={value} suffix={suffix} />
                </p>
                <p className="text-text-secondary font-bold text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-24 bg-bg-secondary">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
              <Zap className="w-4 h-4 text-primary" fill="currentColor" />
              <span className="text-primary font-black text-sm">PACKED WITH FEATURES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-text-primary mb-4">
              Everything you need to master<br />
              <span className="text-primary">any subject</span>
            </h2>
            <p className="text-text-secondary text-lg font-medium max-w-2xl mx-auto">
              From AI-powered course generation to real-time leaderboards, Zenix has every tool you need to make learning stick.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard icon={Upload} color="bg-primary" title="Upload Anything"
              desc="PDF, DOCX, or paste text — our AI instantly analyzes your content and builds a complete learning path." />
            <FeatureCard icon={Brain} color="bg-navy" title="AI-Generated Lessons"
              desc="GPT-4 powered questions, explanations, and difficulty progression tailored to your exact material." />
            <FeatureCard icon={Flame} color="bg-warning" title="Daily Streaks"
              desc="Build momentum with daily streak tracking. Miss a day? Use a streak freeze to keep your fire alive." />
            <FeatureCard icon={Trophy} color="bg-success" title="League Competitions"
              desc="Compete in Bronze, Silver, Gold, Sapphire, and Diamond leagues. Rise through the ranks weekly." />
            <FeatureCard icon={Users} color="bg-error" title="Challenge Friends"
              desc="Send head-to-head lesson challenges to friends. See who scores higher and earn bonus XP." />
            <FeatureCard icon={Target} color="bg-purple-500" title="Practice Modes"
              desc="Quick drills, course focus, and weak-spot targeting — train smarter, not longer." />
          </div>
        </div>
      </section>

      {/* ── Feature 1: Interactive Lesson ── */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — Mock lesson */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              <MockLessonCard />
              {/* Decorative rings */}
              <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full rounded-3xl bg-primary/10 border-2 border-primary/20" />
              <div className="absolute -z-20 -bottom-8 -right-8 w-full h-full rounded-3xl bg-primary/5 border-2 border-primary/10" />
            </div>
          </div>

          {/* Right */}
          <div>
            <div className="inline-flex items-center gap-2 bg-success/10 rounded-full px-4 py-2 mb-4">
              <Check className="w-4 h-4 text-success" strokeWidth={3} />
              <span className="text-success font-black text-sm">INTERACTIVE LEARNING</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-text-primary mb-4 leading-tight">
              Real questions,<br />
              <span className="text-primary">real progress</span>
            </h2>
            <p className="text-text-secondary text-lg font-medium mb-8 leading-relaxed">
              Every lesson is packed with 10+ multiple choice questions, instant feedback, and detailed explanations — all generated from <em>your</em> study material.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { icon: Star, color: 'text-warning bg-warning/10', text: 'Earn 20–25 XP per completed lesson' },
                { icon: Brain, color: 'text-primary bg-primary/10', text: 'Challenge review for tricky questions' },
                { icon: Flame, color: 'text-error bg-error/10', text: 'Streak bonus for perfect answers' },
              ].map(({ icon: Icon, color, text }) => (
                <div key={text} className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${color}`}>
                    <Icon className="w-5 h-5" strokeWidth={2} />
                  </div>
                  <p className="text-text-primary font-bold">{text}</p>
                </div>
              ))}
            </div>

            <button onClick={openDemo}
              className="inline-flex items-center gap-2 bg-primary text-white font-black px-7 py-3.5 rounded-2xl hover:brightness-110 transition-all border-b-4 border-sky-600 group">
              REQUEST DEMO
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={3} />
            </button>
          </div>
        </div>
      </section>

      {/* ── Feature 2: Gamification ── */}
      <section className="py-24 bg-bg-secondary overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 bg-warning/10 rounded-full px-4 py-2 mb-4">
              <Flame className="w-4 h-4 text-warning" fill="currentColor" />
              <span className="text-warning font-black text-sm">GAMIFIED FROM DAY ONE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-text-primary mb-4 leading-tight">
              Learning that feels<br />
              <span className="text-warning">like a game</span>
            </h2>
            <p className="text-text-secondary text-lg font-medium mb-8 leading-relaxed">
              XP, gems, streaks, hearts, leagues, quests — every feature is designed to keep you coming back and pushing further.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Star, bg: 'bg-warning/10', border: 'border-warning/30', color: 'text-warning', label: 'XP Points', desc: 'Earn by completing lessons' },
                { icon: Gem, bg: 'bg-primary/10', border: 'border-primary/30', color: 'text-primary', label: 'Gems', desc: 'Spend in the shop' },
                { icon: Flame, bg: 'bg-error/10', border: 'border-error/30', color: 'text-error', label: 'Streaks', desc: 'Learn daily, grow stronger' },
                { icon: Crown, bg: 'bg-purple-100', border: 'border-purple-300', color: 'text-purple-600', label: 'Daily Quests', desc: 'Bonus goals every day' },
              ].map(({ icon: Icon, bg, border, color, label, desc }) => (
                <div key={label} className={`${bg} border-2 ${border} rounded-2xl p-4`}>
                  <Icon className={`w-6 h-6 ${color} mb-2`} fill="currentColor" strokeWidth={1.5} />
                  <p className="font-black text-text-primary text-sm">{label}</p>
                  <p className="text-text-secondary text-xs font-medium mt-0.5">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Stats visual */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="bg-white rounded-3xl border-2 border-gray-200 shadow-xl p-6 w-full max-w-sm">
              {/* Profile */}
              <div className="flex items-center gap-3 mb-5 pb-5 border-b-2 border-gray-100">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-navy rounded-2xl flex items-center justify-center text-white text-xl font-black">A</div>
                <div>
                  <p className="font-black text-text-primary">Alex Chen</p>
                  <p className="text-text-secondary text-xs font-bold">Diamond League · Rank #3</p>
                </div>
                <div className="ml-auto flex items-center gap-1 bg-warning/10 px-3 py-1.5 rounded-xl">
                  <Flame className="w-4 h-4 text-warning" fill="currentColor" />
                  <span className="font-black text-warning text-sm">21</span>
                </div>
              </div>

              {/* XP Bar */}
              <div className="mb-4">
                <div className="flex justify-between mb-1.5">
                  <p className="text-xs font-black text-text-secondary">LEVEL 8</p>
                  <p className="text-xs font-bold text-text-secondary">2,450 / 3,000 XP</p>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-navy rounded-full" style={{ width: '82%' }} />
                </div>
              </div>

              {/* Weekly XP */}
              <div className="mb-5">
                <p className="text-xs font-black text-text-secondary mb-2.5">THIS WEEK</p>
                <div className="flex items-end gap-1.5 h-14">
                  {[30, 60, 45, 90, 75, 55, 100].map((h, i) => {
                    const days = ['M','T','W','T','F','S','S'];
                    const isToday = i === 6;
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                        <div className={`w-full rounded-t-sm ${isToday ? 'bg-primary' : h > 0 ? 'bg-primary/30' : 'bg-gray-100'}`}
                          style={{ height: `${h}%` }} />
                        <span className={`text-[9px] font-bold ${isToday ? 'text-primary' : 'text-gray-400'}`}>{days[i]}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon: Star, color: 'text-warning', val: '2,450', label: 'Total XP' },
                  { icon: Gem, color: 'text-primary', val: '340', label: 'Gems' },
                  { icon: Trophy, color: 'text-success', val: '#3', label: 'League' },
                ].map(({ icon: Icon, color, val, label }) => (
                  <div key={label} className="bg-bg-secondary rounded-2xl p-2.5 text-center">
                    <Icon className={`w-4 h-4 ${color} mx-auto mb-1`} fill="currentColor" strokeWidth={1.5} />
                    <p className="font-black text-text-primary text-sm leading-none">{val}</p>
                    <p className="text-text-secondary text-[10px] font-bold mt-0.5">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-navy/10 rounded-full px-4 py-2 mb-4">
              <BookOpen className="w-4 h-4 text-navy" strokeWidth={2} />
              <span className="text-navy font-black text-sm">HOW IT WORKS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-text-primary mb-4">
              From notes to lessons<br />in <span className="text-primary">3 simple steps</span>
            </h2>
          </div>

          <div className="relative">
            {/* Connector line */}
            <div className="absolute top-8 left-1/6 right-1/6 h-0.5 bg-gray-200 hidden md:block" />

            <div className="grid md:grid-cols-3 gap-10">
              <StepCard num="1" color="bg-primary" title="Upload Your Material"
                desc="Drag in any PDF, Word doc, or paste text. Zenix reads everything." />
              <StepCard num="2" color="bg-warning" title="AI Builds Your Course"
                desc="GPT-4 generates 10+ questions per lesson with explanations in seconds." />
              <StepCard num="3" color="bg-success" title="Learn & Level Up"
                desc="Complete lessons, earn XP, climb the leaderboard, and master your subject." />
            </div>
          </div>

          <div className="mt-14 text-center">
            <button onClick={openDemo}
              className="inline-flex items-center gap-2 bg-primary text-white font-black text-lg px-10 py-4 rounded-2xl hover:brightness-110 transition-all border-b-4 border-sky-600 shadow-lg shadow-primary/25 group">
              <Crown className="w-5 h-5" fill="currentColor" />
              REQUEST EARLY ACCESS
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={3} />
            </button>
            <p className="text-text-secondary text-sm font-bold mt-4">First 10 requestors get lifetime access · No credit card needed</p>
          </div>
        </div>
      </section>

      {/* ── Leagues ── */}
      <section id="leagues" className="py-24 bg-bg-secondary">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-warning/10 rounded-full px-4 py-2 mb-4">
              <Trophy className="w-4 h-4 text-warning" strokeWidth={2} />
              <span className="text-warning font-black text-sm">COMPETITIVE LEAGUES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-text-primary mb-4">
              Rise through the ranks.<br />
              <span className="text-warning">Claim your throne.</span>
            </h2>
            <p className="text-text-secondary text-lg font-medium max-w-xl mx-auto">
              Compete in weekly leagues. Top performers advance. Study more, rank higher, unlock better rewards.
            </p>
          </div>

          {/* League tiers */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <LeagueBadge name="Bronze" color="#CD7F32" bg="bg-amber-50" icon="🥉" />
            <LeagueBadge name="Silver" color="#888" bg="bg-gray-50" icon="🥈" />
            <LeagueBadge name="Gold" color="#B7950B" bg="bg-yellow-50" icon="🥇" />
            <LeagueBadge name="Sapphire" color="#0F52BA" bg="bg-blue-50" icon="💎" />
            <LeagueBadge name="Diamond" color="#00BCD4" bg="bg-cyan-50" icon="💠" />
          </div>

          {/* Podium mockup */}
          <div className="bg-white rounded-3xl border-2 border-gray-200 shadow-lg p-6 max-w-xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <p className="font-black text-text-primary text-sm">Gold League • Week 9</p>
              <span className="bg-warning/10 text-warning text-xs font-black px-3 py-1 rounded-full">LIVE</span>
            </div>
            {[
              { rank: 1, name: 'Sofia R.', xp: 3840, medal: '🥇', color: 'text-warning' },
              { rank: 2, name: 'James K.', xp: 3210, medal: '🥈', color: 'text-gray-500' },
              { rank: 3, name: 'Mei L.', xp: 2980, medal: '🥉', color: 'text-amber-700' },
              { rank: 4, name: 'You', xp: 2450, medal: '4', color: 'text-primary', isYou: true },
              { rank: 5, name: 'Arjun S.', xp: 2100, medal: '5', color: 'text-text-secondary' },
            ].map(({ rank, name, xp, medal, color, isYou }) => (
              <div key={rank}
                className={`flex items-center gap-4 py-3 px-4 rounded-2xl mb-1.5 transition-all ${isYou ? 'bg-primary/10 border-2 border-primary/30' : 'hover:bg-gray-50'}`}>
                <span className="text-lg w-6 text-center">{medal.length === 1 && !['1','2','3','4','5'].includes(medal) ? medal : rank <= 3 ? medal : rank}</span>
                <div className="w-8 h-8 bg-gradient-to-br from-primary/40 to-navy/40 rounded-xl flex items-center justify-center text-xs font-black text-white">
                  {name[0]}
                </div>
                <p className={`font-black text-sm flex-1 ${isYou ? 'text-primary' : 'text-text-primary'}`}>
                  {name} {isYou && <span className="text-xs font-bold">(You)</span>}
                </p>
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-warning" fill="currentColor" />
                  <span className={`font-black text-sm ${color}`}>{xp.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Subjects strip ── */}
      <section className="py-16 bg-white border-y-2 border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center mb-8">
          <p className="text-text-secondary font-black text-sm uppercase tracking-widest">WHAT ARE PEOPLE LEARNING ON ZENIX?</p>
        </div>
        <div className="flex gap-3 flex-wrap justify-center px-6">
          {[
            { label: 'Biology', emoji: '🧬', color: 'bg-success/10 text-success border-success/30' },
            { label: 'Django Web Dev', emoji: '🐍', color: 'bg-primary/10 text-primary border-primary/30' },
            { label: 'Mathematics', emoji: '📐', color: 'bg-warning/10 text-warning border-warning/30' },
            { label: 'History', emoji: '🏛️', color: 'bg-error/10 text-error border-error/30' },
            { label: 'Spanish', emoji: '🇪🇸', color: 'bg-yellow-100 text-yellow-700 border-yellow-300' },
            { label: 'Machine Learning', emoji: '🤖', color: 'bg-purple-100 text-purple-600 border-purple-300' },
            { label: 'Finance', emoji: '📈', color: 'bg-emerald-100 text-emerald-600 border-emerald-300' },
            { label: 'Law', emoji: '⚖️', color: 'bg-gray-100 text-gray-600 border-gray-300' },
            { label: 'Medicine', emoji: '🩺', color: 'bg-red-100 text-red-600 border-red-300' },
            { label: 'Chemistry', emoji: '⚗️', color: 'bg-cyan-100 text-cyan-600 border-cyan-300' },
          ].map(({ label, emoji, color }) => (
            <div key={label} className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 font-bold text-sm ${color}`}>
              <span>{emoji}</span>
              {label}
            </div>
          ))}
        </div>
      </section>

      {/* ── Social Proof ── */}
      <section className="py-24 bg-bg-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-black text-text-primary mb-4">
              Learners love <span className="text-primary">Zenix</span>
            </h2>
            <div className="flex items-center justify-center gap-1 mb-3">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 text-warning" fill="currentColor" />)}
            </div>
            <p className="text-text-secondary font-bold">4.9 / 5 average rating</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Priya M.', role: 'Medical Student', avatar: 'P', color: 'from-red-400 to-pink-500',
                text: '"I used Zenix to study pharmacology and got a 94% on my exam. The AI generated questions were scarily accurate to what actually came up. Absolute lifesaver!"',
                streak: 28, xp: 4200,
              },
              {
                name: 'Daniel T.', role: 'Software Engineer', avatar: 'D', color: 'from-primary to-navy',
                text: '"I pasted in 3 chapters of a system design book and Zenix built 15 lessons instantly. The streak mechanic keeps me studying every morning before work."',
                streak: 45, xp: 7800,
              },
              {
                name: 'Amara O.', role: 'Law Student', avatar: 'A', color: 'from-success to-emerald-700',
                text: '"The league competitions are insane. I\'m studying constitutional law because I refuse to let my roommate outrank me. It actually works — I know this stuff now."',
                streak: 19, xp: 3100,
              },
            ].map(({ name, role, avatar, color, text, streak, xp }) => (
              <div key={name} className="bg-white rounded-3xl border-2 border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 text-warning" fill="currentColor" />)}
                </div>
                <p className="text-text-primary font-medium text-sm leading-relaxed mb-5 italic">{text}</p>
                <div className="flex items-center gap-3 pt-4 border-t-2 border-gray-100">
                  <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white font-black`}>
                    {avatar}
                  </div>
                  <div className="flex-1">
                    <p className="font-black text-text-primary text-sm">{name}</p>
                    <p className="text-text-secondary text-xs font-bold">{role}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-text-secondary">
                    <Flame className="w-3.5 h-3.5 text-warning" fill="currentColor" />
                    {streak}d
                    <Star className="w-3.5 h-3.5 text-warning ml-1" fill="currentColor" />
                    {xp.toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-24 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #1E3A8A 70%, #0F172A 100%)' }}>

        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-warning/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-warning" fill="currentColor" />
            <span className="text-white/90 text-sm font-bold">Start learning in under 60 seconds</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Your next level<br />
            <span className="text-warning">starts today.</span>
          </h2>

          <p className="text-xl text-white/75 mb-10 font-medium max-w-2xl mx-auto">
            Upload your first document and watch AI turn it into an interactive course. It's free, it's fast, and it's actually fun.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button onClick={openDemo}
              className="bg-warning text-white font-black text-xl px-10 py-5 rounded-2xl hover:brightness-110 transition-all border-b-4 border-amber-600 shadow-xl shadow-warning/30 flex items-center justify-center gap-2 group">
              <Crown className="w-6 h-6" fill="currentColor" />
              CLAIM YOUR FOUNDING SPOT
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" strokeWidth={3} />
            </button>
          </div>

          {spotsLeft > 0 && (
            <p className="text-white/70 font-bold text-sm mb-6">
              Only <span className="text-warning font-black">{spotsLeft}</span> founding {spotsLeft === 1 ? 'spot' : 'spots'} remaining
            </p>
          )}

          <div className="flex items-center justify-center gap-6 flex-wrap">
            {[
              { icon: Shield, text: 'No spam, ever' },
              { icon: Lock, text: 'Your data stays private' },
              { icon: Crown, text: 'Lifetime access for first 10' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-white/60 text-sm font-bold">
                <Icon className="w-4 h-4" strokeWidth={2} />
                {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-navy text-white py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <Image src="/zenixlogo.png" alt="Zenix" width={80} height={80} className="w-20 h-20 object-contain mb-3" />
              <p className="text-white/60 text-sm font-medium leading-relaxed max-w-xs">
                The fun, effective, AI-powered way to learn anything. Turn your study material into gamified lessons in seconds.
              </p>
              <div className="flex items-center gap-3 mt-5">
                {[
                  { bg: 'bg-warning', Icon: Star, label: 'XP' },
                  { bg: 'bg-error', Icon: Flame, label: 'Streak' },
                  { bg: 'bg-success', Icon: Trophy, label: 'League' },
                ].map(({ bg, Icon, label }) => (
                  <div key={label} className={`${bg} w-9 h-9 rounded-xl flex items-center justify-center`}>
                    <Icon className="w-4 h-4 text-white" fill="currentColor" strokeWidth={1.5} />
                  </div>
                ))}
              </div>
            </div>

            {/* Links */}
            <div>
              <p className="font-black text-sm text-white/40 uppercase tracking-widest mb-4">Product</p>
              <div className="space-y-3">
                {[
                  { label: 'Features', href: '#features' },
                  { label: 'How It Works', href: '#how-it-works' },
                  { label: 'Leagues', href: '#leagues' },
                ].map(({ label, href }) => (
                  <a key={label} href={href}
                    className="block text-white/60 text-sm font-bold hover:text-white transition-colors">
                    {label}
                  </a>
                ))}
                <button onClick={openDemo}
                  className="block text-white/60 text-sm font-bold hover:text-white transition-colors">
                  Request Demo
                </button>
              </div>
            </div>

            <div>
              <p className="font-black text-sm text-white/40 uppercase tracking-widest mb-4">Company</p>
              <div className="space-y-3">
                {['About', 'Blog', 'Privacy Policy', 'Terms of Service'].map(item => (
                  <button key={item}
                    className="block text-white/60 text-sm font-bold hover:text-white transition-colors">
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm font-bold">© 2026 Zenix. All rights reserved.</p>
            <div className="flex items-center gap-2 text-white/40 text-sm font-bold">
              <Sparkles className="w-4 h-4 text-warning" />
              Powered by AI · Built with ❤️ for learners
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
