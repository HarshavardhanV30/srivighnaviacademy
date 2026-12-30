
import React from 'react';
import { WORKSHOPS } from '../Data/mockData';
import {
  Flame,
  Clock,
  Sparkles,
  ChevronRight,
  Code2,
  BookOpen,
  Users,
  Award,
  Zap,
  GraduationCap,
  Rocket,
  Target,
} from 'lucide-react';

// Unsplash images for technology workshops
const workshopImages = [
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=8',
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=900&q=85',
];

export default function WorkshopsScreen({ onOpenWorkshopRegister }) {
  return (
    <div className="min-h-screen bg-[#000000] relative overflow-hidden font-sans text-[#EAEFF8]">

      {/* Background Glowing Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#005BFF]/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-[#00D4FF]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] bg-[#C0C8D6]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* NEW FULL-WIDTH TECHNOLOGY BACKGROUND BANNER */}
      <section className="relative w-full overflow-hidden border-b border-[#00D4FF]/20">

        <div className="relative min-h-[420px] sm:min-h-[480px] lg:min-h-[540px] flex items-center overflow-hidden">

          <img
            src="https://plus.unsplash.com/premium_photo-1661310029767-e77bd6ef118e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="Technology students learning and working together"
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[2000ms] hover:scale-105"
          />

          {/* Dark cinematic overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#02050c] via-[#041126]/95 to-[#061b35]/65" />

          {/* Blue and cyan overlays */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#005BFF]/35 via-transparent to-[#00D4FF]/25" />

          {/* Background light effects */}
          <div className="absolute -top-32 -right-20 w-96 h-96 bg-[#00D4FF]/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-1/3 w-96 h-64 bg-[#005BFF]/20 rounded-full blur-[120px]" />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16">

            <div className="max-w-3xl space-y-6">

              <div className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/40 bg-[#00D4FF]/10 px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#00D4FF] backdrop-blur-xl shadow-[0_0_25px_rgba(0,212,255,0.15)]">
                <Sparkles size={16} />
                Vighnavi Academy Exclusive
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-[1.08] tracking-tight text-white">
                Learn Today's
                <span className="block bg-gradient-to-r from-[#00D4FF] via-[#3B9CFF] to-[#8B5CF6] bg-clip-text text-transparent">
                  Future Technology.
                </span>
                <span className="block text-white">
                  Build Your Tomorrow.
                </span>
              </h1>

              <p className="max-w-2xl text-sm sm:text-lg leading-8 text-[#D1E4FA]">
                Go beyond theory. Join practical live workshops, learn from
                experienced mentors, work on real-time examples and develop
                the skills that move your career forward.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">

                <div className="flex items-center gap-2 rounded-xl border border-[#00D4FF]/30 bg-black/40 px-4 py-3 text-sm font-semibold text-white backdrop-blur-md">
                  <Code2 size={19} className="text-[#00D4FF]" />
                  Practical Learning
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-[#005BFF]/40 bg-black/40 px-4 py-3 text-sm font-semibold text-white backdrop-blur-md">
                  <Users size={19} className="text-blue-300" />
                  Expert Mentors
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-violet-400/30 bg-black/40 px-4 py-3 text-sm font-semibold text-white backdrop-blur-md">
                  <Rocket size={19} className="text-violet-300" />
                  Career Growth
                </div>

              </div>

              <div className="flex flex-wrap items-center gap-4 pt-3">

                <div className="flex items-center gap-2 text-sm text-[#C8D9EE]">
                  <GraduationCap size={21} className="text-[#00D4FF]" />
                  Learn from Industry Experts
                </div>

                <div className="h-5 w-px bg-white/20 hidden sm:block" />

                <div className="flex items-center gap-2 text-sm text-[#C8D9EE]">
                  <Target size={19} className="text-blue-300" />
                  Skills for Your Future
                </div>

              </div>

            </div>

          </div>

          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent pointer-events-none" />

        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16 relative z-10">

        {/* Header / Offer Banner */}
        <div className="relative bg-[#060a13]/60 backdrop-blur-2xl border-t border-l border-[#00D4FF]/30 border-b border-r border-[#005BFF]/10 rounded-[2rem] p-6 sm:p-10 text-center space-y-6 shadow-[0_0_40px_rgba(0,91,255,0.15)] overflow-hidden group">

          <div className="absolute inset-0 bg-gradient-to-tr from-[#005BFF]/10 via-transparent to-[#00D4FF]/5 opacity-50 group-hover:opacity-100 transition-opacity duration-700" />

          <div className="relative z-10 flex flex-col items-center space-y-4">

            <div className="inline-flex items-center space-x-2 bg-[#005BFF]/20 text-[#00D4FF] border border-[#00D4FF]/40 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(0,212,255,0.3)]">
              <Sparkles className="w-3.5 h-3.5 text-[#00D4FF]" />
              <span>Vighnavi Academy Exclusive</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[#ffffff] via-[#EAEFF8] to-[#8b99b3] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] leading-tight">
              Master Future Tech Skills.
              <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-[#005BFF]">
                2-Hour Live Workshops.
              </span>
            </h2>

            <p className="text-[#a4b4cb] max-w-2xl mx-auto text-base sm:text-lg font-medium">
              Join interactive, futuristic masterclasses led by industry engineers. Code along in real-time, solve complex problems, and elevate your developer profile for just{' '}
              <strong className="text-[#00D4FF]">₹19</strong>.
            </p>

            {/* Student-friendly highlights */}
            <div className="flex flex-wrap justify-center gap-3 pt-3">

              <div className="flex items-center gap-2 bg-[#0b1628] border border-[#00D4FF]/20 rounded-full px-4 py-2 text-xs sm:text-sm text-[#d5e6fa]">
                <Code2 className="w-4 h-4 text-[#00D4FF]" />
                Practical Coding
              </div>

              <div className="flex items-center gap-2 bg-[#0b1628] border border-[#00D4FF]/20 rounded-full px-4 py-2 text-xs sm:text-sm text-[#d5e6fa]">
                <Users className="w-4 h-4 text-[#00D4FF]" />
                Live Mentorship
              </div>

              <div className="flex items-center gap-2 bg-[#0b1628] border border-[#00D4FF]/20 rounded-full px-4 py-2 text-xs sm:text-sm text-[#d5e6fa]">
                <Award className="w-4 h-4 text-[#00D4FF]" />
                Skill Development
              </div>

            </div>

          </div>
        </div>

        {/* Workshop Section Heading */}
        <div className="space-y-3">

          <div className="flex items-center gap-2 text-[#00D4FF] text-xs font-bold uppercase tracking-[0.2em]">
            <Flame className="w-4 h-4" />
            Explore Our Programs
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Upcoming <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-[#005BFF]">Workshops</span>
          </h2>

          <p className="text-[#8b99b3] text-sm sm:text-base">
            Learn new technologies, build practical skills, and take your career to the next level.
          </p>

        </div>

        {/* Categorized Workshop Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {WORKSHOPS.map((ws, index) => (

            <div
              key={ws.id}
              className="group relative bg-[#060a13]/80 backdrop-blur-xl border border-[#1a2b4c] hover:border-[#00D4FF]/50 rounded-3xl p-4 sm:p-5 flex flex-col justify-between space-y-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(0,212,255,0.3)] overflow-hidden"
            >

              {/* Card top gradient line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#005BFF] to-[#00D4FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />

              {/* Workshop Image */}
              <div className="relative w-full h-48 sm:h-52 rounded-2xl overflow-hidden bg-[#101c32]">

                <img
                  src={ws.image || workshopImages[index % workshopImages.length]}
                  alt={`${ws.title} workshop`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.src = workshopImages[0];
                  }}
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020711]/90 via-[#020711]/10 to-transparent" />

                {/* Image top label */}
                <div className="absolute top-3 left-3 flex items-center gap-2 bg-black/70 backdrop-blur-md border border-[#00D4FF]/30 rounded-full px-3 py-1.5">

                  <Sparkles className="w-3.5 h-3.5 text-[#00D4FF]" />

                  <span className="text-[10px] font-bold text-white uppercase tracking-wider">
                    Live Workshop
                  </span>

                </div>

                {/* Image bottom text */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">

                  <div className="flex items-center gap-2 text-white">

                    <Code2 className="w-5 h-5 text-[#00D4FF]" />

                    <span className="text-sm font-bold">
                      Learn. Practice. Grow.
                    </span>

                  </div>

                  <div className="w-9 h-9 rounded-full bg-[#005BFF]/80 backdrop-blur-md flex items-center justify-center border border-[#00D4FF]/40">
                    <Zap className="w-4 h-4 text-white" />
                  </div>

                </div>

              </div>

              {/* Card Content */}
              <div className="space-y-5">

                <div className="flex items-center justify-between gap-2">

                  <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-md bg-[#005BFF]/10 text-[#00D4FF] border border-[#005BFF]/30 shadow-[0_0_10px_rgba(0,91,255,0.2)]">
                    {ws.tag}
                  </span>

                  <span className="text-xs text-[#a4b4cb] flex items-center gap-1.5 font-medium bg-[#1a2b4c]/30 px-2 py-1 rounded-md border border-white/5">
                    <Clock className="w-3.5 h-3.5 text-[#00D4FF]" />
                    <span>{ws.duration}</span>
                  </span>

                </div>

                <h3 className="text-2xl font-bold text-[#EAEFF8] group-hover:text-[#00D4FF] transition-colors duration-300 leading-snug">
                  {ws.title}
                </h3>

                <p className="text-sm text-[#8b99b3] leading-relaxed">
                  Includes live instructor code-along, lifetime project repository access, and interactive futuristic Q&A sessions.
                </p>

                {/* Student learning benefits */}
                <div className="space-y-3 bg-[#0a1322] border border-[#1a2b4c] rounded-xl p-4 group-hover:border-[#00D4FF]/30 transition-colors duration-300">

                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#00D4FF]" />
                    <span className="text-xs font-bold text-[#dcecff]">
                      What You Will Experience
                    </span>
                  </div>

                  <div className="space-y-2 text-xs text-[#91a6c5]">

                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]" />
                      Understand concepts step by step
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]" />
                      Practice with real-time examples
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]" />
                      Interact with industry mentors
                    </div>

                  </div>
                </div>
              </div>

              {/* Registration Footer */}
              <div className="pt-6 border-t border-[#1a2b4c] flex items-end justify-between relative z-10">

                <div className="flex flex-col">

                  <span className="text-[10px] text-[#00D4FF] font-bold uppercase tracking-widest mb-1 block">
                    Registration Fee
                  </span>

                  <div className="flex items-baseline gap-1">

                    <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
                      ₹{ws.fee}
                    </span>

                    <span className="text-sm text-gray-500 line-through font-medium">
                      ₹999
                    </span>

                  </div>

                  <span className="text-[10px] text-[#7d91ae] mt-1">
                    Limited workshop seats
                  </span>

                </div>

                <button
                  onClick={() => onOpenWorkshopRegister(ws)}
                  className="group/btn relative px-5 py-3 rounded-xl bg-gradient-to-r from-[#005BFF] to-[#00D4FF] hover:from-[#004bbd] hover:to-[#00bfff] text-white font-bold text-sm shadow-[0_0_20px_rgba(0,91,255,0.4)] hover:shadow-[0_0_30px_rgba(0,212,255,0.6)] transition-all duration-300 overflow-hidden active:scale-95"
                >

                  {/* Button shine effect */}
                  <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover/btn:animate-shine" />

                  <div className="relative flex items-center gap-1.5">
                    <span>Register</span>
                    <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </div>

                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Student Motivation Section */}
        <div className="relative overflow-hidden rounded-3xl border border-[#00D4FF]/20 bg-gradient-to-br from-[#061329] via-[#080d1a] to-[#001b3b] p-8 sm:p-12 text-center shadow-[0_0_35px_rgba(0,91,255,0.12)]">

          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#005BFF]/20 blur-[90px] rounded-full pointer-events-none" />

          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#00D4FF]/10 blur-[90px] rounded-full pointer-events-none" />

          <div className="relative z-10 space-y-5">

            <div className="mx-auto w-14 h-14 rounded-2xl bg-[#005BFF]/20 border border-[#00D4FF]/30 flex items-center justify-center">
              <Award className="w-7 h-7 text-[#00D4FF]" />
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-white">
              Your Future Starts With <span className="text-[#00D4FF]">One Step.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#9aabc5] max-w-xl mx-auto leading-relaxed">
              Don't just learn technology. Experience it, practice it, and build the confidence to become industry-ready.
            </p>

            <div className="flex justify-center items-center gap-2 text-[#00D4FF] text-sm font-bold">
              <Sparkles className="w-4 h-4" />
              Vighnavi Academy – Wisdom. Knowledge. Success.
            </div>

          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes shine {
            100% {
              left: 200%;
            }
          }

          .animate-shine {
            animation: shine 1.5s ease-in-out infinite;
          }

          img {
            -webkit-user-drag: none;
          }

          @media (prefers-reduced-motion: reduce) {
            .animate-shine {
              animation: none;
            }
          }
        `
      }} />

    </div>
  );
}
