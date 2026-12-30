import React from 'react';
import {
  CheckCircle2,
  Clock,
  Sparkles,
  Target,
  Users,
  Lightbulb,
  FileText,
  GraduationCap,
  Briefcase,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Compass,
} from 'lucide-react';

export default function CareerGuidanceScreen({ onStartBooking }) {
  const quickFeatures = [
    'Discuss your current situation',
    'Course and skill suggestions',
    'Career path recommendations',
    'Quick doubt clarification',
  ];

  const detailedFeatures = [
    'In-depth career discussion',
    'Personalized learning roadmap',
    'Course, skills and certification advice',
    'Job roles and market insights',
    'Interview and resume tips',
    'Direct Q&A with a mentor',
  ];

  const inclusions = [
    'Personalized career roadmap',
    'Course and domain recommendations',
    'Skill-level and coding gap assessment',
    'Targeted learning plan',
    'Job preparation guidance',
    'One-to-one career discussion',
  ];

  const handleBooking = (duration, price) => {
    if (typeof onStartBooking === 'function') {
      onStartBooking({ duration, price });
    }
  };

  const benefits = [
    {
      icon: Target,
      title: 'Career Roadmap',
      description: 'Find the right direction for your goals.',
      color: 'text-cyan-400',
      background: 'bg-cyan-400/10',
    },
    {
      icon: Users,
      title: 'Expert Guidance',
      description: 'Discuss your career questions one-to-one.',
      color: 'text-violet-400',
      background: 'bg-violet-400/10',
    },
    {
      icon: Lightbulb,
      title: 'Skill Recommendations',
      description: 'Identify skills relevant to your career.',
      color: 'text-amber-400',
      background: 'bg-amber-400/10',
    },
    {
      icon: FileText,
      title: 'Interview Preparation',
      description: 'Get advice on resumes and interviews.',
      color: 'text-emerald-400',
      background: 'bg-emerald-400/10',
    },
  ];

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-black font-sans text-white">

      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-80 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />

      {/* Premium Career Guidance Background Banner */}
      <section className="relative w-full overflow-hidden">
        <div className="relative h-[280px] overflow-hidden sm:h-[350px] lg:h-[420px]">

          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2000&q=90"
            alt="Students and professionals collaborating on career development"
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-105"
          />

          {/* Dark image overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-[#061329]/85 to-[#08051d]/70" />

          {/* Blue and cyan color overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#005BFF]/30 via-transparent to-[#00D4FF]/20" />

          <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-5 sm:px-8">

            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-cyan-300 backdrop-blur-md">
              <Sparkles size={15} />
              Vighnavi Academy
            </span>

            <h2 className="mt-5 max-w-3xl text-3xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              Shape Your Future.
              <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                Build Your Career.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-200 sm:text-lg">
              Discover your strengths, choose the right skills and get expert
              career guidance to move confidently towards your dreams.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              <div className="flex items-center gap-2 rounded-xl border border-cyan-300/30 bg-black/40 px-4 py-2 text-sm text-white backdrop-blur-md">
                <GraduationCap size={18} className="text-cyan-300" />
                Expert Mentorship
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-blue-300/30 bg-black/40 px-4 py-2 text-sm text-white backdrop-blur-md">
                <Target size={18} className="text-blue-300" />
                Career Planning
              </div>

            </div>
          </div>

          {/* Bottom gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black to-transparent" />

        </div>
      </section>

      {/* Existing page content */}
      <div className="relative mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

        {/* Hero section */}
        <section className="grid items-center gap-12 lg:grid-cols-2">

          <div className="space-y-6">

            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
              <Sparkles size={15} />
              One-to-One Career Mentorship
            </span>

            <h1 className="text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Career
              <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-blue-500 to-violet-500 bg-clip-text text-transparent">
                Guidance
              </span>
            </h1>

            <h2 className="max-w-xl text-xl font-bold leading-snug text-white sm:text-2xl">
              Plan Your Future with the Right Guidance
            </h2>

            <p className="max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
              Get personalized career guidance to choose the right skills,
              courses, career path, and job opportunities. Make confident
              decisions and take the next step towards your professional goals.
            </p>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

              {benefits.map(({ icon: Icon, title, background, color }) => (
                <div
                  key={title}
                  className="flex min-h-32 flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.035] p-3 text-center transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/[0.07]"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${background}`}
                  >
                    <Icon size={27} className={color} />
                  </div>

                  <p className="mt-3 text-xs font-semibold leading-5 text-gray-200 sm:text-sm">
                    {title}
                  </p>
                </div>
              ))}

            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-blue-400/20 bg-gradient-to-r from-blue-950/80 to-violet-950/60 p-5 sm:p-6">

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-cyan-300">
                <TrendingUp size={32} />
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-white sm:text-xl">
                  Invest in Guidance Today
                </h3>

                <p className="mt-1 text-sm leading-6 text-gray-400">
                  Build your skills. Shape your tomorrow.
                </p>
              </div>

            </div>
          </div>

          {/* Career illustration */}
          <div className="relative mx-auto w-full max-w-xl">

            <div className="relative flex min-h-[390px] flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#101b36] via-[#101126] to-[#21143b] p-6 shadow-2xl shadow-blue-950/40 sm:min-h-[470px] sm:p-10">

              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,210,255,0.12),transparent_60%)]" />

              <svg
                viewBox="0 0 440 390"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M25 360 C100 310 80 270 150 235 S230 160 280 150 S330 80 415 25"
                  stroke="#164eaa"
                  strokeWidth="48"
                  strokeLinecap="round"
                />

                <path
                  d="M25 360 C100 310 80 270 150 235 S230 160 280 150 S330 80 415 25"
                  stroke="#67e8f9"
                  strokeWidth="2"
                  strokeDasharray="8 10"
                  strokeLinecap="round"
                />
              </svg>

              <div className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full border border-cyan-300/30 bg-gradient-to-br from-blue-600 to-violet-700 text-white shadow-[0_0_60px_rgba(0,170,255,0.2)] sm:h-36 sm:w-36">
                <GraduationCap size={75} strokeWidth={1.5} />
              </div>

              <div className="relative z-10 mt-6 rounded-2xl border border-white/10 bg-black/60 px-6 py-5 text-center backdrop-blur-xl">

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                  Your Future Starts Here
                </p>

                <h3 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                  Discover Your Path
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  Make better decisions for your future.
                </p>

              </div>

              <div className="relative z-10 mt-6 grid w-full grid-cols-2 gap-3">

                {[
                  {
                    icon: Target,
                    text: 'Right Skills',
                    color: 'text-cyan-300',
                  },
                  {
                    icon: Briefcase,
                    text: 'Better Jobs',
                    color: 'text-violet-300',
                  },
                  {
                    icon: TrendingUp,
                    text: 'Career Growth',
                    color: 'text-emerald-300',
                  },
                  {
                    icon: Compass,
                    text: 'Clear Direction',
                    color: 'text-amber-300',
                  },
                ].map(({ icon: Icon, text, color }) => (
                  <div
                    key={text}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 p-3 backdrop-blur-md"
                  >
                    <Icon size={23} className={`shrink-0 ${color}`} />

                    <span className="text-xs font-bold text-gray-200 sm:text-sm">
                      {text}
                    </span>
                  </div>
                ))}

              </div>

              <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/20 bg-amber-300/10 text-amber-300">
                <Sparkles size={25} />
              </div>

            </div>

            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-xl border border-white/10 bg-[#111318] px-4 py-3 shadow-xl sm:left-8">

              <ShieldCheck size={28} className="shrink-0 text-emerald-400" />

              <div>
                <p className="text-sm font-bold text-white">
                  Personalized Support
                </p>

                <p className="text-xs text-gray-400">
                  Guidance for your goals
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Pricing section */}
        <section id="career-guidance-plans" className="scroll-mt-8">

          <div className="mx-auto mb-12 max-w-3xl text-center">

            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-cyan-300">
              <Clock size={15} />
              Choose Your Session
            </span>

            <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
              Your Career. Your Next Step.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
              Choose a session that fits your needs and get practical guidance
              for your professional journey.
            </p>

          </div>

          <div className="mx-auto grid max-w-5xl items-stretch gap-8 md:grid-cols-2">

            {/* 30-minute session */}
            <article className="group flex flex-col rounded-3xl border border-cyan-400/20 bg-[#0b0d12] p-6 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/60 hover:shadow-[0_15px_60px_rgba(0,180,255,0.09)] sm:p-8">

              <div className="mb-6 flex items-start justify-between">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                  <Clock size={34} />
                </div>

                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
                  Quick Clarity
                </span>

              </div>

              <h3 className="text-2xl font-black text-white">
                30-Minute Career Guidance
              </h3>

              <p className="mt-3 min-h-12 text-sm leading-6 text-gray-400">
                Quick, focused guidance to understand your options and decide
                your next career move.
              </p>

              <div className="my-6 rounded-2xl border border-cyan-400/10 bg-gradient-to-r from-cyan-950/50 to-blue-950/50 p-5">

                <div className="flex items-baseline gap-3">

                  <span className="text-5xl font-black tracking-tight text-cyan-300">
                    ₹49
                  </span>

                  <span className="text-sm text-gray-400">
                    / session
                  </span>

                </div>

                <p className="mt-2 text-sm font-medium text-cyan-200">
                  30 minutes of personalized guidance
                </p>

              </div>

              <ul className="flex-1 space-y-4 border-t border-white/10 pt-6">

                {quickFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm leading-5 text-gray-300"
                  >
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-cyan-400"
                    />

                    <span>{feature}</span>
                  </li>
                ))}

              </ul>

              <button
                type="button"
                onClick={() => handleBooking('30 Minutes', 49)}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-4 font-extrabold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-400 hover:text-black focus:outline-none focus:ring-4 focus:ring-cyan-400/20"
              >
                Book 30 Min – ₹49
                <ArrowRight size={19} />
              </button>

            </article>

            {/* 1-hour session */}
            <article className="group relative flex flex-col rounded-3xl border border-orange-400/50 bg-[#0d0b0b] p-6 shadow-[0_0_45px_rgba(255,100,20,0.07)] transition duration-300 hover:-translate-y-2 hover:border-orange-300 hover:shadow-[0_15px_60px_rgba(255,100,20,0.13)] sm:p-8">

              <div className="absolute -top-4 right-5 flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-gradient-to-r from-amber-300 to-orange-400 px-4 py-2 text-xs font-black uppercase tracking-wider text-black shadow-lg">
                <Sparkles size={15} />
                Most Popular
              </div>

              <div className="mb-6 mt-2 flex items-start justify-between">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-400/20 bg-orange-400/10 text-orange-300">
                  <Clock size={34} />
                </div>

                <span className="rounded-full border border-orange-400/20 bg-orange-400/10 px-3 py-2 text-xs font-bold uppercase tracking-wider text-orange-300">
                  In-Depth
                </span>

              </div>

              <h3 className="text-2xl font-black text-white">
                1-Hour Career Guidance
              </h3>

              <p className="mt-3 min-h-12 text-sm leading-6 text-gray-400">
                A detailed discussion to create a personalized learning
                roadmap and career development strategy.
              </p>

              <div className="my-6 rounded-2xl border border-orange-400/10 bg-gradient-to-r from-orange-950/40 to-red-950/40 p-5">

                <div className="flex items-baseline gap-3">

                  <span className="text-5xl font-black tracking-tight text-orange-300">
                    ₹99
                  </span>

                  <span className="text-sm text-gray-400">
                    / session
                  </span>

                </div>

                <p className="mt-2 text-sm font-medium text-orange-200">
                  1 hour of detailed career guidance
                </p>

              </div>

              <ul className="flex-1 space-y-4 border-t border-white/10 pt-6">

                {detailedFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm leading-5 text-gray-300"
                  >
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-orange-400"
                    />

                    <span>{feature}</span>
                  </li>
                ))}

              </ul>

              <button
                type="button"
                onClick={() => handleBooking('1 Hour', 99)}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 px-5 py-4 font-extrabold text-white shadow-lg shadow-orange-950/30 transition hover:from-orange-400 hover:to-red-400 focus:outline-none focus:ring-4 focus:ring-orange-400/20"
              >
                Book 1 Hour – ₹99
                <ArrowRight size={19} />
              </button>

            </article>

          </div>
        </section>

        {/* Included services */}
        <section className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-[#0b0d12] p-6 sm:p-10">

          <div className="mx-auto mb-8 max-w-2xl text-center">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
              <Target size={29} />
            </div>

            <h2 className="mt-5 text-2xl font-black text-white sm:text-3xl">
              What Is Included in Your Session?
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-400 sm:text-base">
              Practical, personalized advice designed around your education,
              skills, interests and career goals.
            </p>

          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            {inclusions.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.025] p-4 transition hover:border-cyan-400/20 hover:bg-white/[0.05]"
              >
                <CheckCircle2
                  size={21}
                  className="mt-0.5 shrink-0 text-cyan-400"
                />

                <span className="text-sm font-medium leading-6 text-gray-300">
                  {item}
                </span>
              </div>
            ))}

          </div>

          <div className="mt-8 rounded-2xl border border-blue-400/20 bg-gradient-to-r from-blue-950/80 via-[#17143c] to-violet-950/80 p-6 text-center sm:p-9">

            <ShieldCheck size={30} className="mx-auto text-cyan-300" />

            <h3 className="mt-4 text-2xl font-black text-white sm:text-3xl">
              Make Better Decisions for a Brighter Future
            </h3>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-300 sm:text-base">
              Find your direction, strengthen your skills and take the next
              step towards your career goals.
            </p>

            <button
              type="button"
              onClick={() => handleBooking('30 Minutes', 49)}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 font-extrabold text-blue-950 transition hover:bg-cyan-100 focus:outline-none focus:ring-4 focus:ring-white/20"
            >
              Start Your Career Journey
              <ArrowRight size={19} />
            </button>

          </div>
        </section>

      </div>
    </main>
  );
}