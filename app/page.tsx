"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  Heart, 
  MessageCircleOff, 
  ShieldCheck, 
  Leaf, 
  Info, 
  Wind,
  Settings2,
  Lock,
  Compass,
  Anchor
} from "lucide-react";

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 1, ease: "easeOut", delay }}
  >
    {children}
  </motion.div>
);

const GlassCard = ({ icon: Icon, title, description, delay = 0 }: { icon: React.ElementType; title: string; description: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
    whileHover={{ y: -5, transition: { duration: 0.2 } }}
    className="relative group overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all hover:bg-white/8 hover:border-white/20 shadow-2xl"
  >
    <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-rose-500/10 blur-3xl transition-all group-hover:bg-rose-500/20" />
    <div className="relative mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-rose-400/20 to-rose-600/20 border border-rose-500/20">
      <Icon className="h-6 w-6 text-rose-300" />
    </div>
    <h3 className="mb-3 text-xl font-medium text-white">{title}</h3>
    <p className="text-slate-400 leading-relaxed font-light">{description}</p>
  </motion.div>
);

export default function OneHonestApology() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#020617] text-slate-200 selection:bg-rose-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[5%] h-[500px] w-[500px] rounded-full bg-rose-500/5 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[10%] right-[5%] h-[600px] w-[600px] rounded-full bg-sky-500/5 blur-[150px] animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[800px] w-[800px] rounded-full bg-slate-500/5 blur-[180px]" />
      </div>

      {/* Hero Section */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <motion.div style={{ opacity, scale }} className="z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "circOut" }}
            className="mb-8 inline-block"
          >
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium tracking-tight text-rose-200/80 backdrop-blur-sm">
              Acknowledgment & Closure
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="mb-8 text-6xl font-extralight tracking-tight text-white md:text-8xl lg:text-9xl"
          >
            One Honest <span className="font-serif italic text-rose-300">Apology</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.8 }}
            className="mx-auto max-w-2xl text-lg font-light text-slate-400 md:text-xl leading-relaxed"
          >
            This is not a request for a reply. Just a sincere, final apology for the peace I may have unsettled.
          </motion.p>
        </motion.div>
        
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-12 flex flex-col items-center gap-4 text-slate-500"
        >
          <span className="text-xs uppercase tracking-[0.2em]">Scroll to read</span>
          <div className="h-12 w-px bg-linear-to-b from-rose-500/50 to-transparent" />
        </motion.div>
      </section>

      {/* Content Container */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-32">
        
        {/* Opening Note */}
        <section className="py-24 md:py-32">
          <FadeIn>
            <div className="mx-auto max-w-3xl text-center space-y-8">
              <div className="flex justify-center">
                <Leaf className="h-8 w-8 text-rose-300/50" />
              </div>
              <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight">The Intent</h2>
              <p className="text-lg md:text-xl text-slate-400 font-light leading-relaxed">
                Silence is its own form of truth, and it deserves to be honored. I am creating this space not to find a way back, but to offer the respect you deserved and the silence you asked for. No pressure, just a final, honest word of apology.
              </p>
            </div>
          </FadeIn>
        </section>

        {/* The Apology Letter */}
        <section className="py-24 md:py-32 border-y border-white/5">
          <FadeIn>
            <div className="mx-auto max-w-3xl bg-white/2 p-8 md:p-16 rounded-3xl border border-white/10 backdrop-blur-sm">
              <p className="text-sm font-medium tracking-widest text-rose-200/60 uppercase mb-12">Dear You,</p>
              <div className="space-y-8 text-lg font-light leading-relaxed text-slate-300">
                <p>
                  I am writing this because I finally understand that some words are better said late than never, and some silences are better respected than broken.
                </p>
                <p>
                  For a long time, I let my own feelings cloud my judgment. I realize now that in my attempt to be heard, I may have missed the signs of your boundaries. I pushed where I should have stepped back, and I am truly sorry for that.
                </p>
                <p>
                  I am deeply sorry for the times I may have crowded your space or unsettled your peace. I understand now that your silence was not a challenge to be overcome, but a boundary to be honored.
                </p>
                <p>
                  I offer no excuses, only the understanding that I have gained since. Care is only complete when it reflects respect for distance, and I am sorry for the moments my presence felt like a disruption to your quiet.
                </p>
                <p>
                  This isn&apos;t about asking for a second chance. It&apos;s about offering the clarity and respect that was missing. I hope that by leaving these words here, I can leave you with the same peace they have given me.
                </p>
                <p className="pt-8 text-rose-200/80 font-medium tracking-tight">
                  I wish you a life full of light, peace, and the happiness you deserve.
                </p>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* What I Learned */}
        <section className="py-24 md:py-32">
          <FadeIn>
            <div className="mb-20 text-center">
              <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight mb-6">Lessons in Maturity</h2>
              <p className="text-slate-400 font-light max-w-2xl mx-auto italic">Reflections that came too late, but remain true nonetheless.</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <GlassCard 
                icon={MessageCircleOff}
                title="Silence is its own Truth"
                description="Silence is a sacred boundary. I have learned to listen to it with the same respect I would have for words."
                delay={0.1}
              />
              <GlassCard 
                icon={Wind}
                title="Care is complete through Respect"
                description="True affection is not just about how we feel, but about how much we honor the peace of the person we care for."
                delay={0.2}
              />
              <GlassCard 
                icon={ShieldCheck}
                title="Responsibility over Expectation"
                description="A sincere apology seeks only to take responsibility, never to take back what was lost. It is a gift of truth with no strings attached."
                delay={0.3}
              />
              <GlassCard 
                icon={Compass}
                title="Love is not Possession"
                description="True maturity means knowing when to gracefully step back because the peace of the other person matters more than your presence."
                delay={0.4}
              />
            </div>
          </FadeIn>
        </section>

        {/* What I Will Respect Now */}
        <section className="py-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight mb-8">What I will <span className="text-rose-300 italic">Respect</span> now.</h2>
              <p className="text-slate-400 text-lg font-light leading-relaxed mb-8">
                I have realized that true growth means knowing when to gracefully step back. Here is my commitment to the distance you have chosen:
              </p>
            </FadeIn>
            <div className="space-y-6">
              {[
                { icon: Lock, text: "I will not force my presence where it is not wanted." },
                { icon: Info, text: "I will not ask for explanations or apologies." },
                { icon: Settings2, text: "I will not try to be heard at the cost of your peace." },
                { icon: Anchor, text: "If distance is what brings you peace, I accept that." }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  className="flex items-center gap-6 p-6 rounded-2xl bg-white/5 border border-white/10"
                >
                  <item.icon className="h-6 w-6 text-rose-300/60 shrink-0" />
                  <span className="text-slate-300 font-light">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Final Safety Net - Silent Support */}
        <section className="py-24 md:py-32">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center p-12 rounded-3xl border border-white/5 bg-white/1 backdrop-blur-sm">
              <h2 className="text-2xl md:text-3xl font-light text-slate-300 tracking-tight mb-8 italic">A Quiet Promise</h2>
              <p className="text-lg text-slate-400 font-light leading-relaxed">
                Though I am stepping back for your peace, my kindness towards you remains unchanged. If you ever find yourself in a difficult moment where a silent hand is needed, I am here—without any expectation for anything more than your safety and well-being.
              </p>
            </div>
          </FadeIn>
        </section>

        {/* Final Closure */}
        <section className="py-24 md:py-48 text-center">
          <FadeIn>
            <div className="inline-block mb-12">
              <Heart className="h-10 w-10 text-rose-400/30 animate-pulse" />
            </div>
            <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight mb-12">Final Closure</h2>
            <div className="max-w-3xl mx-auto space-y-6 text-xl text-slate-400 font-light italic">
              <p>You do not need to reply.</p>
              <p>You do not owe me closure.</p>
              <p>I only wanted to say sorry properly, once.</p>
              <p>If silence is your answer, I accept it with the utmost respect.</p>
              <p>I genuinely wish you a life full of peace, joy, and the beautiful future you deserve.</p>
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1, duration: 2 }}
              className="mt-24 text-2xl md:text-3xl font-extralight tracking-tight text-white/90"
            >
              “Some feelings are not meant to be returned — only understood, respected, and finally let go with grace.”
            </motion.p>
          </FadeIn>
        </section>

      </div>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-white/5 text-center">
        <p className="text-sm font-medium tracking-[0.3em] uppercase text-slate-500">
          No expectations. No pressure. Just truth.
        </p>
      </footer>
    </main>
  );
}
