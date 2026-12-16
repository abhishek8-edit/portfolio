/* ==========================================================================
   Portfolio Configuration — Update with real videos, links & form endpoint
   ========================================================================== */
const PORTFOLIO_CONFIG = {
  showreel: {
    title: "Main Editing Showreel — Reserved",
    categoryLabel: "Showreel",
    format: "16:9 Widescreen",
    description:
      "Reserved slot for Abhishek's main editing showreel. Add a YouTube/Vimeo embed URL or local .mp4 path here in app.js when ready.",
    videoUrl: ""
  },
  // Add a Formspree or Web3Forms endpoint URL to enable live form submissions:
  contactFormEndpoint: "",
  channels: {
    email: "",
    instagramUrl: "",
    youtubeUrl: ""
  }
};

/* ==========================================================================
   Animated Video Showcase Strips — Honest editable placeholder slots
   ========================================================================== */
const STRIP_ONE_ITEMS = [
  {
    id: "strip-1-a",
    categoryLabel: "Shorts & Reels",
    format: "9:16 Vertical",
    title: "Vertical Hook Slot 01",
    subtitle: "Dynamic captions & SFX placeholder",
    videoUrl: ""
  },
  {
    id: "strip-1-b",
    categoryLabel: "Talking Head",
    format: "4:5 / 9:16",
    title: "Creator Clip Slot 02",
    subtitle: "Punch-ins & B-roll placeholder",
    videoUrl: ""
  },
  {
    id: "strip-1-c",
    categoryLabel: "Content Clipping",
    format: "9:16 Vertical",
    title: "Stream Highlight Slot 03",
    subtitle: "Long-to-short clip placeholder",
    videoUrl: ""
  },
  {
    id: "strip-1-d",
    categoryLabel: "Motion Graphics",
    format: "9:16 Vertical",
    title: "Kinetic Type Slot 04",
    subtitle: "Animated text placeholder",
    videoUrl: ""
  },
  {
    id: "strip-1-e",
    categoryLabel: "Shorts & Reels",
    format: "9:16 Vertical",
    title: "Creator Reel Slot 05",
    subtitle: "Pacing & transitions placeholder",
    videoUrl: ""
  }
];

const STRIP_TWO_ITEMS = [
  {
    id: "strip-2-a",
    categoryLabel: "YouTube Long-Form",
    format: "16:9 Widescreen",
    title: "YouTube Story Slot 01",
    subtitle: "Long-form pacing & B-roll placeholder",
    videoUrl: ""
  },
  {
    id: "strip-2-b",
    categoryLabel: "Talking Head",
    format: "16:9 Widescreen",
    title: "Talking-Head Slot 02",
    subtitle: "Clean cuts & captions placeholder",
    videoUrl: ""
  },
  {
    id: "strip-2-c",
    categoryLabel: "Motion Graphics",
    format: "16:9 Widescreen",
    title: "Motion Visuals Slot 03",
    subtitle: "Keyframe graphics placeholder",
    videoUrl: ""
  },
  {
    id: "strip-2-d",
    categoryLabel: "Sound Design",
    format: "16:9 Widescreen",
    title: "Audio & SFX Slot 04",
    subtitle: "Risers, impacts & mix placeholder",
    videoUrl: ""
  }
];

/* ==========================================================================
   Featured Projects — Honest placeholders across 5 core categories
   Categories: talking-head | shorts-reels | content-clipping | youtube-longform | motion-graphics
   ========================================================================== */
const PROJECT_SLOTS = [
  {
    id: "proj-talking-head-1",
    category: "talking-head",
    categoryLabel: "Talking Head",
    format: "16:9 / 9:16",
    title: "Talking-Head Edit — Placeholder 01",
    description:
      "Reserved for a creator talking-head edit with clean cuts, dynamic captions, punch-ins, and B-roll.",
    thumbnailUrl: "",
    videoUrl: ""
  },
  {
    id: "proj-shorts-1",
    category: "shorts-reels",
    categoryLabel: "Shorts & Reels",
    format: "9:16 Vertical",
    title: "Shorts & Reels Edit — Placeholder 02",
    description:
      "Reserved for a fast-paced vertical edit featuring dynamic captions, smooth transitions, and sound effects.",
    thumbnailUrl: "",
    videoUrl: ""
  },
  {
    id: "proj-clipping-1",
    category: "content-clipping",
    categoryLabel: "Content Clipping",
    format: "9:16 Vertical",
    title: "Content Clipping — Placeholder 03",
    description:
      "Reserved for a highlight clip repurposed from a long-form video, podcast, or livestream.",
    thumbnailUrl: "",
    videoUrl: ""
  },
  {
    id: "proj-longform-1",
    category: "youtube-longform",
    categoryLabel: "YouTube Long-Form",
    format: "16:9 Widescreen",
    title: "YouTube Long-Form — Placeholder 04",
    description:
      "Reserved for a storytelling-focused YouTube video with B-roll integration and visual pacing.",
    thumbnailUrl: "",
    videoUrl: ""
  },
  {
    id: "proj-motion-1",
    category: "motion-graphics",
    categoryLabel: "Motion Graphics",
    format: "16:9 / 9:16",
    title: "Motion Graphics — Placeholder 05",
    description:
      "Reserved for animated graphics, kinetic typography, and keyframe-driven visual elements.",
    thumbnailUrl: "",
    videoUrl: ""
  },
  {
    id: "proj-talking-head-2",
    category: "talking-head",
    categoryLabel: "Talking Head",
    format: "16:9 Widescreen",
    title: "Talking-Head Edit — Placeholder 06",
    description:
      "Reserved for a personal brand talking-head video focused on retention and visual polish.",
    thumbnailUrl: "",
    videoUrl: ""
  }
];

/* ==========================================================================
   DOM References
   ========================================================================== */
const scrollProgress = document.getElementById("scrollProgress");
const stripTrackOne = document.getElementById("stripTrackOne");
const stripTrackTwo = document.getElementById("stripTrackTwo");
const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
const showreelTrigger = document.getElementById("showreelTrigger");
const previewModal = document.getElementById("previewModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalMedia = document.getElementById("modalMedia");
const modalCategory = document.getElementById("modalCategory");
const modalFormat = document.getElementById("modalFormat");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const faqList = document.getElementById("faqList");
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
const channelGrid = document.getElementById("channelGrid");
const footerSocialLinks = document.getElementById("footerSocialLinks");

document.getElementById("copyrightYear").textContent = new Date().getFullYear();

let lastFocusedElement = null;

/* ==========================================================================
   Scroll Progress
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
   Render Animated Video Showcase Strips
   ========================================================================== */
function renderMarqueeStrip(trackEl, items, cardClass) {
  const markup = items
    .map(
      (item) => `
      <article class="strip-card ${cardClass}" data-strip-id="${item.id}" tabindex="0" role="button" aria-label="Preview ${item.title}">
        <div class="strip-top">
          <span class="strip-format">${item.categoryLabel}</span>
          <span class="strip-ratio">${item.format}</span>
        </div>
        <div class="strip-center">
          <span class="strip-play" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </div>
        <div class="strip-footer">
          <h3>${item.title}</h3>
          <span>${item.subtitle}</span>
        </div>
      </article>
    `
    )
    .join("");

  // Duplicate track items once for seamless infinite marquee loop
  trackEl.innerHTML = markup + markup;

  trackEl.querySelectorAll(".strip-card").forEach((card) => {
    const openItem = () => {
      const found = items.find((item) => item.id === card.dataset.stripId);
      if (found) {
        openModal(
          {
            title: found.title,
            categoryLabel: found.categoryLabel,
            format: found.format,
            description: `${found.subtitle}. Replace this placeholder with your real video URL in app.js.`,
            videoUrl: found.videoUrl
          },
          card
        );
      }
    };

    card.addEventListener("click", openItem);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openItem();
      }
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
        class="glass-card project-card reveal is-visible"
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
                 <span class="project-placeholder-label">PLACEHOLDER &middot; VIDEO PENDING</span>`
          }
        </div>
        <div class="project-body">
          <div class="project-cat-row">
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
    const openProject = () => {
      const selected = PROJECT_SLOTS.find((item) => item.id === card.dataset.id);
      if (selected) openModal(selected, card);
    };

    card.addEventListener("click", openProject);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProject();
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
        <span class="pill-tag">RESERVED PLACEHOLDER</span>
        <p>No video file or embed URL has been added yet. Update <code>app.js</code> with your real video link and thumbnail when ready.</p>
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

showreelTrigger.addEventListener("click", () => {
  openModal(PORTFOLIO_CONFIG.showreel, showreelTrigger);
});

showreelTrigger.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openModal(PORTFOLIO_CONFIG.showreel, showreelTrigger);
  }
});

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
      const btn = item.querySelector(".faq-question");
      const answer = item.querySelector(".faq-answer");
      const icon = item.querySelector(".faq-icon");
      btn.setAttribute("aria-expanded", "false");
      answer.hidden = true;
      icon.textContent = "+";
      item.removeAttribute("data-open");
    });

    if (!isOpen) {
      const answer = currentItem.querySelector(".faq-answer");
      const icon = currentItem.querySelector(".faq-icon");
      button.setAttribute("aria-expanded", "true");
      answer.hidden = false;
      icon.textContent = "−";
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
   Direct Channels (Only render real links when configured)
   ========================================================================== */
function renderChannels() {
  const { email, instagramUrl, youtubeUrl } = PORTFOLIO_CONFIG.channels;
  if (!email && !instagramUrl && !youtubeUrl) return;

  const items = [];
  if (email) {
    items.push(
      `<a class="channel-pill" href="mailto:${email}"><span>Email</span><span class="channel-state">${email}</span></a>`
    );
  } else {
    items.push(
      `<div class="channel-pill"><span>Email</span><span class="channel-state">Placeholder &mdash; Pending</span></div>`
    );
  }

  if (instagramUrl) {
    items.push(
      `<a class="channel-pill" href="${instagramUrl}" target="_blank" rel="noopener noreferrer"><span>Instagram</span><span class="channel-state">Open &rarr;</span></a>`
    );
  } else {
    items.push(
      `<div class="channel-pill"><span>Instagram</span><span class="channel-state">Placeholder &mdash; Pending</span></div>`
    );
  }

  if (youtubeUrl) {
    items.push(
      `<a class="channel-pill" href="${youtubeUrl}" target="_blank" rel="noopener noreferrer"><span>YouTube</span><span class="channel-state">Open &rarr;</span></a>`
    );
  } else {
    items.push(
      `<div class="channel-pill"><span>YouTube</span><span class="channel-state">Placeholder &mdash; Pending</span></div>`
    );
  }

  channelGrid.innerHTML = items.join("");

  const activeSocials = [];
  if (instagramUrl) {
    activeSocials.push(
      `<a href="${instagramUrl}" target="_blank" rel="noopener noreferrer">Instagram</a>`
    );
  }
  if (youtubeUrl) {
    activeSocials.push(
      `<a href="${youtubeUrl}" target="_blank" rel="noopener noreferrer">YouTube</a>`
    );
  }
  if (activeSocials.length > 0) {
    footerSocialLinks.innerHTML = activeSocials.join(" &middot; ");
  }
}

/* ==========================================================================
   Contact Form (Honest handling — no fake submission)
   ========================================================================== */
contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = document.getElementById("clientName").value.trim();
  const email = document.getElementById("clientEmail").value.trim();
  const service = document.getElementById("serviceType").value;
  const details = document.getElementById("projectDetails").value.trim();

  if (!name || !email || !details) {
    formFeedback.textContent = "Please fill out your name, email, and project details.";
    formFeedback.classList.add("is-accent");
    return;
  }

  if (!PORTFOLIO_CONFIG.contactFormEndpoint) {
    const brief = `Name: ${name}\nEmail: ${email}\nService: ${service}\nDetails: ${details}`;
    try {
      await navigator.clipboard.writeText(brief);
      formFeedback.textContent =
        "No live form backend is configured yet, so your project brief was copied to clipboard. Add contactFormEndpoint in app.js for direct email delivery.";
    } catch {
      formFeedback.textContent =
        "No backend or email service is configured yet. Add a Formspree or Web3Forms URL to contactFormEndpoint in app.js to enable live submissions.";
    }
    formFeedback.classList.add("is-accent");
    return;
  }

  formFeedback.classList.remove("is-accent");
  formFeedback.textContent = "Sending inquiry...";

  try {
    const response = await fetch(PORTFOLIO_CONFIG.contactFormEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({ name, email, service, details })
    });

    if (!response.ok) throw new Error("Request failed");

    formFeedback.textContent = "Inquiry sent successfully. Thank you for reaching out!";
    contactForm.reset();
  } catch {
    formFeedback.textContent =
      "Unable to send right now. Please verify contactFormEndpoint in app.js and try again.";
    formFeedback.classList.add("is-accent");
  }
});

/* ==========================================================================
   Reveal Animations
   ========================================================================== */
function initReveal() {
  const nodes = document.querySelectorAll(".reveal");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced || !("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-visible"));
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

  nodes.forEach((node) => observer.observe(node));
}

/* ==========================================================================
   Init
   ========================================================================== */
renderMarqueeStrip(stripTrackOne, STRIP_ONE_ITEMS, "strip-card-portrait");
renderMarqueeStrip(stripTrackTwo, STRIP_TWO_ITEMS, "strip-card-wide");
renderProjects("all");
renderChannels();
initReveal();
