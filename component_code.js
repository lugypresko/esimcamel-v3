import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Globe2, X } from "lucide-react";

/**
 * eSIMCamel – Concept 3: "The Meme That Converts"
 * Debug build – fully self-contained.
 *
 * Fixes:
 *  - Defines every referenced component in-file (Hero, CamelVisual, FAQ, Footer, StickyCTA, PurchaseModal, NeonButton, App).
 *  - Uses public-path image ("/camel-hero.png"); hides the visual entirely if it 404s (no layout jank).
 *  - JS-only (no TypeScript annotations) for sandbox build stability.
 *  - Adds dev-only runtime self-tests to catch copy/CTA regressions (acts as our lightweight test suite).
 *
 * Brand constraints preserved:
 *  - Primary CTA: "Get the Camel Pass – $99 One-Time" (centralized in CTA_LABEL).
 *  - Tone: dry humor on the surface, serious utility underneath.
 *  - Promise: 200+ countries, LTE/5G, no subscription.
 */

// ------------------- Constants & Design Tokens -------------------
export const CTA_LABEL = "Get the Camel Pass – $99 One-Time";

const COL = {
  matte: "#0A0A0A",
  ink: "#111111",
  neonTeal: "#2AF4FF",
  neonPink: "#FF3FA4",
  white: "#FFFFFF",
};

// ------------------- Analytics (stub) -------------------
const useTracker = () => ({
  track: (event, data) => console.log(`[TRACK] ${event}`, data || {}),
});

// ------------------- Dev Self-Tests (acts as lightweight test cases) -------------------
function runSelfTests() {
  try {
    // Test #1: CTA label exists at least 3 times (hero, sticky, footer)
    const buttons = Array.from(document.querySelectorAll("button"));
    const exactCTAs = buttons.filter((b) => b.innerText.trim() === CTA_LABEL);
    if (exactCTAs.length >= 3) {
      console.info(`[TEST PASS] CTA occurrences: ${exactCTAs.length} (>=3)`);
    } else {
      console.warn(`[TEST FAIL] Found ${exactCTAs.length} CTA occurrences (<3). Add more placements.`);
    }

    // Test #2: Hero headline present (with non-breaking hyphen in Wi‑Fi)
    const headlineOK = /The camel doesn’t wait for Wi‑Fi\./.test(document.body.innerText);
    headlineOK ? console.info("[TEST PASS] Hero headline present.") : console.warn("[TEST FAIL] Hero headline missing/changed.");

    // Test #3: Coverage promise mentions 200+ countries
    const coverageOK = /200\+ countries/.test(document.body.innerText);
    coverageOK ? console.info("[TEST PASS] Coverage promise (200+ countries) present.") : console.warn("[TEST FAIL] Coverage promise missing.");

    // Test #4: FAQ refund punchline present
    const refundOK = /If you change your mind, the camel keeps it\./.test(document.body.innerText);
    refundOK ? console.info("[TEST PASS] Refund punchline present.") : console.warn("[TEST FAIL] Refund punchline missing.");
  } catch (e) {
    console.error("[TEST ERROR]", e);
  }
}

// ------------------- UI Primitives -------------------
function NeonButton({ label, onClick, size = "lg", block = false }) {
  const pad = size === "lg" ? "py-3 px-5" : size === "md" ? "py-2.5 px-4" : "py-2 px-3";
  return (
    <button
      onClick={onClick}
      className={`rounded-2xl ${pad} ${block ? "w-full" : ""} font-semibold tracking-tight transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2`}
      style={{
        background: COL.matte,
        color: COL.white,
        boxShadow: `0 0 0.5rem ${COL.neonPink}66, 0 0 1.25rem ${COL.neonTeal}66`,
        border: `1px solid ${COL.neonTeal}`,
        textShadow: `0 0 8px ${COL.neonTeal}88`,
      }}
    >
      {label}
    </button>
  );
}

function StickyCTA({ onClick }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden" style={{ background: COL.matte, borderTop: `1px solid #1a1a1a` }}>
      <div className="mx-auto max-w-screen-sm px-4 py-3 flex items-center gap-3">
        <div className="text-[13px] text-white/80 leading-tight">
          <div className="font-semibold">Roaming is dead.</div>
          <div className="opacity-80">{CTA_LABEL}</div>
        </div>
        <div className="ml-auto">
          <NeonButton label={CTA_LABEL} size="sm" onClick={onClick} />
        </div>
      </div>
    </div>
  );
}

function PurchaseModal({ open, onClose }) {
  const { track } = useTracker();
  const [email, setEmail] = useState("");
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center" aria-modal="true" role="dialog">
      <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.6)" }} onClick={onClose} />
      <div className="relative w-full md:max-w-lg rounded-3xl m-0 md:m-6 overflow-hidden" style={{ background: COL.ink, border: `1px solid ${COL.neonTeal}` }}>
        <div className="p-5 md:p-6">
          <div className="flex items-start gap-3">
            <div className="shrink-0 mt-1" aria-hidden>
              <Globe2 size={24} color={COL.neonTeal} />
            </div>
            <div>
              <h3 className="text-white text-2xl md:text-3xl font-bold tracking-tight">{CTA_LABEL}</h3>
              <p className="text-white/80 mt-2 text-sm md:text-base">We’ll email your eSIM QR + setup. No subscription—ever.</p>
            </div>
            <button onClick={onClose} className="ml-auto text-white/60 hover:text-white" aria-label="Close">
              <X />
            </button>
          </div>

          <div className="mt-5 grid gap-4">
            <label className="text-sm text-white/80" htmlFor="email">Where should we send your eSIM QR?</label>
            <input
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@nomad.world"
              className="w-full rounded-xl bg-black/60 border border-white/15 text-white placeholder-white/30 px-4 py-3 focus:outline-none focus:ring-2"
              style={{ outlineColor: COL.neonTeal, boxShadow: `0 0 0 0 ${COL.neonTeal}` }}
            />
            <NeonButton
              label="Continue to Checkout"
              onClick={() => {
                track("checkout:start", { email });
                alert("Demo only: proceed to checkout flow.");
              }}
              block
            />
            <p className="text-[12px] text-white/50">Used only for QR delivery + receipts. Works in 200+ countries. LTE/5G. MVNO-backed.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ------------------- Content Sections -------------------
function CamelVisual() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <div className="flex justify-center items-center">
      <img
        src="/camel-hero.png"
        alt="Camel mascot"
        className="max-h-80 w-auto object-contain rounded-3xl border border-white/10 shadow-lg"
        onError={() => setVisible(false)}
      />
    </div>
  );
}

function Hero({ onCTA }) {
  return (
    <header className="relative overflow-hidden" style={{ background: COL.ink }}>
      <div className="mx-auto max-w-screen-xl px-4 md:px-6 pt-14 pb-20 md:pt-20 md:pb-28 grid md:grid-cols-2 gap-10 items-center">
        <div className="max-w-screen-md">
          <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 border text-[12px]" style={{ borderColor: COL.neonTeal, color: COL.neonTeal }}>
            <span className="h-2 w-2 rounded-full" style={{ background: COL.neonTeal }} /> Roaming is dead
          </div>
          <h1 className="text-white font-extrabold tracking-tight mt-4" style={{ fontSize: "clamp(2.2rem, 6vw, 4.2rem)", lineHeight: 1.05 }}>
            The camel doesn’t wait for Wi‑Fi.
          </h1>
          <p className="text-white/90 mt-3 md:mt-4 text-lg md:text-xl max-w-prose">
            The joke is the hook. The tech is the hold. eSIMCamel connects you to cellular coverage in over 200+ countries with one move.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <NeonButton label={CTA_LABEL} onClick={onCTA} />
            <button className="rounded-2xl px-4 py-3 border border-white/15 text-white/70 hover:text-white hover:bg-white/5">
              Learn how it works
            </button>
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2 text-white/80 text-sm">
            <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-2">Instant eSIM QR by email</div>
            <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-2">200+ countries, LTE/5G</div>
            <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-2">No subscription. One-time.</div>
          </div>
          <div className="mt-6 text-[12px] text-white/50">If you change your mind, the camel keeps it.</div>
        </div>

        {/* Camel Visual (image hidden if error) */}
        <CamelVisual />
      </div>
    </header>
  );
}

function FAQ({ onCTA }) {
  const rows = [
    { q: "Is this real?", a: "Sadly, yes. The camel is serious about continuity." },
    { q: "Refunds?", a: "If you change your mind, the camel keeps it." },
    { q: "Does it actually work?", a: "Yes. 200+ countries. LTE/5G. MVNO-backed. The joke stops at the tech." },
    { q: "Subscriptions?", a: "No. $99 one-time. Because freedom shouldn’t have a renewal." },
  ];
  return (
    <section className="mx-auto max-w-screen-md px-4 md:px-6 py-10 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl"
        style={{ background: COL.matte, border: `1px solid ${COL.neonPink}` }}
      >
        <div className="p-5 md:p-8">
          <h3 className="text-white text-2xl md:text-3xl font-extrabold tracking-tight">Questions, answered dry.</h3>
          <div className="mt-4 divide-y divide-white/10">
            {rows.map((r) => (
              <details key={r.q} className="group">
                <summary className="cursor-pointer list-none py-4 text-white/90 flex items-center justify-between">
                  <span className="font-medium">{r.q}</span>
                  <span className="text-white/40 group-open:rotate-45 transition">+</span>
                </summary>
                <div className="pb-4 text-white/70">{r.a}</div>
              </details>
            ))}
          </div>
          <div className="mt-6">
            <NeonButton label={CTA_LABEL} onClick={onCTA} />
            <div className="text-[12px] text-white/50 mt-2">You’re not buying data. You’re buying the right to keep living when the plane lands.</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Footer({ onCTA }) {
  return (
    <footer className="mt-8 md:mt-16" style={{ background: COL.ink }}>
      <div className="mx-auto max-w-screen-md px-4 md:px-6 py-10 md:py-14">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div>
            <div className="text-white text-2xl font-extrabold tracking-tight">Roaming is dead.</div>
            <div className="text-white/60 text-sm">Join the Seamless Empire.</div>
          </div>
          <div className="md:ml-auto">
            <NeonButton label={CTA_LABEL} onClick={onCTA} />
            <div className="text-[12px] text-white/50 mt-2">No subscription. One-time. Freedom from Wi‑Fi hunting.</div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ------------------- App -------------------
export default function App() {
  const { track } = useTracker();
  const [open, setOpen] = useState(false);
  const openCheckout = () => {
    track("cta:open");
    setOpen(true);
  };

  useEffect(() => {
    // dev-only smoke tests
    if (typeof window !== "undefined" && /localhost|127\.0\.0\.1/.test(location.host)) {
      setTimeout(runSelfTests, 120);
    }
  }, []);

  return (
    <div className="min-h-screen" style={{ background: COL.matte }}>
      {/* Top bar (desktop) */}
      <div className="hidden md:block sticky top-0 z-40" style={{ background: COL.ink, borderBottom: "1px solid #171717" }}>
        <div className="mx-auto max-w-screen-xl px-6 py-3 flex items-center gap-4">
          <div className="text-white/80 font-semibold tracking-tight">eSIMCamel</div>
          <div className="ml-auto flex items-center gap-3">
            <NeonButton label={CTA_LABEL} size="md" onClick={openCheckout} />
          </div>
        </div>
      </div>

      <Hero onCTA={openCheckout} />
      <FAQ onCTA={openCheckout} />
      <Footer onCTA={openCheckout} />

      {/* Sticky CTA for mobile */}
      <StickyCTA onClick={openCheckout} />

      <PurchaseModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
