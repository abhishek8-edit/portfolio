/* ==========================================================================
   Portfolio Configuration — Update with real videos, links & endpoints
   ========================================================================== */
const PORTFOLIO_CONFIG = {
  showreel: {
    title: "Cinematic Showreel — Abhishek",
    categoryLabel: "Showreel",
    format: "16:9 · 1080p (00:45)",
    description:
      "45-second cinematic showreel showcasing short-form hooks, YouTube storytelling, motion graphics, and sound design.",
    videoUrl: "assets/cinematic-showreel.mp4"
  },
  // Add a Formspree or Web3Forms endpoint URL to enable live form submissions:
  contactFormEndpoint: "",
  channels: {
    whatsappUrl: "https://wa.me/918743900268?text=Hi%20Abhishek%2C%20I%27d%20like%20to%20discuss%20a%20video%20editing%20project.",
    email: "abhishek.work628@gmail.com",
    instagramUrl: "",
    youtubeUrl: ""
  }
};

/* ==========================================================================
   Featured Projects — Honest editable placeholders across 6 categories
   Categories: shorts-reels | youtube-longform | talking-head | gaming-edits | motion-graphics | content-clipping
   ========================================================================== */
const PROJECT_SLOTS = [
  {
    id: "slot-shorts-1",
    category: "shorts-reels",
    categoryLabel: "Shorts & Reels",
    format: "9:16 Vertical",
    title: "Shorts & Reels — Placeholder 01",
    description:
      "Reserved slot for a fast-paced vertical edit with punchy hooks, dynamic captions, and sound effects.",
    thumbnailUrl: "",
    videoUrl: ""
  },
  {
    id: "slot-longform-1",
    category: "youtube-longform",
    categoryLabel: "YouTube Long-Form",
    format: "16:9 Widescreen",
    title: "YouTube Long-Form — Placeholder 02",
    description:
      "Reserved slot for a storytelling-driven YouTube edit with clean cuts, B-roll integration, and pacing.",
    thumbnailUrl: "",
    videoUrl: ""
  },
  {
    id: "slot-talking-head-1",
    category: "talking-head",
    categoryLabel: "Talking-Head",
    format: "16:9 / 9:16",
    title: "Talking-Head Edit — Placeholder 03",
    description:
      "Reserved slot for a creator talking-head video featuring clean cuts, punch-ins, and dynamic captions.",
    thumbnailUrl: "",
    videoUrl: ""
  },
  {
    id: "slot-gaming-1",
    category: "gaming-edits",
    categoryLabel: "Gaming Edits",
    format: "16:9 / 9:16",
    title: "Gaming Edit — Placeholder 04",
    description:
      "Reserved slot for a high-energy gaming montage or streamer highlight edit with SFX and pacing.",
    thumbnailUrl: "",
    videoUrl: ""
  },
  {
    id: "slot-motion-1",
    category: "motion-graphics",
    categoryLabel: "Motion Graphics",
    format: "16:9 / 9:16",
    title: "Motion Graphics — Placeholder 05",
    description:
      "Reserved slot for animated graphics, kinetic typography, and keyframe-driven visual storytelling.",
    thumbnailUrl: "",
    videoUrl: ""
  },
  {
    id: "slot-clipping-1",
    category: "content-clipping",
    categoryLabel: "Content Clipping",
    format: "9:16 Vertical",
    title: "Content Clipping — Placeholder 06",
    description:
      "Reserved slot for a highlight clip repurposed from a long-form video, stream, or creator session.",
    thumbnailUrl: "",
    videoUrl: ""
  }
];

/* ==========================================================================
   DOM References
   ========================================================================== */
const scrollProgress = document.getElementById("scrollProgress");
const heroSection = document.getElementById("home");
const heroPreviewCard = document.getElementById("heroPreviewCard");
const showreelVideo = document.getElementById("showreelVideo");
const showreelOverlay = document.getElementById("showreelOverlay");
const playShowreelBtn = document.getElementById("playShowreelBtn");
const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const processTimeline = document.getElementById("processTimeline");
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
const faqList = document.getElementById("faqList");
const contactChannels = document.getElementById("contactChannels");
const channelFeedback = document.getElementById("channelFeedback");
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
const footerSocialNote = document.getElementById("footerSocialNote");
const previewModal = document.getElementById("previewModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalMedia = document.getElementById("modalMedia");
const modalCategory = document.getElementById("modalCategory");
const modalFormat = document.getElementById("modalFormat");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");

document.getElementById("copyrightYear").textContent = new Date().getFullYear();

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
let lastFocusedElement = null;

/* ==========================================================================
   Scroll Progress Bar
   ========================================================================== */
function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? Math.min((scrollTop / maxScroll) * 100, 100) : 0;
  scrollProgress.style.width = `${pct}%`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

/* ==========================================================================
   Staggered Split-Word Headline Reveal
   ========================================================================== */
function initSplitHeadline() {
  const headline = document.querySelector("[data-split-text]");
  if (!headline || prefersReduced) return;

  let wordIdx = 0;
  const wrapWords = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = node.textContent.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const span = document.createElement("span");
          span.className = "split-word";
          span.style.setProperty("--word-idx", wordIdx++);
          span.textContent = part;
          frag.appendChild(span);
        }
      });
      node.replaceWith(frag);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(wrapWords);
    }
  };

  Array.from(headline.childNodes).forEach(wrapWords);
}

/* ==========================================================================
   Hero Spotlight & Subtle Card Tilt + Magnetic Buttons
   ========================================================================== */
function initPointerInteractions() {
  if (prefersReduced || !hasFinePointer) return;

  heroSection.addEventListener("mousemove", (event) => {
    const rect = heroSection.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    heroSection.style.setProperty("--mx", `${x}%`);
    heroSection.style.setProperty("--my", `${y}%`);
  });

  heroPreviewCard.addEventListener("mousemove", (event) => {
    const rect = heroPreviewCard.getBoundingClientRect();
    const rx = ((event.clientY - rect.top) / rect.height - 0.5) * -7;
    const ry = ((event.clientX - rect.left) / rect.width - 0.5) * 7;
    heroPreviewCard.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });

  heroPreviewCard.addEventListener("mouseleave", () => {
    heroPreviewCard.style.transform = "";
  });

  document.querySelectorAll(".magnetic-btn").forEach((btn) => {
    btn.addEventListener("mousemove", (event) => {
      const rect = btn.getBoundingClientRect();
      const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.16;
      btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

/* ==========================================================================
   Render Featured Projects
   ========================================================================== */
function renderProjects(filter = "all") {
  const items =
    filter === "all"
      ? PROJECT_SLOTS
      : PROJECT_SLOTS.filter((item) => item.category === filter);

  projectsGrid.innerHTML = items
    .map(
      (item, idx) => `
      <article
        class="project-card reveal is-visible"
        style="transition-delay: ${Math.min(idx * 45, 220)}ms"
        data-id="${item.id}"
        tabindex="0"
        role="button"
        aria-label="Preview ${item.title}"
      >
        <div class="project-thumb">
          ${
            item.thumbnailUrl
              ? `<img src="${item.thumbnailUrl}" alt="${item.title}" loading="lazy" />`
              : `<span class="project-play" aria-hidden="true">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                     <path d="M8 5v14l11-7z" />
                   </svg>
                 </span>
                 <span class="project-placeholder-note">PLACEHOLDER &middot; VIDEO PENDING</span>`
          }
        </div>
        <div class="project-body">
          <div class="project-meta">
            <span>${item.categoryLabel}</span>
            <span class="project-format">${item.format}</span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
      </article>
    `
    )
    .join("");

  projectsGrid.querySelectorAll(".project-card").forEach((card) => {
    const open = () => {
      const selected = PROJECT_SLOTS.find((item) => item.id === card.dataset.id);
      if (selected) openModal(selected, card);
    };

    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-selected", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    renderProjects(button.dataset.filter);
  });
});

/* ==========================================================================
   Modal Logic
   ========================================================================== */
function openModal(item, triggerEl = null) {
  lastFocusedElement = triggerEl || document.activeElement;
  modalCategory.textContent = item.categoryLabel;
  modalFormat.textContent = item.format;
  modalTitle.textContent = item.title;
  modalDescription.textContent = item.description;

  if (item.videoUrl && item.videoUrl.endsWith(".mp4")) {
    modalMedia.innerHTML = `<video src="${item.videoUrl}" controls autoplay playsinline></video>`;
  } else if (item.videoUrl) {
    modalMedia.innerHTML = `<iframe src="${item.videoUrl}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${item.title}"></iframe>`;
  } else {
    modalMedia.innerHTML = `
      <div class="modal-placeholder">
        <span class="status-tag">RESERVED PLACEHOLDER</span>
        <p>No video file or embed URL has been added yet. Update <code>app.js</code> with your real video URL and thumbnail when ready.</p>
      </div>
    `;
  }

  previewModal.hidden = false;
  document.body.style.overflow = "hidden";
  closeModalBtn.focus();
}

function closeModal() {
  previewModal.hidden = true;
  modalMedia.innerHTML = "";
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function startShowreelPlayback() {
  if (!showreelVideo) {
    openModal(PORTFOLIO_CONFIG.showreel, playShowreelBtn);
    return;
  }
  if (showreelOverlay) showreelOverlay.classList.add("is-hidden");
  showreelVideo.play().catch(() => {
    // Allow manual click on native video controls if autoplay is blocked
  });
}

if (showreelVideo && showreelOverlay) {
  showreelVideo.addEventListener("play", () => showreelOverlay.classList.add("is-hidden"));
  showreelVideo.addEventListener("ended", () => showreelOverlay.classList.remove("is-hidden"));
}

heroPreviewCard.addEventListener("click", () => {
  document.getElementById("showreel").scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  startShowreelPlayback();
});

heroPreviewCard.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    document.getElementById("showreel").scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    startShowreelPlayback();
  }
});

playShowreelBtn.addEventListener("click", startShowreelPlayback);

closeModalBtn.addEventListener("click", closeModal);

previewModal.addEventListener("click", (event) => {
  if (event.target === previewModal) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !previewModal.hidden) {
    closeModal();
  }
});

/* ==========================================================================
   Single-Open FAQ Accordion
   ========================================================================== */
faqList.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const currentItem = button.closest(".faq-item");
    const isOpen = button.getAttribute("aria-expanded") === "true";

    faqList.querySelectorAll(".faq-item").forEach((item) => {
      item.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      item.querySelector(".faq-answer").hidden = true;
      item.querySelector(".faq-icon").textContent = "+";
      item.removeAttribute("data-open");
    });

    if (!isOpen) {
      button.setAttribute("aria-expanded", "true");
      currentItem.querySelector(".faq-answer").hidden = false;
      currentItem.querySelector(".faq-icon").textContent = "−";
      currentItem.setAttribute("data-open", "true");
    }
  });
});

/* ==========================================================================
   Mobile Navigation
   ========================================================================== */
function setMobileMenu(open) {
  mobileNav.hidden = !open;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute(
    "aria-label",
    open ? "Close navigation menu" : "Open navigation menu"
  );
}

menuToggle.addEventListener("click", () => {
  setMobileMenu(mobileNav.hidden);
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMobileMenu(false));
});

/* ==========================================================================
   Contact Channels & Form (Honest Placeholders Until Configured)
   ========================================================================== */
function initContactChannels() {
  const { whatsappUrl, email, instagramUrl, youtubeUrl } = PORTFOLIO_CONFIG.channels;

  const map = {
    whatsapp: whatsappUrl,
    email: email ? `mailto:${email}` : "",
    instagram: instagramUrl,
    youtube: youtubeUrl
  };

  contactChannels.querySelectorAll(".channel-btn").forEach((btn) => {
    const key = btn.dataset.channel;
    const target = map[key];
    if (target) {
      if (key === "email") {
        btn.querySelector(".channel-pill-note").textContent = email;
      } else if (key === "whatsapp") {
        btn.querySelector(".channel-pill-note").textContent = "+91 87439 00268 →";
      } else {
        btn.querySelector(".channel-pill-note").textContent = "Open →";
      }
    }

    btn.addEventListener("click", () => {
      if (target) {
        window.open(target, key === "email" ? "_self" : "_blank", "noopener,noreferrer");
      } else {
        channelFeedback.textContent = `${key.toUpperCase()} link is a placeholder right now. Add your real URL in app.js.`;
      }
    });
  });

  const activeFooter = [];
  if (whatsappUrl) {
    activeFooter.push(`<a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp</a>`);
  }
  if (email) {
    activeFooter.push(`<a href="mailto:${email}">${email}</a>`);
  }
  if (instagramUrl) {
    activeFooter.push(`<a href="${instagramUrl}" target="_blank" rel="noopener noreferrer">Instagram</a>`);
  }
  if (youtubeUrl) {
    activeFooter.push(`<a href="${youtubeUrl}" target="_blank" rel="noopener noreferrer">YouTube</a>`);
  }
  if (activeFooter.length > 0) {
    footerSocialNote.innerHTML = activeFooter.join(" &middot; ");
  }
}

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = document.getElementById("clientName").value.trim();
  const email = document.getElementById("clientEmail").value.trim();
  const service = document.getElementById("serviceSelect").value;
  const details = document.getElementById("projectDetails").value.trim();

  if (!name || !email || !details) {
    formFeedback.textContent = "Please fill out your name, email, and project details.";
    return;
  }

  if (!PORTFOLIO_CONFIG.contactFormEndpoint) {
    const brief = `Name: ${name}\nEmail: ${email}\nService: ${service}\nDetails: ${details}`;
    try {
      await navigator.clipboard.writeText(brief);
    } catch {
      // Ignore clipboard permission denial
    }

    const recipient = PORTFOLIO_CONFIG.channels.email;
    if (recipient) {
      const subject = encodeURIComponent(`Video Editing Inquiry — ${service} (${name})`);
      const body = encodeURIComponent(brief);
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
      formFeedback.textContent = `Opening your email draft to ${recipient} (and copied your project brief to clipboard).`;
    } else {
      formFeedback.textContent =
        "No live form backend is configured yet. Add contactFormEndpoint in app.js for direct delivery.";
    }
    return;
  }

  formFeedback.textContent = "Sending project brief...";
  try {
    const response = await fetch(PORTFOLIO_CONFIG.contactFormEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name, email, service, details })
    });
    if (!response.ok) throw new Error("Request failed");
    formFeedback.textContent = "Inquiry sent successfully. Thank you!";
    contactForm.reset();
  } catch {
    formFeedback.textContent = "Unable to send right now. Please verify contactFormEndpoint in app.js.";
  }
});

/* ==========================================================================
   Scroll Reveals & Timeline Progress
   ========================================================================== */
function initScrollReveals() {
  const revealNodes = document.querySelectorAll(".reveal");

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
    processTimeline.classList.add("is-animated");
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 120px 0px" }
  );

  revealNodes.forEach((node) => observer.observe(node));

  const timelineObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          processTimeline.classList.add("is-animated");
          timelineObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  timelineObserver.observe(processTimeline);

  // Active nav link scroll-spy
  const navLinks = document.querySelectorAll(".nav-links a");
  const watchedSections = [
    ...Array.from(navLinks)
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean),
    document.getElementById("faq"),
    document.getElementById("contact")
  ].filter(Boolean);

  const spyObserver = new IntersectionObserver(
    (entries) => {
      if (window.scrollY < 160) {
        navLinks.forEach((link) => link.classList.remove("is-active"));
        return;
      }
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        }
      });
    },
    { threshold: 0.35 }
  );

  watchedSections.forEach((sec) => spyObserver.observe(sec));

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY < 160) {
        navLinks.forEach((link) => link.classList.remove("is-active"));
      }
    },
    { passive: true }
  );
}

/* ==========================================================================
   Ensure Fresh Page Opens Start at Hero Section
   ========================================================================== */
function ensureTopOnOpen() {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  const jumpTop = () => {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    } catch {
      window.scrollTo(0, 0);
    }
  };

  if (!window.location.hash || window.location.hash === "#home") {
    jumpTop();
    window.addEventListener("load", () => {
      if (!window.location.hash || window.location.hash === "#home") {
        jumpTop();
      }
    });
  }

  document.querySelectorAll('a[href="#home"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, left: 0, behavior: prefersReduced ? "auto" : "smooth" });
      history.replaceState(null, "", window.location.pathname + window.location.search);
    });
  });
}

/* ==========================================================================
   Init
   ========================================================================== */
ensureTopOnOpen();
initSplitHeadline();
initPointerInteractions();
renderProjects("all");
initContactChannels();
initScrollReveals();
