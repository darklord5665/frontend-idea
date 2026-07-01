import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from "framer-motion";
import {
  Activity, ArrowRight, ArrowUpRight, Bot, Boxes, BrainCircuit, CheckCircle2,
  Cpu, Database, GitBranch, Globe2, Layers, LineChart, MessageSquare, Mic,
  Network, Play, Radio, Shield, Signal, Sparkles, TrendingUp, Waves, Workflow, Zap,
  Terminal, CornerDownLeft, Clock, Gauge,
} from "lucide-react";

/* -------------------------------------------------------------
 * MorpheLabs — cinematic operating-system homepage
 * ------------------------------------------------------------- */

export function MorpheHome() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <AmbientBackdrop />
      <CursorGlow />
      <NeuralSpine />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <AIWorkforce />
        <IntelligenceNetwork />
        <TechnologyMesh />
        <IntelligenceInMotion />
        <IntelligenceDelivered />
        <CommandCenter />
      </main>
      <Footer />
    </div>
  );
}

/* ---------- Ambient background ---------- */
function AmbientBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <div
        className="absolute inset-0 opacity-90"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--background)_90%)]" />
      <Particles />
    </div>
  );
}

function Particles() {
  const dots = Array.from({ length: 28 });
  return (
    <div className="absolute inset-0">
      {dots.map((_, i) => {
        const size = 1 + (i % 3);
        const left = (i * 37) % 100;
        const top = (i * 53) % 100;
        const delay = (i % 7) * 0.6;
        return (
          <span
            key={i}
            className="absolute rounded-full bg-primary/40 blur-[1px] animate-breathe"
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              top: `${top}%`,
              animationDelay: `${delay}s`,
              animationDuration: `${4 + (i % 5)}s`,
            }}
          />
        );
      })}
    </div>
  );
}

/* ---------- Cursor glow ---------- */
function CursorGlow() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const glow = glowRef.current;
    if (!dot || !ring || !glow) return;
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
    const styleEl = document.createElement("style");
    styleEl.setAttribute("data-morphe-cursor", "");
    styleEl.textContent = `html, body, *, *::before, *::after { cursor: none !important; }`;
    document.head.appendChild(styleEl);
    let raf = 0;
    let tx = -200, ty = -200;
    let dx = -200, dy = -200;
    let rx = -200, ry = -200;
    const onMove = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; };
    const tick = () => {
      dx += (tx - dx) * 0.9;
      dy += (ty - dy) * 0.9;
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      dot.style.transform = `translate3d(${dx - 5}px, ${dy - 5}px, 0)`;
      ring.style.transform = `translate3d(${rx - 22}px, ${ry - 22}px, 0)`;
      glow.style.transform = `translate3d(${rx - 120}px, ${ry - 120}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    const onDown = () => ring.style.setProperty("--s", "0.75");
    const onUp = () => ring.style.setProperty("--s", "1");
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(raf);
      styleEl.remove();
    };
  }, []);
  return (
    <>
      {/* soft ambient glow */}
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-[240px] w-[240px] rounded-full opacity-70 mix-blend-screen"
        style={{
          background:
            "radial-gradient(circle at center, oklch(0.54 0.24 275 / 0.32), oklch(0.54 0.24 275 / 0.08) 45%, transparent 70%)",
          filter: "blur(14px)",
        }}
      />
      {/* outer ring */}
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-11 w-11 rounded-full"
        style={{
          border: "1.5px solid oklch(0.54 0.24 275 / 0.75)",
          boxShadow:
            "0 0 24px oklch(0.54 0.24 275 / 0.5), inset 0 0 12px oklch(0.54 0.24 275 / 0.22)",
          transform: "translate3d(-200px,-200px,0) scale(var(--s,1))",
          transition: "transform 120ms ease-out",
        }}
      />
      {/* solid dot */}
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[10000] h-2.5 w-2.5 rounded-full"
        style={{
          background: "oklch(0.54 0.24 275)",
          boxShadow: "0 0 12px oklch(0.54 0.24 275 / 0.9)",
        }}
      />
    </>
  );
}

/* ---------- Neural Spine ---------- */
function NeuralSpine() {
  const { scrollYProgress } = useScroll();
  const height = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "100%"]), {
    stiffness: 60, damping: 20, mass: 0.6,
  });
  const pulseY = useTransform(scrollYProgress, [0, 1], ["-5%", "105%"]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed top-0 left-1/2 z-[5] h-screen w-px -translate-x-1/2"
    >
      {/* base rail */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,oklch(1_0_0/0.06)_10%,oklch(1_0_0/0.06)_90%,transparent)]" />
      {/* growing energy */}
      <motion.div
        className="absolute top-0 left-0 w-px origin-top"
        style={{
          height,
          background: "var(--gradient-spine)",
          boxShadow: "0 0 12px var(--spine-glow), 0 0 30px oklch(0.78 0.14 200 / 0.5)",
        }}
      />
      {/* traveling pulse */}
      <motion.div
        className="absolute left-1/2 h-24 w-[3px] -translate-x-1/2 rounded-full"
        style={{
          top: pulseY,
          background: "linear-gradient(180deg, transparent, var(--spine-glow), transparent)",
          filter: "blur(1px)",
        }}
      />
    </div>
  );
}

/* ---------- Nav ---------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const links = [
    { label: "Workforce", href: "#workforce" },
    { label: "Network", href: "#network" },
    { label: "Pipeline", href: "#pipeline" },
    { label: "Case Studies", href: "#delivered" },
  ];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500 ${
          scrolled ? "glass-strong rounded-full py-2 pl-4 pr-2" : "glass-surface rounded-full py-2 pl-4 pr-2"
        }`}
        style={scrolled ? { width: "min(1120px, calc(100% - 3rem))" } : undefined}
      >
        <a href="#top" className="flex shrink-0 items-center gap-2.5">
          <SpineMark />
          <span className="text-[15px] font-extrabold tracking-tight">MorpheLabs</span>
        </a>
        <nav className="flex flex-1 items-center justify-center gap-2 overflow-x-auto px-2">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-pill whitespace-nowrap">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a href="#command" className="nav-pill hidden sm:inline-flex">
            Sign in
          </a>
          <a href="#command" className="group gum-btn gum-btn-primary text-[13px]">
            Launch console
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </header>
  );
}

function SpineMark() {
  return (
    <div className="relative h-6 w-6">
      <div className="absolute inset-0 rounded-md bg-[conic-gradient(from_120deg,var(--holo-1),var(--holo-2),var(--holo-3),var(--holo-1))] opacity-90" />
      <div className="absolute inset-[3px] rounded-[4px] bg-background" />
      <div className="absolute left-1/2 top-1/2 h-3 w-[2px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary spine-glow" />
    </div>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100vh] items-center px-6 pt-32 pb-20">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.03] px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary spine-glow" />
            Enterprise Intelligence · v4.2
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.9 }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-foreground/10 bg-card/70 py-1.5 pl-1.5 pr-4 shadow-[var(--shadow-elevated)] backdrop-blur"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-foreground">
              <Play className="h-3.5 w-3.5 fill-current" />
            </span>
            <span className="text-[12.5px] leading-tight">
              <span className="italic">"Ship intelligent systems, not another dashboard."</span>
              <span className="ml-2 text-muted-foreground">— MorpheLabs</span>
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.95] tracking-tight">
            <RevealText delay={0.05}>The Future Runs</RevealText>
            <RevealText delay={0.15}>
              on <em className="italic text-holo">Intelligent</em>
            </RevealText>
            <RevealText delay={0.25}>Systems.</RevealText>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 max-w-xl text-[17px] leading-relaxed text-muted-foreground"
          >
            We design enterprise AI, intelligent automation, voice agents, and
            digital workflows that transform complexity into competitive
            advantage.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.9 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href="#command"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.02]"
            >
              Enter the console
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#workforce"
              className="group inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-foreground/[0.02] px-5 py-3 text-sm text-foreground transition-colors hover:bg-foreground/[0.06]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Watch the system think
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 1.2 }}
            className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-foreground/5 pt-8"
          >
            {[
              { k: "2.4M+", v: "Agent decisions / day" },
              { k: "38ms", v: "Median orchestration" },
              { k: "99.98%", v: "Enterprise uptime" },
            ].map((s) => (
              <div key={s.k}>
                <div className="font-display text-2xl tracking-tight">{s.k}</div>
                <div className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground">
                  {s.v}
                </div>
              </div>
            ))}
          </motion.div>
          <BootSequence />
        </div>

        {/* Holographic dashboard */}
        <HoloDashboard />
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center">
        <div className="flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <span className="animate-breathe">Scroll to awaken</span>
          <div className="h-8 w-px bg-gradient-to-b from-primary/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}

function RevealText({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ delay, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="block text-gradient"
      >
        {children}
      </motion.span>
    </span>
  );
}

/* ---------- Boot sequence ---------- */
function BootSequence() {
  const lines = [
    "› initializing morphe.os",
    "› mounting reasoning bus …........... ok",
    "› attaching governance layer …........ ok",
    "› warming voice · nova · orion ....... ready",
    "› intelligence online.",
  ];
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= lines.length) return;
    const t = setTimeout(() => setN((v) => v + 1), 520 + n * 80);
    return () => clearTimeout(t);
  }, [n, lines.length]);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.1, duration: 0.9 }}
      className="mt-10 max-w-lg font-mono text-[11.5px] leading-relaxed text-muted-foreground/90"
      aria-live="polite"
    >
      {lines.slice(0, n).map((l, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="text-primary/80">{l.startsWith("› intelligence") ? "◆" : "›"}</span>
          <span className={l.startsWith("› intelligence") ? "text-foreground" : ""}>
            {l.replace(/^› /, "")}
          </span>
        </div>
      ))}
      {n < lines.length && (
        <span className="mt-0.5 inline-block h-3 w-1.5 translate-y-0.5 animate-breathe bg-primary/70" />
      )}
    </motion.div>
  );
}

/* ---------- Holographic dashboard ---------- */
function HoloDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
      style={{ perspective: 1400 }}
    >
      {/* Ambient halo */}
      <div
        aria-hidden
        className="absolute -inset-8 -z-10 opacity-70 blur-3xl"
        style={{ background: "var(--gradient-holo)" }}
      />

      <div className="glass-strong relative rounded-[22px] p-4 shadow-[var(--shadow-elevated)]">
        {/* header chrome */}
        <div className="mb-3 flex items-center justify-between px-2 py-1">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-foreground/20" />
            <span className="h-2 w-2 rounded-full bg-foreground/20" />
            <span className="h-2 w-2 rounded-full bg-foreground/20" />
          </div>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground">
            <Signal className="h-3 w-3 text-primary" />
            morphe.os · mission control
          </div>
          <div className="text-[10px] font-mono text-muted-foreground">2600ms</div>
        </div>

        <div className="grid grid-cols-6 grid-rows-6 gap-3">
          <WidgetOrchestration className="col-span-6 row-span-2" />
          <WidgetVoiceAgents className="col-span-3 row-span-2" />
          <WidgetLatency className="col-span-3 row-span-2" />
          <WidgetWorkflow className="col-span-4 row-span-2" />
          <WidgetIntegrations className="col-span-2 row-span-2" />
        </div>
      </div>

      {/* floating glyphs */}
      <FloatingChip className="-left-4 top-16" icon={<Sparkles className="h-3 w-3" />} label="Reasoning" />
      <FloatingChip className="-right-6 top-1/3" icon={<Shield className="h-3 w-3" />} label="Governed" delay={0.4} />
      <FloatingChip className="-left-8 bottom-24" icon={<Cpu className="h-3 w-3" />} label="Edge inference" delay={0.8} />
    </motion.div>
  );
}

function FloatingChip({
  className = "", icon, label, delay = 0,
}: { className?: string; icon: React.ReactNode; label: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1 + delay, duration: 0.8 }}
      className={`glass-surface absolute hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] uppercase tracking-widest text-foreground/90 md:inline-flex ${className}`}
      style={{ animation: `drift ${8 + delay * 2}s ease-in-out infinite` }}
    >
      <span className="text-primary">{icon}</span>
      {label}
    </motion.div>
  );
}

/* ---- widgets ---- */
function WidgetOrchestration({ className = "" }: { className?: string }) {
  return (
    <div className={`glass-surface relative overflow-hidden rounded-2xl p-4 ${className}`}>
      <WidgetHeader icon={<Workflow className="h-3.5 w-3.5" />} label="Live Orchestration" status="active" />
      <div className="mt-3 flex items-center gap-3">
        {["Ingest", "Route", "Reason", "Act", "Audit"].map((s, i) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full bg-primary animate-breathe spine-glow"
                style={{ animationDelay: `${i * 0.3}s` }}
              />
              <span className="text-[11px] text-foreground/80">{s}</span>
            </div>
            {i < 4 && (
              <div className="relative h-px flex-1 bg-foreground/10">
                <span
                  className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-primary to-transparent"
                  style={{ animation: `shimmer ${3 + i * 0.4}s linear infinite` }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
      {/* mini spark */}
      <div className="mt-4 h-10">
        <SparkLine />
      </div>
    </div>
  );
}

function WidgetVoiceAgents({ className = "" }: { className?: string }) {
  const agents = [
    { name: "Aria — Support", state: "listening" },
    { name: "Kai — Sales", state: "speaking" },
    { name: "Nova — Ops", state: "idle" },
  ];
  return (
    <div className={`glass-surface relative overflow-hidden rounded-2xl p-4 ${className}`}>
      <WidgetHeader icon={<Mic className="h-3.5 w-3.5" />} label="Voice Agents" status="live" />
      <div className="mt-3 space-y-2.5">
        {agents.map((a, i) => (
          <div key={a.name} className="flex items-center justify-between rounded-lg bg-foreground/[0.03] px-2.5 py-2">
            <div className="flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  background: a.state === "idle" ? "oklch(0.6 0.02 260)" : "var(--spine-glow)",
                  boxShadow: a.state === "idle" ? "" : "0 0 8px var(--spine-glow)",
                }}
              />
              <span className="text-[12px] text-foreground/90">{a.name}</span>
            </div>
            <VoiceWave active={a.state !== "idle"} seed={i} />
          </div>
        ))}
      </div>
    </div>
  );
}

function VoiceWave({ active, seed }: { active: boolean; seed: number }) {
  const bars = Array.from({ length: 12 });
  return (
    <div className="flex items-center gap-[2px]">
      {bars.map((_, i) => (
        <motion.span
          key={i}
          className="w-[2px] rounded-full bg-primary/80"
          animate={active ? { height: [3, 10 + ((i + seed) % 6) * 1.5, 3] } : { height: 3 }}
          transition={{ duration: 1 + ((i + seed) % 4) * 0.15, repeat: Infinity, ease: "easeInOut" }}
          style={{ opacity: active ? 0.9 : 0.3 }}
        />
      ))}
    </div>
  );
}

function WidgetLatency({ className = "" }: { className?: string }) {
  return (
    <div className={`glass-surface relative overflow-hidden rounded-2xl p-4 ${className}`}>
      <WidgetHeader icon={<Activity className="h-3.5 w-3.5" />} label="Latency" status="p50 · 38ms" />
      <div className="mt-3 flex items-baseline gap-2">
        <div className="font-display text-4xl tracking-tight">38<span className="text-lg text-muted-foreground">ms</span></div>
        <div className="flex items-center gap-1 text-[11px] text-holo-3">
          <TrendingUp className="h-3 w-3" /> −12%
        </div>
      </div>
      <SparkArea />
      <div className="mt-2 flex justify-between text-[9px] uppercase tracking-widest text-muted-foreground">
        <span>us-east</span><span>eu-west</span><span>ap-south</span>
      </div>
    </div>
  );
}

function WidgetWorkflow({ className = "" }: { className?: string }) {
  const rows = [
    { name: "Invoice triage", pct: 94, note: "1,204 today" },
    { name: "Contract review", pct: 71, note: "312 today" },
    { name: "Customer intake", pct: 88, note: "5,809 today" },
  ];
  return (
    <div className={`glass-surface relative overflow-hidden rounded-2xl p-4 ${className}`}>
      <WidgetHeader icon={<GitBranch className="h-3.5 w-3.5" />} label="Workflows" status="running" />
      <div className="mt-3 space-y-3">
        {rows.map((r, i) => (
          <div key={r.name}>
            <div className="mb-1 flex items-center justify-between text-[11px]">
              <span className="text-foreground/90">{r.name}</span>
              <span className="font-mono text-muted-foreground">{r.note}</span>
            </div>
            <div className="h-1 overflow-hidden rounded-full bg-foreground/10">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${r.pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full"
                style={{ background: "var(--gradient-holo)" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WidgetIntegrations({ className = "" }: { className?: string }) {
  const items = ["SF", "SN", "HS", "SL", "GH", "DB"];
  return (
    <div className={`glass-surface relative overflow-hidden rounded-2xl p-4 ${className}`}>
      <WidgetHeader icon={<Boxes className="h-3.5 w-3.5" />} label="Integrations" status="94 active" />
      <div className="mt-3 grid grid-cols-3 gap-2">
        {items.map((i, idx) => (
          <div
            key={i}
            className="flex aspect-square items-center justify-center rounded-lg bg-foreground/[0.04] font-mono text-[11px] text-foreground/80"
            style={{ animation: `breathe ${3 + idx * 0.4}s ease-in-out ${idx * 0.2}s infinite` }}
          >
            {i}
          </div>
        ))}
      </div>
    </div>
  );
}

function WidgetHeader({
  icon, label, status,
}: { icon: React.ReactNode; label: string; status: string }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-muted-foreground">
        <span className="text-primary">{icon}</span>
        {label}
      </div>
      <div className="flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-breathe spine-glow" />
        {status}
      </div>
    </div>
  );
}

function SparkLine() {
  const pts = [4, 8, 6, 12, 9, 16, 12, 18, 14, 20, 17, 22, 19, 26, 22, 30];
  const max = Math.max(...pts);
  const w = 100, h = 40;
  const d = pts.map((p, i) => {
    const x = (i / (pts.length - 1)) * w;
    const y = h - (p / max) * h;
    return `${i === 0 ? "M" : "L"}${x},${y}`;
  }).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="sl" x1="0" x2="1">
          <stop offset="0" stopColor="oklch(0.78 0.14 200)" />
          <stop offset="1" stopColor="oklch(0.72 0.18 300)" />
        </linearGradient>
      </defs>
      <path d={d} fill="none" stroke="url(#sl)" strokeWidth="1.2" />
    </svg>
  );
}

function SparkArea() {
  const pts = [12, 18, 14, 20, 15, 22, 18, 16, 12, 18, 14, 10, 14, 12];
  const max = 24;
  const w = 100, h = 44;
  const line = pts.map((p, i) => {
    const x = (i / (pts.length - 1)) * w;
    const y = h - (p / max) * h;
    return `${i === 0 ? "M" : "L"}${x},${y}`;
  }).join(" ");
  const area = `${line} L ${w},${h} L 0,${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-2 h-11 w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="sa" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="oklch(0.78 0.14 200 / 0.6)" />
          <stop offset="1" stopColor="oklch(0.78 0.14 200 / 0)" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#sa)" />
      <path d={line} fill="none" stroke="oklch(0.85 0.16 210)" strokeWidth="1.2" />
    </svg>
  );
}

/* ---------- Section shell ---------- */
function Section({
  id, eyebrow, title, subtitle, children,
}: {
  id?: string; eyebrow: string; title: React.ReactNode;
  subtitle?: React.ReactNode; children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  return (
    <section id={id} ref={ref} className="relative px-6 py-32">
      <SpineNode active={inView} />
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
            <span className="h-px w-8 bg-foreground/20" />
            {eyebrow}
            <span className="h-px w-8 bg-foreground/20" />
          </div>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.02] tracking-tight text-gradient">
            {title}
          </h2>
          {subtitle && (
            <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-muted-foreground">
              {subtitle}
            </p>
          )}
        </motion.div>
        {children}
      </div>
    </section>
  );
}

function SpineNode({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-10 z-[6] -translate-x-1/2"
    >
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={active ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-3 w-3 rounded-full bg-primary spine-glow"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-primary/60" />
      </motion.div>
    </div>
  );
}

/* ---------- AI Workforce ---------- */
function AIWorkforce() {
  const agents = [
    {
      icon: <Mic className="h-4 w-4" />,
      role: "Voice",
      name: "Aria",
      brief: "Handles enterprise inbound at human parity, in 42 languages.",
      metric: "1.8M calls / mo",
    },
    {
      icon: <MessageSquare className="h-4 w-4" />,
      role: "Concierge",
      name: "Kai",
      brief: "Routes and closes qualified pipeline across every channel.",
      metric: "$41M influenced",
    },
    {
      icon: <Workflow className="h-4 w-4" />,
      role: "Operations",
      name: "Nova",
      brief: "Executes multi-step back-office workflows with full audit.",
      metric: "94% autonomy",
    },
    {
      icon: <BrainCircuit className="h-4 w-4" />,
      role: "Analyst",
      name: "Orion",
      brief: "Turns raw enterprise data into decisions your teams can trust.",
      metric: "12k queries / day",
    },
  ];

  return (
    <Section
      id="workforce"
      eyebrow="02 · AI Workforce"
      title={<>A workforce that <em className="italic text-holo">never sleeps.</em></>}
      subtitle="Purpose-built agents, engineered for enterprise scale. Each one is deployable, governable, and improves in production."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {agents.map((a, i) => (
          <motion.article
            key={a.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="group glass-surface relative overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-holo)]"
          >
            <div className="absolute inset-0 -z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                 style={{ background: "radial-gradient(circle at 30% 0%, oklch(0.72 0.18 300 / 0.2), transparent 60%)" }} />
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground/[0.05] text-primary">
                  {a.icon}
                </div>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{a.role}</span>
              </div>
              <div className="mt-6 font-display text-2xl tracking-tight">{a.name}</div>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{a.brief}</p>
              <div className="mt-6 flex items-center justify-between border-t border-foreground/5 pt-4">
                <span className="font-mono text-[11px] text-holo-3">{a.metric}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Intelligence Network ---------- */
function IntelligenceNetwork() {
  return (
    <Section
      id="network"
      eyebrow="03 · Enterprise Intelligence Network"
      title={<>One nervous system. <em className="italic text-holo">Every system.</em></>}
      subtitle="MorpheLabs threads reasoning through the tools you already run — CRM, ERP, data warehouse, ticketing, voice — as one governed intelligence layer."
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          {[
            { icon: <Network />, t: "Unified reasoning bus", d: "Every model, tool, and system publishes to the same context stream." },
            { icon: <Shield />, t: "Governed by design", d: "SOC 2, HIPAA, and EU AI Act aligned. Full lineage on every decision." },
            { icon: <Database />, t: "Grounded on your data", d: "Retrieval, embeddings, and policy live inside your perimeter." },
            { icon: <Radio />, t: "Ambient telemetry", d: "Signals flow across the network to keep every agent in sync." },
          ].map((f, i) => (
            <motion.div
              key={f.t}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="flex gap-4"
            >
              <div className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-foreground/[0.05] text-primary">
                {f.icon}
              </div>
              <div>
                <div className="text-[15px] font-medium text-foreground">{f.t}</div>
                <div className="mt-1 text-[13px] text-muted-foreground">{f.d}</div>
              </div>
            </motion.div>
          ))}
        </div>
        <NetworkVisual />
      </div>
    </Section>
  );
}

function NetworkVisual() {
  const nodes = [
    { x: 50, y: 50, label: "Core", primary: true },
    { x: 15, y: 20, label: "CRM" },
    { x: 85, y: 22, label: "ERP" },
    { x: 12, y: 60, label: "Voice" },
    { x: 90, y: 62, label: "Data" },
    { x: 30, y: 88, label: "Ticket" },
    { x: 72, y: 88, label: "Comms" },
  ];
  return (
    <div className="glass-surface relative aspect-square w-full max-w-[560px] justify-self-center overflow-hidden rounded-3xl p-6">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <svg viewBox="0 0 100 100" className="relative h-full w-full">
        <defs>
          <radialGradient id="core">
            <stop offset="0" stopColor="oklch(0.85 0.16 210)" stopOpacity="1" />
            <stop offset="1" stopColor="oklch(0.78 0.14 200)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="link">
            <stop offset="0" stopColor="oklch(0.78 0.14 200 / 0.05)" />
            <stop offset="0.5" stopColor="oklch(0.78 0.14 200 / 0.7)" />
            <stop offset="1" stopColor="oklch(0.72 0.18 300 / 0.05)" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="35" fill="none" stroke="oklch(1 0 0 / 0.05)" />
        <circle cx="50" cy="50" r="22" fill="none" stroke="oklch(1 0 0 / 0.06)" />
        {nodes.slice(1).map((n, i) => (
          <g key={n.label}>
            <line x1="50" y1="50" x2={n.x} y2={n.y} stroke="url(#link)" strokeWidth="0.3" />
            <motion.circle
              cx="50" cy="50" r="0.7"
              fill="oklch(0.85 0.16 210)"
              animate={{ cx: [50, n.x], cy: [50, n.y], opacity: [0, 1, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.35, ease: "easeInOut" }}
            />
          </g>
        ))}
        {nodes.map((n) => (
          <g key={n.label}>
            {n.primary && <circle cx={n.x} cy={n.y} r="14" fill="url(#core)" opacity="0.6" />}
            <circle
              cx={n.x} cy={n.y} r={n.primary ? 2.4 : 1.6}
              fill={n.primary ? "oklch(0.85 0.16 210)" : "oklch(0.24 0.03 260)"}
              stroke="oklch(0.78 0.14 200)" strokeWidth={n.primary ? 0.6 : 0.4}
            />
            <text
              x={n.x} y={n.y + (n.y > 70 ? 6 : -3)}
              textAnchor="middle"
              fontSize="2.4"
              fill="oklch(0.85 0.02 255)"
              fontFamily="var(--font-mono)"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] uppercase tracking-widest text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Globe2 className="h-3 w-3 text-primary" /> Global mesh
        </span>
        <span className="font-mono">7 nodes · 214 links</span>
      </div>
    </div>
  );
}

/* ---------- Intelligence in Motion ---------- */
function IntelligenceInMotion() {
  const stages = [
    { icon: <Layers />, name: "Design", desc: "Co-design agent surfaces, workflows, and guardrails with your teams." },
    { icon: <BrainCircuit />, name: "Train", desc: "Ground models on your data with retrieval, evals, and human review." },
    { icon: <Zap />, name: "Deploy", desc: "Ship to production with typed contracts, canaries, and observability." },
    { icon: <LineChart />, name: "Improve", desc: "Continuously learn from every decision the system makes." },
  ];
  return (
    <Section
      id="pipeline"
      eyebrow="04 · Intelligence in Motion"
      title={<>From concept to production, <em className="italic text-holo">in motion.</em></>}
      subtitle="A deployment pipeline engineered for AI. Each stage is instrumented, reversible, and continuously improving."
    >
      <div className="relative">
        <div className="absolute left-0 right-0 top-9 hidden h-px lg:block"
             style={{ background: "linear-gradient(90deg, transparent, var(--spine-glow), transparent)" }} />
        <div className="grid gap-6 lg:grid-cols-4">
          {stages.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, delay: i * 0.12 }}
              className="relative"
            >
              <div className="relative mx-auto mb-6 flex h-[72px] w-[72px] items-center justify-center rounded-2xl glass-strong text-primary lg:mx-0">
                {s.icon}
                <span className="absolute -top-2 -right-2 rounded-full bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground ring-1 ring-white/10">
                  0{i + 1}
                </span>
              </div>
              <div className="font-display text-xl tracking-tight">{s.name}</div>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{s.desc}</p>
              <div className="mt-4 flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-holo-3">
                <CheckCircle2 className="h-3 w-3" /> Continuous
              </div>
            </motion.div>
          ))}
        </div>

        {/* pipeline stream */}
        <div className="mt-16 glass-surface relative overflow-hidden rounded-2xl p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-muted-foreground">
              <Waves className="h-3.5 w-3.5 text-primary" /> Pipeline stream
            </div>
            <div className="font-mono text-[11px] text-muted-foreground">live</div>
          </div>
          <div className="space-y-1.5">
            {[
              "12:04:22  build#4181  ✓  aria-voice-router deployed to prod",
              "12:04:18  eval#9922   ✓  hallucination-guard passed 100/100",
              "12:04:11  train#0731  ✓  policy-v14 fine-tuned on 2.1M events",
              "12:04:03  route#8801  ↻  nova-ops rolling 20% canary",
            ].map((l, i) => (
              <motion.div
                key={l}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="font-mono text-[12px] text-foreground/85"
              >
                <span className="text-muted-foreground">{l.slice(0, 10)}</span>
                {l.slice(10)}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------- Intelligence Delivered ---------- */
function IntelligenceDelivered() {
  const cases = [
    {
      sector: "Healthcare", tag: "Voice + Intake",
      title: "Every patient call answered, triaged, and scheduled.",
      challenge: "A multi-site clinic network was losing 34% of after-hours calls and burning nurses on intake calls.",
        solution: "Deployed Aria voice agents with HIPAA-grounded retrieval for symptom triage, scheduling, and warm handoff to on-call clinicians.",
      stack: ["Voice", "RAG", "FastAPI", "LangGraph"],
      outcome: "0 missed calls · 22% more appointments booked",
      time: "312 hrs / week saved",
      autonomy: 91,
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=70",
    },
    {
      sector: "Home Services", tag: "Automation + CRM",
      title: "From inbound lead to dispatched crew in 90 seconds.",
      challenge: "A regional HVAC operator lost bookings to competitors who called back first — average lead response was 4h 12m.",
      solution: "Built a lead-response pipeline: voice qualification, calendar routing, GoHighLevel sync, and same-day dispatch confirmation.",
      stack: ["n8n", "GoHighLevel", "OpenAI", "Twilio"],
      outcome: "3.4× booked revenue · +28% close rate",
      time: "58 hrs / week saved",
      autonomy: 87,
      image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=70",
    },
    {
      sector: "Legal", tag: "Agents + Docs",
      title: "Contract review at associate quality, in minutes.",
      challenge: "A mid-market firm was billing 60% of associate time on first-pass NDA and MSA review — a margin-eroding treadmill.",
      solution: "Deployed Orion analyst agents with clause-level retrieval, redline drafting, and partner-facing risk memos.",
      stack: ["Claude", "Vector DB", "Python", "Next.js"],
      outcome: "1,240 contracts / mo · 96% clause accuracy",
      time: "184 hrs / week saved",
      autonomy: 78,
      image: "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?auto=format&fit=crop&w=900&q=70",
    },
    {
      sector: "Fitness", tag: "Concierge + Growth",
      title: "A concierge that trains, retains, and re-books.",
      challenge: "A boutique studio chain had 62% first-visit drop-off and no channel to re-engage lapsed members.",
      solution: "Shipped a mobile concierge agent for programming, motivation, and win-back — trained on the studio's own coaching playbook.",
      stack: ["React Native", "OpenAI", "MongoDB", "Node"],
      outcome: "+41% retention · 2.1× LTV lift",
      time: "84 hrs / week saved",
      autonomy: 82,
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=70",
    },
    {
      sector: "Real Estate", tag: "Voice + Pipeline",
      title: "Every listing inquiry answered like the top agent.",
      challenge: "A brokerage was letting 71% of after-hours inquiries decay before an agent could respond in the morning.",
      solution: "Deployed a voice + chat concierge that qualifies buyers, books showings, and syncs to the brokerage CRM in real time.",
      stack: ["Voice", "LangChain", "Gemini", "n8n"],
      outcome: "+52% qualified showings · 8m median response",
      time: "126 hrs / week saved",
      autonomy: 89,
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=70",
    },
  ];
  return (
    <Section
      id="delivered"
      eyebrow="05 · Intelligence Delivered"
      title={<>Signals from the <em className="italic text-holo">real world.</em></>}
      subtitle="Selected work with enterprises deploying MorpheLabs across their core operations."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {cases.map((c, i) => (
          <motion.article
            key={c.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.9, delay: i * 0.1 }}
            className="group glass-surface relative flex flex-col overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-holo)]"
          >
            <div className="relative -mx-6 -mt-6 mb-5 h-40 overflow-hidden">
              <img
                src={c.image}
                alt={`${c.sector} — ${c.title}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/20 to-transparent" />
              <div className="absolute left-4 top-4 rounded-full bg-background/80 px-2.5 py-1 text-[10px] uppercase tracking-widest text-foreground backdrop-blur">
                {c.sector}
              </div>
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              style={{ background: "radial-gradient(circle at 20% 0%, oklch(0.72 0.18 300 / 0.18), transparent 55%)" }}
            />
            <div className="relative z-10 flex flex-1 flex-col">
              <div className="flex items-center justify-end text-[10px] uppercase tracking-widest text-muted-foreground">
                <span className="rounded-full border border-foreground/10 px-2 py-0.5">{c.tag}</span>
              </div>
              <h3 className="mt-5 font-display text-[24px] leading-[1.1] tracking-tight">{c.title}</h3>
              <dl className="mt-5 space-y-3 text-[12.5px] leading-relaxed">
                <div>
                  <dt className="text-[10px] uppercase tracking-widest text-muted-foreground">Challenge</dt>
                  <dd className="mt-1 text-foreground/85">{c.challenge}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-widest text-muted-foreground">Solution</dt>
                  <dd className="mt-1 text-foreground/85">{c.solution}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-widest text-muted-foreground">AI Stack</dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {c.stack.map((s) => (
                      <span key={s} className="rounded-md border border-foreground/10 bg-foreground/[0.03] px-2 py-0.5 font-mono text-[10.5px] text-foreground/80">{s}</span>
                    ))}
                  </dd>
                </div>
              </dl>
              <div className="mt-6 border-t border-foreground/5 pt-5">
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Business Outcome</div>
                <div className="mt-1 font-display text-[18px] tracking-tight text-holo">{c.outcome}</div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-foreground/[0.03] p-3">
                  <div className="flex items-center gap-1.5 text-[9.5px] uppercase tracking-widest text-muted-foreground">
                    <Clock className="h-3 w-3 text-primary" /> Time saved
                  </div>
                  <div className="mt-1 font-mono text-[12.5px] text-foreground/90">{c.time}</div>
                </div>
                <div className="rounded-lg bg-foreground/[0.03] p-3">
                  <div className="flex items-center gap-1.5 text-[9.5px] uppercase tracking-widest text-muted-foreground">
                    <Gauge className="h-3 w-3 text-primary" /> Automation
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-foreground/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${c.autonomy}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.4, delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full"
                        style={{ background: "var(--gradient-holo)" }}
                      />
                    </div>
                    <span className="font-mono text-[11px] text-foreground/85">{c.autonomy}%</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Technology Mesh ---------- */
function TechnologyMesh() {
  const layers = [
    { h: "Reasoning", items: ["OpenAI", "Claude", "Gemini", "LangChain", "LangGraph"] },
    { h: "Foundation", items: ["Python", "PyTorch", "TensorFlow", "FastAPI", "Node"] },
    { h: "Memory", items: ["Vector DB", "RAG", "MongoDB", "Postgres"] },
    { h: "Surfaces", items: ["Next.js", "React", "React Native", "Flutter", "Laravel"] },
    { h: "Orchestration", items: ["n8n", "GoHighLevel", "Shopify", "WordPress"] },
  ];
  return (
    <Section
      eyebrow="03.5 · Composable Stack"
      title={<>Every layer, <em className="italic text-holo">quietly composable.</em></>}
      subtitle="We assemble best-in-class models, frameworks, and surfaces into a single production-grade fabric — chosen per problem, not per fashion."
    >
      <div className="glass-surface relative overflow-hidden rounded-3xl p-6 md:p-10">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative grid gap-6 md:grid-cols-5">
          {layers.map((l, li) => (
            <motion.div
              key={l.h}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, delay: li * 0.08 }}
              className="relative"
            >
              <div className="mb-4 flex items-center gap-2 text-[10.5px] uppercase tracking-widest text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary spine-glow" />
                {l.h}
              </div>
              <ul className="space-y-1.5">
                {l.items.map((it, ii) => (
                  <li
                    key={it}
                    className="group flex items-center justify-between rounded-lg border border-foreground/5 bg-foreground/[0.025] px-3 py-2 font-mono text-[12px] text-foreground/85 transition-all duration-300 hover:border-foreground/15 hover:bg-foreground/[0.05]"
                    style={{ animation: `breathe ${5 + ((li + ii) % 4)}s ease-in-out ${(li + ii) * 0.15}s infinite` }}
                  >
                    <span>{it}</span>
                    <span className="h-1 w-1 rounded-full bg-primary/60 transition-all group-hover:w-4 group-hover:bg-primary" />
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        <div className="relative mt-8 flex items-center justify-between border-t border-foreground/5 pt-5 text-[10.5px] uppercase tracking-widest text-muted-foreground">
          <span>Chosen per problem, not per fashion</span>
          <span className="font-mono">22 primitives · 1 fabric</span>
        </div>
      </div>
    </Section>
  );
}

/* ---------- Command Center CTA ---------- */
function CommandCenter() {
  const suggestions = [
    "Automate every inbound patient call",
    "Draft & redline NDAs in minutes",
    "Turn cold leads into booked showings",
    "Deploy a voice concierge this month",
  ];
  const [prompt, setPrompt] = useState("");
  return (
    <Section
      id="command"
      eyebrow="06 · Command Center"
      title={<>Step into the <em className="italic text-holo">command center.</em></>}
      subtitle="A 30-minute working session with our architects. We map your operations, pick the highest-leverage surface, and prototype in your environment."
    >
      <div className="relative mx-auto max-w-4xl">
        <div
          aria-hidden
          className="absolute -inset-10 -z-10 opacity-60 blur-3xl"
          style={{ background: "var(--gradient-holo)" }}
        />
        <div className="glass-strong overflow-hidden rounded-3xl p-8 md:p-12">
          <div className="flex items-center justify-between text-[10.5px] uppercase tracking-widest text-muted-foreground">
            <div className="flex items-center gap-2">
              <Terminal className="h-3.5 w-3.5 text-primary" />
              morphe.os · command console
            </div>
            <div className="flex items-center gap-1.5 font-mono">
              <span className="h-1.5 w-1.5 rounded-full bg-primary spine-glow animate-breathe" />
              awaiting instruction
            </div>
          </div>

          <h3 className="mt-8 font-display text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.05] tracking-tight text-gradient">
            What would you like to automate?
          </h3>
          <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
            Describe the operation. Our architects will return a working prototype in your environment — usually within two weeks.
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-3 transition-colors focus-within:border-foreground/25 focus-within:bg-foreground/[0.05]"
          >
            <div className="flex items-start gap-3">
              <span className="mt-2 font-mono text-primary">›</span>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={3}
                placeholder="e.g. Answer every after-hours patient call, triage, and book same-week appointments."
                aria-label="Describe what you want to automate"
                className="min-h-[72px] flex-1 resize-none bg-transparent px-1 py-2 font-mono text-[13.5px] leading-relaxed text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-foreground/5 pt-3">
              <div className="flex flex-wrap gap-1.5">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setPrompt(s)}
                    className="rounded-full border border-foreground/10 bg-foreground/[0.02] px-2.5 py-1 text-[11px] text-muted-foreground transition-all hover:border-foreground/25 hover:bg-foreground/[0.06] hover:text-foreground"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button
                type="submit"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-[12.5px] font-medium text-background transition-transform hover:scale-[1.02]"
              >
                Send to architects
                <CornerDownLeft className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.02]"
            >
              Book consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-foreground/[0.02] px-6 py-3 text-sm text-foreground transition-colors hover:bg-foreground/[0.06]"
            >
              Request instant demo
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[11px] uppercase tracking-widest text-muted-foreground">
            <span>SOC 2 Type II</span>
            <span>·</span>
            <span>HIPAA aligned</span>
            <span>·</span>
            <span>EU AI Act ready</span>
            <span>·</span>
            <span>Deployed in 40+ enterprises</span>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  const cols = [
    { h: "Platform", l: ["Voice", "Workflows", "Intelligence", "Command Center"] },
    { h: "Solutions", l: ["Financial Services", "Insurance", "Industrial", "Healthcare"] },
    { h: "Company", l: ["About", "Research", "Careers", "Press"] },
    { h: "Resources", l: ["Docs", "Security", "Trust", "Contact"] },
  ];
  return (
    <footer className="relative border-t border-foreground/5 px-6 pb-10 pt-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <div className="flex items-center gap-2.5">
              <SpineMark />
              <span className="text-[15px] font-medium tracking-tight">MorpheLabs</span>
            </div>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
              An operating system for enterprise AI. Engineered end to end, deployed in your perimeter.
            </p>
            <div className="mt-6 flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary spine-glow animate-breathe" />
              All systems nominal
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <div className="mb-4 text-[11px] uppercase tracking-widest text-muted-foreground">{c.h}</div>
              <ul className="space-y-2">
                {c.l.map((i) => (
                  <li key={i}>
                    <a href="#" className="text-[13px] text-foreground/80 transition-colors hover:text-foreground">{i}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-foreground/5 pt-6 md:flex-row">
          <div className="font-mono text-[11px] text-muted-foreground">
            © {new Date().getFullYear()} MorpheLabs · Intelligence, engineered.
          </div>
          <div className="flex items-center gap-5 text-[11px] text-muted-foreground">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Security</a>
          </div>
        </div>
      </div>

      {/* footer wordmark */}
      <div aria-hidden className="pointer-events-none mt-16 select-none overflow-hidden">
        <div className="font-display text-[clamp(6rem,20vw,20rem)] leading-none tracking-tight text-transparent"
             style={{ WebkitTextStroke: "1px oklch(1 0 0 / 0.08)" }}>
          MorpheLabs
        </div>
      </div>
    </footer>
  );
}

/* keep unused hint silenced */
export const _hint = AnimatePresence;