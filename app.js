const BLUEPRINT_DESCRIPTIONS = {
  "YouTuber Hub|Custom Audio & Micro-UI":
    "Spotlight your videos, add custom Web Audio sound effects, and send fans straight to what you own.",
  "YouTuber Hub|Zero-Cost Video Miniplayer":
    "Pair Shorts hooks with a clean hub and compact miniplayer embeds so viewers keep exploring without leaving your site.",
  "YouTuber Hub|Satire & Custom States":
    "Turn dry announcements into interactive jokes and custom UI states that match your channel's voice.",
  "Creator / Influencer Hub|Custom Audio & Micro-UI":
    "A personal home base with tactile micro-interactions instead of a cramped link-in-bio page.",
  "Creator / Influencer Hub|Zero-Cost Video Miniplayer":
    "Showcase clips, galleries, and links under your own domain without renting space from a single social feed.",
  "Creator / Influencer Hub|Satire & Custom States":
    "Stand out from generic creator templates with memorable copy, custom states, and zero platform censorship.",
  "Business & Brand Site|Custom Audio & Micro-UI":
    "Give customers a fast, hand-coded site with subtle interactive feedback and 100% code ownership.",
  "Business & Brand Site|Zero-Cost Video Miniplayer":
    "Feature product walk-throughs and media cleanly while keeping hosting lean and pages fast.",
  "Business & Brand Site|Satire & Custom States":
    "Sharp, human-written positioning and interactive UI states that beat cookie-cutter templates."
};

let activeBase = "YouTuber Hub";
let activeFlavor = "Custom Audio & Micro-UI";

const blueprintTitle = document.getElementById("blueprintTitle");
const blueprintDesc = document.getElementById("blueprintDesc");
const modal = document.getElementById("commissionModal");
const selectedOfferInput = document.getElementById("selectedOffer");
const formFeedback = document.getElementById("formFeedback");

function updateBlueprint() {
  const key = `${activeBase}|${activeFlavor}`;
  blueprintTitle.textContent = `${activeBase} + ${activeFlavor}`;
  blueprintDesc.textContent =
    BLUEPRINT_DESCRIPTIONS[key] ||
    "Hand-coded HTML, CSS, and JavaScript tailored to your audience with full source ownership.";
}

document.querySelectorAll("#baseOptions .chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#baseOptions .chip").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    activeBase = btn.dataset.base;
    updateBlueprint();
  });
});

document.querySelectorAll("#flavorOptions .chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#flavorOptions .chip").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    activeFlavor = btn.dataset.flavor;
    updateBlueprint();
  });
});

updateBlueprint();

// Live Showcase Demos
const demoStage = document.getElementById("demoStage");
const demoAddress = document.getElementById("demoAddress");
const demoBadge = document.getElementById("demoBadge");

function playTone(freq = 523.25, duration = 0.14) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  const ctx = new AudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.08, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

const DEMOS = {
  cats: {
    url: "https://novaflash.studio/demos/cats-world",
    badge: "Zero-Cost Media Hub",
    render() {
      demoStage.innerHTML = `
        <div class="demo-panel">
          <div>
            <h3>Cat's World — Creator Media Hub</h3>
            <p>Built for communities and creators who want a playful home base and lightweight media embeds without paying heavy platform fees.</p>
          </div>
          <div class="demo-widget">
            <p style="margin:0 0 0.5rem;font-weight:700;font-size:0.9rem;">Miniplayer Queue</p>
            <button type="button" class="btn btn-sm btn-primary" id="catClipBtn">Cycle Featured Clip</button>
            <p id="catClipStatus" style="margin:0.6rem 0 0;font-size:0.85rem;color:#55545e;">Active: "Cat Lounge Intro (0:15)"</p>
          </div>
        </div>
      `;
      const clips = [
        '"Cat Lounge Intro (0:15)"',
        '"Zero-Cost Embeds Showcase"',
        '"Community Fan Spotlight"'
      ];
      let idx = 0;
      document.getElementById("catClipBtn").addEventListener("click", () => {
        idx = (idx + 1) % clips.length;
        document.getElementById("catClipStatus").textContent = `Active: ${clips[idx]}`;
      });
    }
  },
  brooker: {
    url: "https://novaflash.studio/demos/brooker-eats",
    badge: "Satirical Interactive UI",
    render() {
      demoStage.innerHTML = `
        <div class="demo-panel">
          <div>
            <h3>Brooker Eats — Personality-Driven Landing Page</h3>
            <p>Proves how humor, custom copy, and interactive state changes keep visitors scrolling and clicking instead of bouncing.</p>
          </div>
          <div class="demo-widget">
            <p style="margin:0 0 0.5rem;font-weight:700;font-size:0.9rem;">Add-On Chaos Meter</p>
            <button type="button" class="btn btn-sm btn-primary" id="brookerAddBtn">+ Add Extra Side</button>
            <p id="brookerTotal" style="margin:0.6rem 0 0;font-size:0.85rem;color:#55545e;">Items queued: 1 • Vibe: Peak</p>
          </div>
        </div>
      `;
      let count = 1;
      document.getElementById("brookerAddBtn").addEventListener("click", () => {
        count += 1;
        document.getElementById("brookerTotal").textContent = `Items queued: ${count} • Vibe: Peak`;
      });
    }
  },
  hyrule: {
    url: "https://novaflash.studio/demos/hyrulean-songbook",
    badge: "Pure JS Web Audio",
    render() {
      demoStage.innerHTML = `
        <div class="demo-panel">
          <div>
            <h3>Hyrulean Songbook — Synthesized Browser Audio</h3>
            <p>No MP3 bloat required—custom notes and sound effects synthesized live in JavaScript right inside the browser.</p>
          </div>
          <div class="demo-widget">
            <p style="margin:0 0 0.5rem;font-weight:700;font-size:0.9rem;">Play Synth Notes</p>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-ghost note-btn" data-freq="440">A4</button>
              <button type="button" class="btn btn-sm btn-ghost note-btn" data-freq="554.37">C#5</button>
              <button type="button" class="btn btn-sm btn-primary note-btn" data-freq="659.25">E5</button>
            </div>
          </div>
        </div>
      `;
      document.querySelectorAll(".note-btn").forEach((b) => {
        b.addEventListener("click", () => playTone(Number(b.dataset.freq), 0.18));
      });
    }
  },
  retro: {
    url: "https://novaflash.studio/demos/blast-and-matrix",
    badge: "Multi-Theme Switcher",
    render() {
      demoStage.innerHTML = `
        <div class="demo-panel">
          <div>
            <h3>Blast &amp; Matrix — Console Era Hub</h3>
            <p>Instant theme switching across classic console palettes—showing how a brand or fan hub can shift moods in one click.</p>
          </div>
          <div class="demo-widget" id="retroBox">
            <p style="margin:0 0 0.5rem;font-weight:700;font-size:0.9rem;">Switch Era Palette</p>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-primary retro-theme" data-bg="#1d4ed8" data-fg="#ffffff">Genesis</button>
              <button type="button" class="btn btn-sm btn-ghost retro-theme" data-bg="#6d28d9" data-fg="#ffffff">SNES</button>
              <button type="button" class="btn btn-sm btn-ghost retro-theme" data-bg="#65a30d" data-fg="#111827">Game Boy</button>
            </div>
          </div>
        </div>
      `;
      const box = document.getElementById("retroBox");
      document.querySelectorAll(".retro-theme").forEach((btn) => {
        btn.addEventListener("click", () => {
          box.style.background = btn.dataset.bg;
          box.style.color = btn.dataset.fg;
          playTone(587.33, 0.1);
        });
      });
    }
  }
};

function loadDemo(key) {
  const demo = DEMOS[key] || DEMOS.cats;
  demoAddress.textContent = demo.url;
  demoBadge.textContent = demo.badge;
  demo.render();
}

document.querySelectorAll(".tab-btn").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    loadDemo(tab.dataset.demo);
  });
});

loadDemo("cats");

// Modal Controls
function openCommissionModal(offerLabel) {
  selectedOfferInput.value = offerLabel;
  formFeedback.textContent = "";
  modal.hidden = false;
  document.getElementById("creatorName").focus();
}

function closeCommissionModal() {
  modal.hidden = true;
}

document.getElementById("openModalTop").addEventListener("click", () => {
  openCommissionModal(`${activeBase} + ${activeFlavor}`);
});

document.getElementById("openModalFooter").addEventListener("click", () => {
  openCommissionModal(`${activeBase} + ${activeFlavor}`);
});

document.getElementById("commissionBlueprintBtn").addEventListener("click", () => {
  openCommissionModal(`${activeBase} + ${activeFlavor}`);
});

document.querySelectorAll(".select-tier").forEach((btn) => {
  btn.addEventListener("click", () => {
    openCommissionModal(btn.dataset.tier);
  });
});

document.getElementById("closeModalBtn").addEventListener("click", closeCommissionModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeCommissionModal();
});

document.getElementById("commissionForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("creatorName").value.trim();
  const offer = selectedOfferInput.value;
  formFeedback.textContent = `Brief ready for ${name} (${offer}). Copy this into a comment, DM, or Contra link to lock in your build!`;
});