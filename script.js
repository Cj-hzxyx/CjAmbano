/* =====================================================================
   CUSTOMIZABLE RESUME DATA & SETTINGS
   1. Portrait photo: "cj.jpg"
   2. Skills gallery photos: "pic1.jpg" to "pic5.jpg"
   3. Leadership gallery photos: "lead1.jpg" to "lead3.jpg"
   4. Project photos: "proj1-1.jpg".."proj1-3.jpg", "proj2-1.jpg".., "proj3-1.jpg"..
   ===================================================================== */
const RESUME_DATA = {
  bannerTitle: "CJ AMBANO",
  bannerSubtitle: "COMPUTER ENGINEERING PORTFOLIO",
  fullName: "Cj T. Ambano",
  roleShort: "3rd Year BSCpE · PUP Parañaque City Campus",

  avatarImage: "cj.jpg",

  // Level 1 Unlock: About Me, Contact & Education
  about:
    "I am Cj Tinay Ambano, a third-year Computer Engineering student at the Polytechnic University of the Philippines – Parañaque City Campus.",
  contact: {
    city: "Parañaque City",
    email: "tinaycj8@gmail.com",
    linkedinLabel: "Cj Ambano",
    linkedinUrl: "https://www.linkedin.com/in/cj-ambano-323931450/",
    githubLabel: "github.com/cj-hzxyx",
    githubUrl: "https://github.com/cj-hzxyx",
    facebookLabel: "Cj Ambano",
    facebookUrl: "https://www.facebook.com/cj.ambano",
    instagramLabel: "hz.xyx",
    instagramUrl: "https://www.instagram.com/hz.xyx/",
  },
  education: [
    {
      degree: "Bachelor of Science in Computer Engineering (BSCpE)",
      school: "Polytechnic University of the Philippines – Parañaque City Campus",
      address: "Col. E. De Leon St., Wawa, Brgy. Sto. Niño, Parañaque City",
      period: "2024 – Present",
    },
    {
      degree: "High School",
      school: "Moonwalk National High School",
      address: "St. Mary's Daang Batang St., Brgy. Moonwalk, Parañaque City",
      period: "2023 – 2024",
    },
    {
      degree: "Elementary",
      school: "Col. E. De Leon Elementary School",
      address: "Purok 7 Moonwalk, Parañaque City",
      period: "2017 – 2018",
    },
  ],

  // Level 2 Unlock: Categorized Technical Skills (Multiples of 10)
  skillCategories: [
    {
      title: "PROGRAMMING & WEB",
      items: [
        { name: "C / C++", pct: 80 },
        { name: "HTML / CSS / JS", pct: 80 },
        { name: "Python", pct: 70 },
      ],
    },
    {
      title: "HARDWARE & CIRCUITS",
      items: [
        { name: "Digital Logic Design", pct: 90 },
        { name: "Circuit Analysis", pct: 80 },
        { name: "Arduino & Embedded", pct: 80 },
      ],
    },
    {
      title: "VIDEO EDITING",
      items: [
        { name: "DaVinci Resolve", pct: 50 },
        { name: "CapCut", pct: 100 },
        { name: "Adobe After Effects", pct: 40 },
      ],
    },
  ],

  // Level 2 Sliding Photo Gallery
  skillGallery: [
    { src: "pic1.jpg", caption: "Hardware & Circuit Prototyping" },
    { src: "pic2.jpg", caption: "Embedded & Microcontroller Lab" },
    { src: "pic3.jpg", caption: "Programming & Software Dev" },
    { src: "pic4.jpg", caption: "Video Editing & Post-Production" },
    { src: "pic5.jpg", caption: "ITDD / Engineering Collaboration" },
  ],

  // Level 3 Unlock: Internship, Leadership by Year & 1 Shared 3-Photo Gallery
  internship: {
    title: "Information Technology Intern (OJT)",
    org: "Information Technology Development Department (ITDD) | City Government of Parañaque",
    date: "August 2026 – Present",
    bullets: [
      "Supported municipal IT operations, hardware diagnostics, and software maintenance.",
      "Assisted staff with network troubleshooting, workstation setup, and technical documentation.",
    ],
  },
  organizations: [
    {
      year: "1ST YEAR",
      period: "2024 – 2025",
      roles: [
        "Class Public Relations Officer — BSCpE 1-1",
        "Co-Chairperson for External Affairs — Students of Computer Engineering with Natural Excellence (SCENE)",
        "PUP Sinta Himaya (Tenor)",
        "Students of Computer Engineering with Natural Excellence (SCENE) Chorale (Tenor)",
      ],
    },
    {
      year: "2ND YEAR",
      period: "2025 – 2026",
      roles: [
        "Class Vice Mayor — BSCpE 2-1",
        "Alliance of Computer Engineering Students (ACES) Chorale (Tenor)",
      ],
    },
    {
      year: "3RD YEAR",
      period: "2026 – 2027",
      roles: [
        "Vice President for External Affairs — Alliance of Computer Engineering Students (ACES)",
        "Class Public Relation Officer — BSCpE 3-1",
      ],
    },
  ],
  leadershipGallery: [
    { src: "lead1.jpg", caption: "ACES & Class Leadership" },
    { src: "lead2.jpg", caption: "Chorale & Campus Performance" },
    { src: "lead3.jpg", caption: "Engineering Org Activities" },
  ],

  // Level 4 Unlock: Projects with Co-Developer Role, Live Links & 3 Sliding Photos Each
  projects: [
    {
      name: "READSMART",
      role: "Co-Developer",
      tag: "Software / Web",
      desc: "ReadSmart is an interactive platform that improves students’ reading comprehension through engaging activities.",
      url: "https://readsmart.site.je/login.php",
      photos: ["proj1-1.jpg", "proj1-2.jpg", "proj1-3.jpg"],
      stack: ["PHP", "MySQL"],
    },
    {
      name: "ICOLLECT",
      role: "Co-Developer",
      tag: "Software / Web",
      desc: "Waste management made simple — schedule collections, donate, and earn rewards for a cleaner City.",
      url: "https://icollect.page.gd/index.php?i=1",
      photos: ["proj2-1.jpg", "proj2-2.jpg", "proj2-3.jpg"],
      stack: ["PHP", "MySQL"],
    },
    {
      name: "NATURGANIC",
      role: "Co-Developer",
      tag: "Software / Web",
      desc: "Naturganic Global is an e-commerce platform offering organic, agricultural, and wellness products through a convenient online shopping experience.",
      url: "https://naturganicglobal.com/",
      photos: ["proj3-1.jpg", "proj3-2.jpg", "proj3-3.jpg"],
      stack: ["PostgreSQL", "PHP", "Laravel", "Tailwind"],
    },
  ],

  // Dedicated Traditional Resume Used ONLY When Printing / Saving PDF
  printableResume: {
    headerName: "CJ T. AMBANO",
    subtitle: "Computer Engineering Student",
    summary:
      "I am a 3rd year Computer Engineering student with good communication skills and a strong willingness to learn.",
    address: "P-7 Centro Moonwalk Parañaque City",
    phone: "09076252444",
    email: "tinaycj8@gmail.com",
    photoCaption: "Ambano, Cj T.",
    jobExperience: [
      {
        period: "2026 - Present",
        title: "Intern (ITDD) | City Government of Parañaque",
        bullets: [
          "Supported municipal IT operations",
          "Assisted staff with network troubleshooting",
        ],
      },
      {
        period: "2024 - Present",
        title: "Carwasher | Clean Car Philippines Glorietta Branch",
        bullets: [
          "Communicate with customers",
          "Wash cars with expertise",
        ],
      },
      {
        period: "2024",
        title: "Work Immersion | Parañaque City College (PCC)",
        bullets: [
          "Worked at the Registrar's Office",
          "Assisted in encoding students data / grades",
        ],
      },
    ],
    education: [
      {
        period: "2024 - Present",
        school: "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES\nPARAÑAQUE CITY CAMPUS",
        address: "Col. E. De Leon St., Wawa, Brgy. Sto. Niño, Parañaque City",
      },
      {
        period: "2023 - 2024",
        school: "MOONWALK NATIONAL HIGH SCHOOL",
        address: "St. Mary’s Daang Batang St., Brgy. Moonwalk, Parañaque City",
      },
      {
        period: "2017 - 2018",
        school: "COL. E. DE LEON ELEMENTARY SCHOOL",
        address: "Purok 7 Moonwalk, Parañaque City",
      },
    ],
    skillsLeft: [
      "Time Management",
      "Critical Thinking",
      "Communication Skills",
      "Leadership",
      "TeamWork",
    ],
    skillsRight: [
      "Software Skills",
      "Microsoft",
      "Programming",
      "3D Modeling / AutoCAD",
      "Video and Photo Editing",
    ],
    references: [
      {
        name: "KENNETH E. ABAJA",
        role: "College Instructor",
        phone: "09218889227",
      },
      {
        name: "MARLO HERRERIA",
        role: "CleanCar Manager",
        phone: "09156827958",
      },
    ],
    declaration:
      "I hereby declare that the above information is true and correct to the best of my knowledge and belief.",
    signatureName: "Ambano, Cj T.",
  },

  // Level 4 Boss Fight Rounds
  bossRounds: [
    {
      prompt: "MECH SENTINEL fires an unprotected 5V LED surge! Pick the right counter:",
      options: [
        { label: "10 OHM WIRE", correct: false, msg: "Overcurrent! The surge bypassed your guard (-20 Shield)." },
        { label: "470 OHM RESISTOR", correct: true, msg: "DIRECT HIT! Surge limited—Mech Sentinel takes 35 DMG!" },
        { label: "10K OHM BLOCK", correct: false, msg: "Too weak to counter! (-20 Shield)." },
      ],
      dmg: 35,
    },
    {
      prompt: "MECH SENTINEL raises a dual-input shield (A=1, B=0). Which gate outputs 1 to break it?",
      options: [
        { label: "AND GATE", correct: false, msg: "1 AND 0 = 0! Shield held (-20 Shield)." },
        { label: "OR GATE", correct: true, msg: "CRITICAL! 1 OR 0 = 1—Shield shattered for 35 DMG!" },
        { label: "GROUND PIN", correct: false, msg: "0V signal missed! (-20 Shield)." },
      ],
      dmg: 35,
    },
    {
      prompt: "MECH SENTINEL's core is exposed! Deliver the final Computer Engineering strike:",
      options: [
        { label: "C++ FIRMWARE PATCH", correct: true, msg: "FINAL STRIKE! Mech Sentinel shut down (-30 DMG)!" },
        { label: "OPEN CIRCUIT", correct: false, msg: "No current flowed! (-20 Shield)." },
        { label: "SHORT VCC TO GND", correct: false, msg: "Feedback spark! (-20 Shield)." },
      ],
      dmg: 30,
    },
  ],
};

/* =====================================================================
   PARTICLE BACKGROUND + VECTOR ICONS + 3D SVG ART + GAME ENGINE
   ===================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const VEC = {
    location: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    home: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    phone: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    mail: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    linkedin: `<svg class="vec-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
    github: `<svg class="vec-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"/></svg>`,
    facebook: `<svg class="vec-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z"/></svg>`,
    instagram: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    bolt: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    trophy: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    check: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
    alert: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    dim: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
    camera: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
    chevLeft: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
    chevRight: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
    send: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
    copy: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    close: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    external: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  };

  // --- CLICKABLE PHOTO LIGHTBOX MODAL ---
  const photoModal = document.createElement("div");
  photoModal.id = "photo-modal";
  photoModal.className = "email-modal-overlay hidden no-print";
  photoModal.innerHTML = `
    <div class="hud-panel photo-modal-box">
      <div class="email-modal-head" style="margin-bottom:12px;">
        <span class="inline-row" style="color:var(--cyan); font-family:var(--font-hud); font-size:0.84rem;">
          ${VEC.camera} <span id="photo-modal-title">PHOTO PREVIEW</span>
        </span>
        <button type="button" id="photo-modal-close" class="gallery-btn" aria-label="Close photo preview">${VEC.close}</button>
      </div>
      <div class="photo-modal-frame">
        <img id="photo-modal-img" src="" alt="" />
      </div>
    </div>
  `;
  document.body.appendChild(photoModal);

  const photoModalImg = document.getElementById("photo-modal-img");
  const photoModalTitle = document.getElementById("photo-modal-title");

  function openPhotoModal(src, caption) {
    photoModalImg.src = src;
    photoModalImg.alt = caption;
    photoModalTitle.textContent = caption ? caption.toUpperCase() : "PHOTO PREVIEW";
    photoModal.classList.remove("hidden");
  }

  function closePhotoModal() {
    photoModal.classList.add("hidden");
    photoModalImg.src = "";
  }

  document.getElementById("photo-modal-close").addEventListener("click", closePhotoModal);
  photoModal.addEventListener("click", (e) => {
    if (e.target === photoModal) closePhotoModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !photoModal.classList.contains("hidden")) closePhotoModal();
  });

  document.addEventListener("click", (e) => {
    const img = e.target.closest(".gallery-img-wrap img, .proj-slide img, .avatar-frame img");
    if (!img || img.style.display === "none") return;
    const figCap = img.closest("figure")?.querySelector("figcaption")?.textContent;
    openPhotoModal(img.src, figCap || img.alt || "Photo Preview");
  });

  // --- INTERACTIVE EMAIL MESSAGE MODAL ---
  const emailModal = document.createElement("div");
  emailModal.id = "email-modal";
  emailModal.className = "email-modal-overlay hidden no-print";
  emailModal.innerHTML = `
    <div class="hud-panel email-modal-box">
      <div class="email-modal-head">
        <span class="inline-row" style="color:var(--cyan); font-family:var(--font-hud); font-size:0.86rem;">
          ${VEC.mail} <span>SEND MESSAGE TO CJ AMBANO</span>
        </span>
        <button type="button" id="email-modal-close" class="gallery-btn" aria-label="Close message box">${VEC.close}</button>
      </div>
      <p class="email-to-note">Recipient: <strong>${RESUME_DATA.contact.email}</strong></p>

      <form id="contact-form" class="email-form">
        <div class="email-row-2">
          <input type="text" id="msg-name" placeholder="Your Name" required />
          <input type="email" id="msg-from" placeholder="Your Email" required />
        </div>
        <input type="text" id="msg-subject" placeholder="Subject (e.g., OJT / Project Inquiry)" required />
        <textarea id="msg-body" rows="4" placeholder="Write your message here..." required></textarea>

        <div id="msg-status" class="feedback-bar hidden"></div>

        <div class="email-form-actions">
          <button type="submit" id="msg-send-btn" class="btn-3d btn-sm">
            ${VEC.send} Send Message
          </button>
          <button type="button" id="msg-mailto-btn" class="btn-3d btn-sm btn-dark">
            ${VEC.mail} Open Mail App
          </button>
          <button type="button" id="msg-copy-btn" class="btn-3d btn-sm btn-dark">
            ${VEC.copy} Copy Email
          </button>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(emailModal);

  const msgForm = document.getElementById("contact-form");
  const msgStatus = document.getElementById("msg-status");
  const msgSendBtn = document.getElementById("msg-send-btn");

  function openEmailModal() {
    msgStatus.className = "feedback-bar hidden";
    emailModal.classList.remove("hidden");
  }

  function closeEmailModal() {
    emailModal.classList.add("hidden");
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest(".open-email-modal")) openEmailModal();
  });
  document.getElementById("email-modal-close").addEventListener("click", closeEmailModal);
  emailModal.addEventListener("click", (e) => {
    if (e.target === emailModal) closeEmailModal();
  });

  document.getElementById("msg-copy-btn").addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(RESUME_DATA.contact.email);
      btn.innerHTML = `${VEC.check} Copied!`;
      setTimeout(() => (btn.innerHTML = `${VEC.copy} Copy Email`), 1800);
    } catch {
      alert("Email: " + RESUME_DATA.contact.email);
    }
  });

  document.getElementById("msg-mailto-btn").addEventListener("click", () => {
    const name = document.getElementById("msg-name").value.trim();
    const subject = document.getElementById("msg-subject").value.trim() || "Portfolio Inquiry";
    const body = document.getElementById("msg-body").value.trim();
    const fullBody = name ? `From: ${name}\n\n${body}` : body;
    window.location.href = `mailto:${RESUME_DATA.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;
  });

  msgForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("msg-name").value.trim();
    const email = document.getElementById("msg-from").value.trim();
    const subject = document.getElementById("msg-subject").value.trim();
    const message = document.getElementById("msg-body").value.trim();

    msgSendBtn.disabled = true;
    msgSendBtn.textContent = "SENDING...";

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${RESUME_DATA.contact.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, _subject: subject, message }),
      });

      if (res.ok) {
        msgStatus.innerHTML = `${VEC.check} <span>Message sent to ${RESUME_DATA.contact.email}!</span>`;
        msgStatus.className = "feedback-bar ok";
        msgForm.reset();
      } else {
        throw new Error("Send failed");
      }
    } catch {
      msgStatus.innerHTML = `${VEC.alert} <span>Opening your email app so you can send directly...</span>`;
      msgStatus.className = "feedback-bar";
      window.location.href = `mailto:${RESUME_DATA.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    } finally {
      msgSendBtn.disabled = false;
      msgSendBtn.innerHTML = `${VEC.send} Send Message`;
    }
  });

  // --- ANIMATED CYBER PARTICLES ---
  const canvas = document.getElementById("bg-canvas");
  const ctx = canvas.getContext("2d");
  const particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  for (let i = 0; i < 48; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1 + Math.random() * 2.2,
      vy: -0.2 - Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.25 + Math.random() * 0.55,
    });
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 229, 255, ${p.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // --- SVG ILLUSTRATIONS ---
  const ENGINEER_SVG = `
    <svg viewBox="0 0 120 120" width="100%" height="100%" aria-label="Engineer Avatar">
      <defs>
        <linearGradient id="suitGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#0369a1"/>
        </linearGradient>
        <linearGradient id="skinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fbd3a2"/>
          <stop offset="100%" stop-color="#d4935a"/>
        </linearGradient>
      </defs>
      <rect width="120" height="120" fill="#04152c"/>
      <path d="M22 120 C22 86, 36 78, 60 78 C84 78, 98 86, 98 120 Z" fill="url(#suitGrad)" stroke="#7dd3fc" stroke-width="2"/>
      <rect x="47" y="88" width="26" height="16" rx="3" fill="#082f49" stroke="#00e5ff" stroke-width="1.5"/>
      <circle cx="60" cy="96" r="3.5" fill="#00e5ff"/>
      <rect x="52" y="66" width="16" height="14" rx="4" fill="#c68642"/>
      <circle cx="60" cy="48" r="22" fill="url(#skinGrad)"/>
      <path d="M37 44 C37 22, 83 20, 83 44 C78 32, 65 30, 52 33 C44 35, 39 39, 37 44 Z" fill="#1e293b"/>
      <rect x="33" y="40" width="7" height="16" rx="3" fill="#00e5ff"/>
      <rect x="80" y="40" width="7" height="16" rx="3" fill="#00e5ff"/>
      <rect x="44" y="43" width="32" height="9" rx="4" fill="#02182b" stroke="#00e5ff" stroke-width="1.5"/>
      <circle cx="52" cy="47.5" r="2.2" fill="#00e5ff"/>
      <circle cx="68" cy="47.5" r="2.2" fill="#00e5ff"/>
      <path d="M53 58 Q60 63 67 58" stroke="#7c4a21" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    </svg>`;

  const HERO_FIGHTER_SVG = `
    <svg viewBox="0 0 120 125" width="110" height="115" aria-label="CJ Fighter">
      <defs>
        <linearGradient id="heroArmor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#075985"/>
        </linearGradient>
      </defs>
      <ellipse cx="56" cy="116" rx="28" ry="6" fill="rgba(0,229,255,0.28)"/>
      <rect x="42" y="88" width="11" height="24" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
      <rect x="59" y="88" width="11" height="24" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
      <rect x="36" y="46" width="40" height="44" rx="9" fill="url(#heroArmor)" stroke="#bae6fd" stroke-width="2"/>
      <rect x="74" y="56" width="32" height="12" rx="4" fill="#334155" stroke="#00e5ff" stroke-width="2"/>
      <circle cx="106" cy="62" r="5" fill="#00e5ff"/>
      <circle cx="56" cy="28" r="18" fill="#f1c27d" stroke="#0f172a" stroke-width="1.5"/>
      <path d="M38 25 C40 8, 74 8, 74 25 C66 17, 46 17, 38 25 Z" fill="#0f172a"/>
      <rect x="45" y="23" width="24" height="8" rx="3" fill="#02182b" stroke="#00e5ff" stroke-width="1.5"/>
      <circle cx="62" cy="27" r="2" fill="#00e5ff"/>
    </svg>`;

  const MECH_BOSS_SVG = `
    <svg viewBox="0 0 140 135" width="128" height="124" aria-label="Mech Sentinel">
      <defs>
        <linearGradient id="mechMetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#64748b"/>
          <stop offset="50%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
      </defs>
      <ellipse cx="70" cy="126" rx="42" ry="7" fill="rgba(239,68,68,0.3)"/>
      <rect x="44" y="92" width="18" height="30" rx="4" fill="url(#mechMetal)" stroke="#94a3b8" stroke-width="1.5"/>
      <rect x="78" y="92" width="18" height="30" rx="4" fill="url(#mechMetal)" stroke="#94a3b8" stroke-width="1.5"/>
      <rect x="10" y="42" width="22" height="44" rx="6" fill="url(#mechMetal)" stroke="#ef4444" stroke-width="2"/>
      <rect x="108" y="42" width="22" height="44" rx="6" fill="url(#mechMetal)" stroke="#ef4444" stroke-width="2"/>
      <polygon points="34,34 106,34 98,94 42,94" fill="url(#mechMetal)" stroke="#ef4444" stroke-width="2.5"/>
      <circle cx="70" cy="62" r="13" fill="#450a0a" stroke="#ef4444" stroke-width="2.5"/>
      <circle cx="70" cy="62" r="7" fill="#ef4444"/>
      <rect x="48" y="12" width="44" height="24" rx="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
      <path d="M54 24 L66 27 L54 29 Z M86 24 L74 27 L86 29 Z" fill="#ef4444"/>
    </svg>`;

  function gemSvg(colorTop, colorBot, stroke) {
    return `<svg viewBox="0 0 36 42" width="28" height="32">
      <defs>
        <linearGradient id="g-${colorTop.slice(1)}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${colorTop}"/>
          <stop offset="100%" stop-color="${colorBot}"/>
        </linearGradient>
      </defs>
      <polygon points="18,2 33,14 26,39 10,39 3,14" fill="url(#g-${colorTop.slice(1)})" stroke="${stroke}" stroke-width="2"/>
      <polygon points="18,2 25,15 18,39 11,15" fill="rgba(255,255,255,0.28)"/>
    </svg>`;
  }

  const GEM_ARTS = {
    1: gemSvg("#fde047", "#b45309", "#fef08a"),
    2: gemSvg("#f1f5f9", "#64748b", "#ffffff"),
    3: gemSvg("#38bdf8", "#1d4ed8", "#bae6fd"),
    4: gemSvg("#4ade80", "#15803d", "#bbf7d0"),
  };

  const COMP_ICONS = {
    resistor: `<svg width="42" height="24" viewBox="0 0 46 24"><path d="M2 12h8l3-7 5 14 5-14 5 14 5-14 3 7h8" fill="none" stroke="#00e5ff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    capacitor: `<svg width="42" height="24" viewBox="0 0 46 24"><path d="M4 12h15M27 12h15M19 4v16M27 4v16" fill="none" stroke="#00e5ff" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    led: `<svg width="42" height="24" viewBox="0 0 46 24"><path d="M4 12h12m14 0h12M30 5v14" stroke="#00e5ff" stroke-width="2.5" fill="none"/><polygon points="16,5 30,12 16,19" fill="rgba(0,229,255,0.2)" stroke="#00e5ff" stroke-width="2.5"/></svg>`,
    microchip: `<svg width="40" height="28" viewBox="0 0 40 28"><rect x="10" y="4" width="20" height="20" rx="3" fill="rgba(0,229,255,0.16)" stroke="#00e5ff" stroke-width="2"/><path d="M4 9h6M4 14h6M4 19h6M30 9h6M30 14h6M30 19h6" stroke="#00e5ff" stroke-width="2"/></svg>`,
    inductor: `<svg width="42" height="24" viewBox="0 0 46 24"><path d="M2 15h6c0-8 7-8 7 0 0-8 7-8 7 0 0-8 7-8 7 0 0-8 7-8 7 0h8" fill="none" stroke="#00e5ff" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  };

  function resistorCardSvg(c1, c2, c3) {
    return `<svg width="78" height="28" viewBox="0 0 78 28">
      <line x1="2" y1="14" x2="76" y2="14" stroke="#cbd5e1" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="15" y="5" width="48" height="18" rx="7" fill="#e2d2b5" stroke="#94a3b8" stroke-width="1.5"/>
      <rect x="24" y="5" width="5" height="18" fill="${c1}"/>
      <rect x="35" y="5" width="5" height="18" fill="${c2}"/>
      <rect x="46" y="5" width="5" height="18" fill="${c3}"/>
    </svg>`;
  }

  function gateSvg(type) {
    if (type === "AND") return `<svg width="62" height="34" viewBox="0 0 60 32"><path d="M4 10h12M4 22h12M44 16h12M16 4h14a12 12 0 0 1 0 24H16z" fill="rgba(0,229,255,0.12)" stroke="#00e5ff" stroke-width="2.5"/></svg>`;
    if (type === "OR") return `<svg width="62" height="34" viewBox="0 0 60 32"><path d="M4 10h12M4 22h12M44 16h12M14 4q8 12 0 24h14q12 0 16-12-4-12-16-12z" fill="rgba(0,229,255,0.12)" stroke="#00e5ff" stroke-width="2.5"/></svg>`;
    return `<svg width="62" height="34" viewBox="0 0 60 32"><path d="M4 10h10M4 22h10M46 16h10M11 4q8 12 0 24M17 4q8 12 0 24h13q12 0 16-12-4-12-16-12z" fill="rgba(0,229,255,0.12)" stroke="#00e5ff" stroke-width="2.5"/></svg>`;
  }

  // --- REUSABLE AVATAR MARKUP ---
  function getAvatarMarkup() {
    if (RESUME_DATA.avatarImage) {
      return `
        <img src="${RESUME_DATA.avatarImage}" alt="${RESUME_DATA.fullName}"
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
        <div class="avatar-fallback" style="display:none;">${ENGINEER_SVG}</div>
      `;
    }
    return ENGINEER_SVG;
  }

  // --- DEDICATED TRADITIONAL PRINT-ONLY RESUME (MATCHING YOUR UPLOADED PDF) ---
  function buildPrintableResumeSheet() {
    const p = RESUME_DATA.printableResume;
    const sheet = document.createElement("section");
    sheet.id = "print-resume-sheet";
    sheet.className = "print-only-resume";

    sheet.innerHTML = `
      <div class="pr-header">
        <div class="pr-header-left">
          <h1>${p.headerName}</h1>
          <p class="pr-subtitle">${p.subtitle}</p>
          <p class="pr-summary">${p.summary}</p>
          <div class="pr-contact-grid">
            <div class="pr-contact-item">${VEC.home} <span>${p.address}</span></div>
            <div class="pr-contact-item">${VEC.phone} <span>${p.phone}</span></div>
            <div class="pr-contact-item">${VEC.mail} <span>${p.email}</span></div>
          </div>
        </div>
        <div class="pr-photo-box">
          <div class="pr-photo-wrap">${getAvatarMarkup()}</div>
          <div class="pr-photo-name">${p.photoCaption}</div>
        </div>
      </div>

      <hr class="pr-rule" />

      <div class="pr-section">
        <h2>JOB EXPERIENCE</h2>
        ${p.jobExperience
          .map(
            (job) => `
            <div class="pr-row">
              <div class="pr-date">${job.period}</div>
              <div class="pr-detail">
                <strong>${job.title}</strong>
                <ul>${job.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
              </div>
            </div>`
          )
          .join("")}
      </div>

      <hr class="pr-rule" />

      <div class="pr-section">
        <h2>EDUCATION</h2>
        ${p.education
          .map(
            (ed) => `
            <div class="pr-row">
              <div class="pr-date">${ed.period}</div>
              <div class="pr-detail">
                <strong>${ed.school.replace("\n", "<br>")}</strong>
                <div>${ed.address}</div>
              </div>
            </div>`
          )
          .join("")}
      </div>

      <hr class="pr-rule" />

      <div class="pr-section">
        <h2>SKILLS</h2>
        <div class="pr-skills-cols">
          <ul>${p.skillsLeft.map((s) => `<li>${s}</li>`).join("")}</ul>
          <ul>${p.skillsRight.map((s) => `<li>${s}</li>`).join("")}</ul>
        </div>
      </div>

      <hr class="pr-rule" />

      <div class="pr-section">
        <h2>CHARACTER REFERENCES</h2>
        <div class="pr-refs-cols">
          ${p.references
            .map(
              (ref) => `
              <div>
                <strong>${ref.name}</strong>
                <div>- ${ref.role}</div>
                <div>- ${ref.phone}</div>
              </div>`
            )
            .join("")}
        </div>
      </div>

      <hr class="pr-rule" />

      <p class="pr-declare">${p.declaration}</p>
      <div class="pr-signature">
        <div class="pr-sig-line">${p.signatureName}</div>
        <div class="pr-sig-label">Signature</div>
      </div>
    `;

    document.body.appendChild(sheet);
  }
  buildPrintableResumeSheet();

  // --- SLIDING GALLERY INITIALIZER ---
  function initSkillGalleries(root = document) {
    root.querySelectorAll(".skill-gallery-box").forEach((box) => {
      if (box.dataset.ready) return;
      box.dataset.ready = "true";

      const viewport = box.querySelector(".gallery-viewport");
      const prevBtn = box.querySelector(".gallery-prev");
      const nextBtn = box.querySelector(".gallery-next");

      function slideBy(dir) {
        const slide = viewport.querySelector(".gallery-slide");
        if (!slide) return;
        const step = slide.getBoundingClientRect().width + 12;

        if (dir > 0 && viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 8) {
          viewport.scrollTo({ left: 0, behavior: "smooth" });
        } else if (dir < 0 && viewport.scrollLeft <= 8) {
          viewport.scrollTo({ left: viewport.scrollWidth, behavior: "smooth" });
        } else {
          viewport.scrollBy({ left: dir * step, behavior: "smooth" });
        }
      }

      prevBtn.addEventListener("click", () => slideBy(-1));
      nextBtn.addEventListener("click", () => slideBy(1));

      let paused = false;
      box.addEventListener("mouseenter", () => (paused = true));
      box.addEventListener("mouseleave", () => (paused = false));

      const timer = setInterval(() => {
        if (!document.body.contains(box)) {
          clearInterval(timer);
          return;
        }
        if (!paused) slideBy(1);
      }, 3600);
    });
  }

  // --- LEVEL 4 PROJECT 3-PHOTO CAROUSELS ---
  function initProjectCarousels(root = document) {
    root.querySelectorAll(".proj-carousel").forEach((car, carIdx) => {
      if (car.dataset.ready) return;
      car.dataset.ready = "true";

      const viewport = car.querySelector(".proj-viewport");
      const slides = car.querySelectorAll(".proj-slide");
      const dots = car.querySelectorAll(".proj-dot");
      const prevBtn = car.querySelector(".proj-prev");
      const nextBtn = car.querySelector(".proj-next");
      let current = 0;

      function goTo(idx) {
        current = (idx + slides.length) % slides.length;
        viewport.scrollTo({ left: current * viewport.clientWidth, behavior: "smooth" });
        dots.forEach((d, i) => d.classList.toggle("active", i === current));
      }

      prevBtn.addEventListener("click", () => goTo(current - 1));
      nextBtn.addEventListener("click", () => goTo(current + 1));
      dots.forEach((d, i) => d.addEventListener("click", () => goTo(i)));

      viewport.addEventListener("scroll", () => {
        if (!viewport.clientWidth) return;
        const idx = Math.round(viewport.scrollLeft / viewport.clientWidth);
        if (idx !== current && idx >= 0 && idx < slides.length) {
          current = idx;
          dots.forEach((d, i) => d.classList.toggle("active", i === current));
        }
      });

      let paused = false;
      car.addEventListener("mouseenter", () => (paused = true));
      car.addEventListener("mouseleave", () => (paused = false));

      const timer = setInterval(() => {
        if (!document.body.contains(car)) {
          clearInterval(timer);
          return;
        }
        if (!paused) goTo(current + 1);
      }, 3600 + carIdx * 450);
    });
  }

  // --- POPULATE ALL SLIDES WITH PHOTO & PROFILE ---
  document.getElementById("welcome-name").textContent = RESUME_DATA.bannerTitle;
  document.getElementById("welcome-sub").textContent = RESUME_DATA.bannerSubtitle;
  document.getElementById("welcome-fullname").textContent = RESUME_DATA.fullName;
  document.getElementById("welcome-school").textContent = RESUME_DATA.roleShort;

  ["welcome-avatar", "sidebar-avatar", "end-avatar", "full-avatar"].forEach((id) => {
    document.getElementById(id).innerHTML = getAvatarMarkup();
  });

  document.getElementById("sidebar-name").textContent = RESUME_DATA.fullName;
  document.getElementById("sidebar-role").textContent = RESUME_DATA.roleShort;
  document.getElementById("full-header-name").textContent = RESUME_DATA.fullName;
  document.getElementById("full-header-sub").textContent = RESUME_DATA.roleShort;

  document.getElementById("gems-row").innerHTML = [1, 2, 3, 4]
    .map((n) => `<div class="gem-slot" data-lvl="${n}" title="Level ${n} Core">${GEM_ARTS[n]}</div>`)
    .join("");

  document.getElementById("end-gems-showcase").innerHTML = [1, 2, 3, 4]
    .map((n) => `<div style="filter: drop-shadow(0 0 10px rgba(0,229,255,0.6))">${GEM_ARTS[n]}</div>`)
    .join("");

  // --- RESUME SECTION BUILDERS ---
  function buildSectionHTML(levelNum) {
    if (levelNum === 1) {
      return `
        <div class="about-hero-card">
          <div class="avatar-frame small-frame">${getAvatarMarkup()}</div>
          <div>
            <p class="about-bio">${RESUME_DATA.about}</p>
            <div class="quick-tags">
              <span class="mini-chip">3rd Year BSCpE</span>
              <span class="mini-chip">PUP Parañaque</span>
              <span class="mini-chip">ITDD OJT Intern</span>
            </div>
          </div>
        </div>

        <div class="contact-grid-2x2">
          <div class="contact-tile">
            <span class="tile-icon">${VEC.location}</span>
            <div><span class="tile-label">LOCATION</span><strong>${RESUME_DATA.contact.city}</strong></div>
          </div>
          <div class="contact-tile">
            <span class="tile-icon">${VEC.mail}</span>
            <div>
              <span class="tile-label">EMAIL (CLICK TO MESSAGE)</span>
              <button type="button" class="email-link-btn open-email-modal">${RESUME_DATA.contact.email}</button>
            </div>
          </div>
          <div class="contact-tile">
            <span class="tile-icon">${VEC.linkedin}</span>
            <div><span class="tile-label">LINKEDIN</span><a href="${RESUME_DATA.contact.linkedinUrl}" target="_blank" rel="noopener">${RESUME_DATA.contact.linkedinLabel}</a></div>
          </div>
          <div class="contact-tile">
            <span class="tile-icon">${VEC.github}</span>
            <div><span class="tile-label">GITHUB</span><a href="${RESUME_DATA.contact.githubUrl}" target="_blank" rel="noopener">${RESUME_DATA.contact.githubLabel}</a></div>
          </div>
          <div class="contact-tile">
            <span class="tile-icon">${VEC.facebook}</span>
            <div><span class="tile-label">FACEBOOK</span><a href="${RESUME_DATA.contact.facebookUrl}" target="_blank" rel="noopener">${RESUME_DATA.contact.facebookLabel}</a></div>
          </div>
          <div class="contact-tile">
            <span class="tile-icon">${VEC.instagram}</span>
            <div><span class="tile-label">INSTAGRAM</span><a href="${RESUME_DATA.contact.instagramUrl}" target="_blank" rel="noopener">${RESUME_DATA.contact.instagramLabel}</a></div>
          </div>
        </div>

        <div class="info-item">
          <div class="info-item-head">
            <strong>${RESUME_DATA.education[0].school}</strong>
            <span class="info-date">${RESUME_DATA.education[0].period}</span>
          </div>
          <p class="info-sub" style="color:var(--text); font-weight:600;">${RESUME_DATA.education[0].degree}</p>
          <p class="info-sub">${RESUME_DATA.education[0].address}</p>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:10px;">
          ${RESUME_DATA.education
            .slice(1)
            .map(
              (ed) => `
              <div class="info-item">
                <div class="info-item-head">
                  <strong>${ed.school}</strong>
                  <span class="info-date">${ed.period}</span>
                </div>
                <p class="info-sub">${ed.address}</p>
              </div>`
            )
            .join("")}
        </div>
      `;
    }

    if (levelNum === 2) {
      return `
        <div class="skills-3col top-aligned">
          ${RESUME_DATA.skillCategories
            .map(
              (cat) => `
              <div class="skill-cat-card">
                <h4>${cat.title}</h4>
                ${cat.items
                  .map(
                    (sk) => `
                    <div class="skill-bar-row">
                      <div class="skill-bar-head">
                        <span>${sk.name}</span>
                        <span class="cyan-glow-text">${sk.pct}%</span>
                      </div>
                      <div class="skill-bar-track">
                        <div class="skill-bar-fill" style="width:${sk.pct}%"></div>
                      </div>
                    </div>`
                  )
                  .join("")}
              </div>`
            )
            .join("")}
        </div>

        <div class="skill-gallery-box">
          <div class="gallery-header">
            <span class="inline-row sub-label" style="margin:0; color:var(--cyan);">
              ${VEC.camera} <span>SKILLS IN ACTION — SHOWCASE GALLERY</span>
            </span>
            <div class="gallery-controls no-print">
              <button type="button" class="gallery-btn gallery-prev" aria-label="Previous photo">${VEC.chevLeft}</button>
              <button type="button" class="gallery-btn gallery-next" aria-label="Next photo">${VEC.chevRight}</button>
            </div>
          </div>

          <div class="gallery-viewport">
            <div class="gallery-track">
              ${RESUME_DATA.skillGallery
                .map(
                  (item) => `
                  <figure class="gallery-slide">
                    <div class="gallery-img-wrap">
                      <img src="${item.src}" alt="${item.caption}"
                           onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
                      <div class="gallery-placeholder" style="display:none;">
                        ${VEC.camera}
                        <span>ADD ${item.src}</span>
                      </div>
                    </div>
                    <figcaption>${item.caption}</figcaption>
                  </figure>`
                )
                .join("")}
            </div>
          </div>
        </div>
      `;
    }

    if (levelNum === 3) {
      return `
        <div class="exp-featured">
          <div class="info-item-head">
            <strong>${RESUME_DATA.internship.title}</strong>
            <span class="info-date">${RESUME_DATA.internship.date}</span>
          </div>
          <p class="info-sub">${RESUME_DATA.internship.org}</p>
          <ul style="padding-left:18px; font-size:0.9rem;">
            ${RESUME_DATA.internship.bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
        </div>

        <div class="lead-layout">
          ${RESUME_DATA.organizations
            .map(
              (grp, idx) => `
              <div class="skill-cat-card ${idx === 0 ? "lead-col-tall" : ""}" style="gap:9px; justify-content:flex-start;">
                <div class="info-item-head" style="margin-bottom:2px;">
                  <h4>${grp.year}</h4>
                  <span class="info-date">${grp.period}</span>
                </div>
                <div style="display:flex; flex-direction:column; gap:8px;">
                  ${grp.roles
                    .map(
                      (r) => `
                      <div style="background:rgba(4,16,36,0.72); border:1px solid rgba(56,189,248,0.22); border-left:3px solid var(--cyan); padding:8px 10px; border-radius:3px; font-size:0.83rem; line-height:1.38; color:var(--text);">
                        ${r}
                      </div>`
                    )
                    .join("")}
                </div>
              </div>`
            )
            .join("")}

          <div class="skill-gallery-box lead-gallery-span">
            <div class="gallery-header">
              <span class="inline-row sub-label" style="margin:0; color:var(--cyan);">
                ${VEC.camera} <span>LEADERSHIP IN ACTION — GALLERY</span>
              </span>
              <div class="gallery-controls no-print">
                <button type="button" class="gallery-btn gallery-prev" aria-label="Previous photo">${VEC.chevLeft}</button>
                <button type="button" class="gallery-btn gallery-next" aria-label="Next photo">${VEC.chevRight}</button>
              </div>
            </div>

            <div class="gallery-viewport">
              <div class="gallery-track">
                ${RESUME_DATA.leadershipGallery
                  .map(
                    (item) => `
                    <figure class="gallery-slide">
                      <div class="gallery-img-wrap">
                        <img src="${item.src}" alt="${item.caption}"
                             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
                        <div class="gallery-placeholder" style="display:none;">
                          ${VEC.camera}
                          <span>ADD ${item.src}</span>
                        </div>
                      </div>
                      <figcaption>${item.caption}</figcaption>
                    </figure>`
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="projects-3col">
        ${RESUME_DATA.projects
          .map(
            (pr) => `
            <article class="project-tile" style="justify-content:flex-start; gap:12px;">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <span class="info-date">${pr.tag}</span>
                  <a href="${pr.url}" target="_blank" rel="noopener"
                     style="display:inline-flex; align-items:center; gap:5px; font-family:var(--font-hud); font-size:0.62rem; font-weight:700; color:var(--cyan); text-decoration:none; padding:3px 8px; border:1px solid var(--cyan); border-radius:3px; background:rgba(0,229,255,0.1);">
                    ${VEC.external} <span>View Live</span>
                  </a>
                </div>
                <div style="display:flex; flex-direction:column; align-items:flex-start; gap:6px; margin-top:8px;">
                  <h4>${pr.name}</h4>
                  <span class="mini-chip">${pr.role}</span>
                </div>
              </div>

              <p style="flex:1; margin:0;">${pr.desc}</p>

              <div class="proj-carousel">
                <div class="proj-viewport">
                  <div class="proj-track">
                    ${pr.photos
                      .map(
                        (src, idx) => `
                        <div class="proj-slide">
                          <img src="${src}" alt="${pr.name} photo ${idx + 1}"
                               onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
                          <div class="gallery-placeholder" style="display:none;">
                            ${VEC.camera}
                            <span>ADD ${src}</span>
                          </div>
                        </div>`
                      )
                      .join("")}
                  </div>
                </div>
                <button type="button" class="proj-nav proj-prev no-print" aria-label="Previous project photo">${VEC.chevLeft}</button>
                <button type="button" class="proj-nav proj-next no-print" aria-label="Next project photo">${VEC.chevRight}</button>
                <div class="proj-dots no-print">
                  ${pr.photos.map((_, idx) => `<button type="button" class="proj-dot ${idx === 0 ? "active" : ""}" aria-label="Photo ${idx + 1}"></button>`).join("")}
                </div>
              </div>

              <div class="pill-list" style="min-height:58px; align-content:flex-start; margin-top:2px;">
                ${pr.stack.map((st) => `<span>${st}</span>`).join("")}
              </div>
            </article>`
          )
          .join("")}
      </div>
      <div class="status-strip">
        <span class="inline-row">${VEC.trophy} <span><strong>&copy; 2026 Cj Ambano. All rights reserved.</strong></span></span>
        <span class="mini-chip">Portfolio Complete</span>
      </div>
    `;
  }

  // --- FULL RESUME + SMOOTH SCROLL-REVEAL TRANSITIONS ---
  let scrollObserver = null;
  function observeFullResumeCards() {
    const cards = document.querySelectorAll("#full-resume-content .resume-section-card");
    if (scrollObserver) scrollObserver.disconnect();

    cards.forEach((c) => {
      c.classList.add("scroll-reveal");
      c.classList.remove("is-visible");
    });

    if (!("IntersectionObserver" in window)) {
      cards.forEach((c) => c.classList.add("is-visible"));
      return;
    }

    scrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            scrollObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    cards.forEach((c) => scrollObserver.observe(c));
  }

  function renderFullResume() {
    const titles = {
      1: "About Me, Contact & Education",
      2: "Technical Skills",
      3: "Internship & Leadership Experience",
      4: "Projects",
    };
    const container = document.getElementById("full-resume-content");
    container.innerHTML = [1, 2, 3, 4]
      .map(
        (n) => `
        <article class="hud-panel resume-section-card">
          <h3>${titles[n]}</h3>
          <div style="display:flex; flex-direction:column; gap:12px;">
            ${buildSectionHTML(n)}
          </div>
        </article>`
      )
      .join("");
    initSkillGalleries(container);
    initProjectCarousels(container);
    observeFullResumeCards();
  }
  renderFullResume();

  // --- SCREEN NAVIGATION & LEVEL CLEANUP ---
  let currentLevel = 1;
  const clearedLevels = new Set();
  const stageContainer = document.getElementById("stage-container");
  let cleanupLevel = null;

  function showScreen(id) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (id === "screen-full-resume") {
      setTimeout(observeFullResumeCards, 60);
    }
  }

  function updateSidebarHUD() {
    document.getElementById("xp-label").textContent = `LVL ${currentLevel} / 4`;
    document.getElementById("xp-bar-fill").style.width = `${(clearedLevels.size / 4) * 100}%`;
    document.querySelectorAll(".gem-slot").forEach((g) => {
      g.classList.toggle("earned", clearedLevels.has(Number(g.dataset.lvl)));
    });
    document.querySelectorAll(".skill-slot").forEach((s) => {
      s.classList.toggle("earned", clearedLevels.has(Number(s.dataset.lvl)));
    });
  }

  function replaceWithUnlockedInfo(lvl, title, nextLabel) {
    clearedLevels.add(lvl);
    updateSidebarHUD();

    setTimeout(() => {
      if (cleanupLevel) { cleanupLevel(); cleanupLevel = null; }

      stageContainer.innerHTML = `
        <div class="unlocked-stage">
          <div class="unlocked-banner">
            <h3 class="inline-row">${VEC.check} <span>LEVEL ${lvl} CLEARED — ${title} UNLOCKED</span></h3>
            <button type="button" id="btn-next-lvl" class="btn-3d btn-sm">${nextLabel}</button>
          </div>
          <div class="unlocked-body">
            ${buildSectionHTML(lvl)}
          </div>
        </div>
      `;

      initSkillGalleries(stageContainer);
      initProjectCarousels(stageContainer);

      document.getElementById("btn-next-lvl").addEventListener("click", () => {
        if (lvl < 4) {
          currentLevel = lvl + 1;
          loadLevel(currentLevel);
        } else {
          showScreen("screen-end");
        }
      });
    }, 850);
  }

  // --- LEVEL 1: COMPONENT MATCH ---
  function renderLevel1() {
    const items = [
      { id: "resistor", label: "RESISTOR" },
      { id: "capacitor", label: "CAPACITOR" },
      { id: "led", label: "LED" },
      { id: "microchip", label: "MICROCHIP" },
      { id: "inductor", label: "INDUCTOR" },
    ];
    const shuffled = [...items].sort(() => Math.random() - 0.5);

    stageContainer.innerHTML = `
      <div class="stage-header">
        <h2>LEVEL 1 CHALLENGE: COMPONENT MATCH</h2>
        <span class="reward-badge">REWARD: ABOUT ME &amp; EDUCATION</span>
      </div>
      <p class="stage-hint">Drag a glowing trace from each component icon on the left to the glowing dot on its matching nameplate (or click left, then click right).</p>
      <div class="match-arena" id="match-arena">
        <svg id="match-svg" class="match-svg"></svg>
        <div class="match-col">
          ${items.map((it) => `<button type="button" class="comp-node" data-id="${it.id}">${COMP_ICONS[it.id]}</button>`).join("")}
        </div>
        <div class="match-col right">
          ${shuffled.map((it) => `<button type="button" class="name-slot" data-id="${it.id}"><span class="slot-dot"></span><span>${it.label}</span></button>`).join("")}
        </div>
      </div>
      <div id="l1-fb" class="feedback-bar">0 / 5 Components Connected</div>
    `;

    const arena = document.getElementById("match-arena");
    const svg = document.getElementById("match-svg");
    const fb = document.getElementById("l1-fb");
    const pairs = [];
    let selectedNode = null;
    let draggingNode = null;
    let tempLine = null;
    let solved = false;

    function rightEdgeOf(el) {
      const aRect = arena.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      return { x: r.right - aRect.left, y: r.top + r.height / 2 - aRect.top };
    }

    function dotCenterOf(slotEl) {
      const aRect = arena.getBoundingClientRect();
      const dot = slotEl.querySelector(".slot-dot").getBoundingClientRect();
      return { x: dot.left + dot.width / 2 - aRect.left, y: dot.top + dot.height / 2 - aRect.top };
    }

    function curvePath(x1, y1, x2, y2) {
      const dx = Math.abs(x2 - x1) * 0.45;
      return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
    }

    function drawLines() {
      pairs.forEach((p) => {
        const a = rightEdgeOf(p.left);
        const b = dotCenterOf(p.right);
        p.path.setAttribute("d", curvePath(a.x, a.y, b.x, b.y));
      });
    }

    function tryMatch(leftEl, rightEl) {
      if (solved || leftEl.classList.contains("matched") || rightEl.classList.contains("matched")) return;
      if (leftEl.dataset.id === rightEl.dataset.id) {
        leftEl.classList.remove("selected");
        leftEl.classList.add("matched");
        rightEl.classList.add("matched");

        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("fill", "none");
        path.setAttribute("stroke", "#22c55e");
        path.setAttribute("stroke-width", "3.5");
        path.setAttribute("stroke-linecap", "round");
        svg.appendChild(path);
        pairs.push({ left: leftEl, right: rightEl, path });
        drawLines();

        fb.innerHTML = `${VEC.check} <span>Connected ${rightEl.textContent.trim()}! (${pairs.length} / 5)</span>`;
        fb.className = "feedback-bar ok";

        if (pairs.length === 5) {
          solved = true;
          fb.innerHTML = `${VEC.check} <span>ALL 5 MATCHED! Decrypting About Me &amp; Education...</span>`;
          replaceWithUnlockedInfo(1, "ABOUT ME & EDUCATION", "NEXT: LEVEL 2 →");
        }
      } else {
        fb.innerHTML = `${VEC.alert} <span>Mismatch! That symbol is not ${rightEl.textContent.trim()}.</span>`;
        fb.className = "feedback-bar err";
        leftEl.classList.remove("selected");
      }
      selectedNode = null;
    }

    arena.querySelectorAll(".comp-node").forEach((node) => {
      node.addEventListener("pointerdown", (e) => {
        if (solved || node.classList.contains("matched")) return;
        arena.querySelectorAll(".comp-node").forEach((n) => n.classList.remove("selected"));
        node.classList.add("selected");
        selectedNode = node;
        draggingNode = node;
        document.body.classList.add("dragging-wire");

        tempLine = document.createElementNS("http://www.w3.org/2000/svg", "path");
        tempLine.setAttribute("fill", "none");
        tempLine.setAttribute("stroke", "#00e5ff");
        tempLine.setAttribute("stroke-width", "3.5");
        tempLine.setAttribute("stroke-dasharray", "6 4");
        svg.appendChild(tempLine);

        const c = rightEdgeOf(node);
        const aRect = arena.getBoundingClientRect();
        tempLine.setAttribute("d", curvePath(c.x, c.y, e.clientX - aRect.left, e.clientY - aRect.top));
      });
    });

    const onMove = (e) => {
      if (!draggingNode || !tempLine) return;
      const c = rightEdgeOf(draggingNode);
      const aRect = arena.getBoundingClientRect();
      tempLine.setAttribute("d", curvePath(c.x, c.y, e.clientX - aRect.left, e.clientY - aRect.top));
    };

    const onUp = (e) => {
      if (!draggingNode) return;
      const slot = document.elementFromPoint(e.clientX, e.clientY)?.closest(".name-slot");
      if (tempLine) tempLine.remove();
      tempLine = null;
      document.body.classList.remove("dragging-wire");
      if (slot) tryMatch(draggingNode, slot);
      draggingNode = null;
    };

    window.addEventListener("resize", drawLines);
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);

    arena.querySelectorAll(".name-slot").forEach((slot) => {
      slot.addEventListener("click", () => {
        if (selectedNode) tryMatch(selectedNode, slot);
      });
    });

    cleanupLevel = () => {
      window.removeEventListener("resize", drawLines);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
    };
  }

  // --- LEVEL 2: LED CIRCUIT ---
  function renderLevel2() {
    stageContainer.innerHTML = `
      <div class="stage-header">
        <h2>LEVEL 2 CHALLENGE: LED CIRCUIT</h2>
        <span class="reward-badge">REWARD: TECHNICAL SKILLS</span>
      </div>
      <p class="stage-hint">Drag or click the correct resistor into the circuit slot to safely light up the 5V LED.</p>

      <div class="schematic-box">
        <span class="cyan-glow-text">5V BATTERY ───</span>
        <div id="l2-slot" class="drop-target">PLACE RESISTOR HERE</div>
        <span class="cyan-glow-text">───</span>
        <div class="led-wrap">
          <div id="l2-led" class="led-bulb" title="LED"></div>
          <div class="led-legs"></div>
        </div>
      </div>

      <div class="choice-cards">
        <button type="button" class="choice-card" data-ohms="10">
          ${resistorCardSvg("#78350f", "#111827", "#111827")}
          <span>10 OHM</span>
        </button>
        <button type="button" class="choice-card" data-ohms="470">
          ${resistorCardSvg("#facc15", "#7e22ce", "#78350f")}
          <span>470 OHM</span>
        </button>
        <button type="button" class="choice-card" data-ohms="10000">
          ${resistorCardSvg("#78350f", "#111827", "#f97316")}
          <span>10K OHM</span>
        </button>
      </div>

      <div id="l2-fb" class="feedback-bar">Select or drag a resistor to test the circuit.</div>
    `;

    const slot = document.getElementById("l2-slot");
    const led = document.getElementById("l2-led");
    const fb = document.getElementById("l2-fb");
    let solved = false;

    function placeResistor(card) {
      if (solved) return;
      const ohms = card.dataset.ohms;
      slot.innerHTML = card.innerHTML;
      slot.classList.add("filled");
      led.classList.remove("lit", "blown");

      if (ohms === "470") {
        solved = true;
        led.classList.add("lit");
        fb.innerHTML = `${VEC.check} <span>470 OHM OPTIMAL! LED lit up safely—loading Technical Skills...</span>`;
        fb.className = "feedback-bar ok";
        replaceWithUnlockedInfo(2, "TECHNICAL SKILLS", "NEXT: LEVEL 3 →");
      } else if (ohms === "10") {
        led.classList.add("blown");
        fb.innerHTML = `${VEC.alert} <span>OVERCURRENT! 10 OHM is too low and overloaded the LED. Try 470 OHM.</span>`;
        fb.className = "feedback-bar err";
      } else {
        fb.innerHTML = `${VEC.dim} <span>TOO DIM! 10K OHM restricts too much current. Try 470 OHM.</span>`;
        fb.className = "feedback-bar";
      }
    }

    cleanupLevel = enableDragOrClick(stageContainer.querySelectorAll(".choice-card"), slot, placeResistor);
  }

  // --- LEVEL 3: AND LOGIC GATE ---
  function renderLevel3() {
    stageContainer.innerHTML = `
      <div class="stage-header">
        <h2>LEVEL 3 CHALLENGE: AND LOGIC GATE</h2>
        <span class="reward-badge">REWARD: EXPERIENCE &amp; LEADERSHIP</span>
      </div>
      <p class="stage-hint">Place the <strong>AND</strong> logic gate into the slot and toggle both Input A and Input B so Output = 1.</p>

      <div class="schematic-box">
        <div class="logic-switches">
          <button type="button" id="l3-a" class="toggle-sw" data-val="0">INPUT A: 0</button>
          <button type="button" id="l3-b" class="toggle-sw" data-val="0">INPUT B: 0</button>
        </div>
        <span class="cyan-glow-text">───</span>
        <div id="l3-slot" class="drop-target">PLACE GATE HERE</div>
        <span class="cyan-glow-text">───</span>
        <div id="l3-out" class="output-lamp">OUTPUT: 0</div>
      </div>

      <div class="choice-cards">
        <button type="button" class="choice-card" data-gate="AND">${gateSvg("AND")}<span>AND</span></button>
        <button type="button" class="choice-card" data-gate="OR">${gateSvg("OR")}<span>OR</span></button>
        <button type="button" class="choice-card" data-gate="XOR">${gateSvg("XOR")}<span>XOR</span></button>
      </div>

      <div id="l3-fb" class="feedback-bar">Place the AND gate and set A=1, B=1.</div>
    `;

    const slot = document.getElementById("l3-slot");
    const swA = document.getElementById("l3-a");
    const swB = document.getElementById("l3-b");
    const outEl = document.getElementById("l3-out");
    const fb = document.getElementById("l3-fb");
    let chosenGate = null;
    let solved = false;

    function evaluate() {
      if (solved) return;
      const a = Number(swA.dataset.val);
      const b = Number(swB.dataset.val);
      if (!chosenGate) return;

      let out = 0;
      if (chosenGate === "AND") out = a && b ? 1 : 0;
      if (chosenGate === "OR") out = a || b ? 1 : 0;
      if (chosenGate === "XOR") out = a !== b ? 1 : 0;

      outEl.textContent = `OUTPUT: ${out}`;
      outEl.classList.toggle("high", out === 1);

      if (chosenGate === "AND" && out === 1) {
        solved = true;
        fb.innerHTML = `${VEC.check} <span>AND GATE OUTPUT = 1! Loading Experience &amp; Leadership...</span>`;
        fb.className = "feedback-bar ok";
        replaceWithUnlockedInfo(3, "INTERNSHIP & LEADERSHIP", "FINAL LEVEL: BOSS →");
      } else if (chosenGate !== "AND") {
        fb.innerHTML = `${VEC.alert} <span>${chosenGate} gate placed—this challenge requires the AND gate!</span>`;
        fb.className = "feedback-bar err";
      } else {
        fb.textContent = "AND gate placed! Now toggle both INPUT A and INPUT B to 1.";
        fb.className = "feedback-bar";
      }
    }

    [swA, swB].forEach((sw, i) => {
      const label = i === 0 ? "INPUT A" : "INPUT B";
      sw.addEventListener("click", () => {
        if (solved) return;
        const next = sw.dataset.val === "1" ? "0" : "1";
        sw.dataset.val = next;
        sw.textContent = `${label}: ${next}`;
        sw.classList.toggle("on", next === "1");
        evaluate();
      });
    });

    cleanupLevel = enableDragOrClick(stageContainer.querySelectorAll(".choice-card"), slot, (card) => {
      if (solved) return;
      chosenGate = card.dataset.gate;
      slot.innerHTML = card.innerHTML;
      slot.classList.add("filled");
      evaluate();
    });
  }

  // --- LEVEL 4: FINAL BOSS BATTLE ---
  function renderLevel4() {
    let roundIdx = 0;
    let heroHp = 100;
    let bossHp = 100;

    function drawBossUI(hitTarget = null, beam = false) {
      const round = RESUME_DATA.bossRounds[roundIdx];
      stageContainer.innerHTML = `
        <div class="stage-header">
          <h2>FINAL LEVEL: DEFEAT MECH SENTINEL</h2>
          <span class="reward-badge">REWARD: PROJECTS (1–3)</span>
        </div>

        <div class="battle-arena" id="battle-arena">
          <div class="arena-floor"></div>
          ${beam ? `<div class="laser-beam"></div>` : ""}
          <div class="fighters-row">
            <div class="fighter-side">
              <div class="hp-label"><span>CJ (SHIELD)</span><span>${heroHp} / 100</span></div>
              <div class="hp-track"><div class="hp-fill hero" style="width:${heroHp}%"></div></div>
              <div id="hero-sprite" class="sprite-wrap ${hitTarget === "hero" ? "hit" : ""}">${HERO_FIGHTER_SVG}</div>
            </div>

            <div class="fighter-side">
              <div class="hp-label"><span>MECH SENTINEL</span><span>${bossHp} / 100</span></div>
              <div class="hp-track"><div class="hp-fill boss" style="width:${bossHp}%"></div></div>
              <div id="boss-sprite" class="sprite-wrap ${hitTarget === "boss" ? "hit" : ""}">${MECH_BOSS_SVG}</div>
            </div>
          </div>
        </div>

        <div class="boss-prompt">
          <strong>ROUND ${Math.min(roundIdx + 1, RESUME_DATA.bossRounds.length)} / ${RESUME_DATA.bossRounds.length}:</strong>
          ${round ? round.prompt : "MECH SENTINEL DESTROYED!"}
        </div>

        <div class="choice-cards">
          ${round
            ? round.options
                .map(
                  (opt, idx) =>
                    `<button type="button" class="choice-card boss-move" data-idx="${idx}"><span>${opt.label}</span></button>`
                )
                .join("")
            : ""}
        </div>

        <div id="l4-fb" class="feedback-bar">Choose the right engineering strike!</div>
      `;

      if (!round) return;

      stageContainer.querySelectorAll(".boss-move").forEach((btn) => {
        btn.addEventListener("click", () => {
          const choice = round.options[Number(btn.dataset.idx)];

          if (choice.correct) {
            bossHp = Math.max(0, bossHp - round.dmg);
            roundIdx++;
            if (bossHp <= 0 || roundIdx >= RESUME_DATA.bossRounds.length) {
              bossHp = 0;
              drawBossUI("boss", true);
              const fb = document.getElementById("l4-fb");
              fb.innerHTML = `${VEC.trophy} <span>MECH SENTINEL DEFEATED! Unlocking Projects...</span>`;
              fb.className = "feedback-bar ok";
              replaceWithUnlockedInfo(4, "PROJECTS", "FINISH ADVENTURE →");
            } else {
              drawBossUI("boss", true);
              const fb = document.getElementById("l4-fb");
              fb.innerHTML = `${VEC.bolt} <span>${choice.msg}</span>`;
              fb.className = "feedback-bar ok";
            }
          } else {
            heroHp = heroHp <= 20 ? 100 : heroHp - 20;
            drawBossUI("hero", false);
            const fb = document.getElementById("l4-fb");
            fb.innerHTML = `${VEC.alert} <span>${choice.msg}</span>`;
            fb.className = "feedback-bar err";
          }
        });
      });
    }

    drawBossUI();
  }

  function enableDragOrClick(cards, dropTarget, onSelect) {
    const cleanups = [];
    cards.forEach((card) => {
      const onDown = (e) => {
        const startX = e.clientX;
        const startY = e.clientY;
        let clone = null;
        let moved = false;

        const onMove = (me) => {
          if (!moved && Math.hypot(me.clientX - startX, me.clientY - startY) > 6) {
            moved = true;
            clone = card.cloneNode(true);
            clone.classList.add("drag-clone");
            document.body.appendChild(clone);
          }
          if (clone) {
            clone.style.left = `${me.clientX}px`;
            clone.style.top = `${me.clientY}px`;
            const over = document.elementFromPoint(me.clientX, me.clientY)?.closest(".drop-target");
            dropTarget.classList.toggle("hovering", over === dropTarget);
          }
        };

        const onUp = (ue) => {
          document.removeEventListener("pointermove", onMove);
          document.removeEventListener("pointerup", onUp);
          dropTarget.classList.remove("hovering");

          if (clone) {
            clone.remove();
            clone = null;
            const droppedOn = document.elementFromPoint(ue.clientX, ue.clientY)?.closest(".drop-target");
            if (droppedOn === dropTarget) onSelect(card);
          } else {
            onSelect(card);
          }
        };

        document.addEventListener("pointermove", onMove);
        document.addEventListener("pointerup", onUp);
      };
      card.addEventListener("pointerdown", onDown);
      cleanups.push(() => card.removeEventListener("pointerdown", onDown));
    });
    return () => cleanups.forEach((fn) => fn());
  }

  function loadLevel(lvl) {
    if (cleanupLevel) { cleanupLevel(); cleanupLevel = null; }
    currentLevel = lvl;
    updateSidebarHUD();
    if (lvl === 1) renderLevel1();
    if (lvl === 2) renderLevel2();
    if (lvl === 3) renderLevel3();
    if (lvl === 4) renderLevel4();
  }

  function restartAdventure(goWelcome = false) {
    if (cleanupLevel) { cleanupLevel(); cleanupLevel = null; }
    clearedLevels.clear();
    currentLevel = 1;
    updateSidebarHUD();
    if (goWelcome) {
      showScreen("screen-welcome");
    } else {
      showScreen("screen-game");
      loadLevel(1);
    }
  }

  // --- GLOBAL BUTTONS ---
  document.getElementById("btn-start-adventure").addEventListener("click", () => {
    showScreen("screen-game");
    loadLevel(1);
  });

  document.getElementById("btn-skip-to-resume").addEventListener("click", () => showScreen("screen-full-resume"));
  document.getElementById("btn-view-full-top").addEventListener("click", () => showScreen("screen-full-resume"));
  document.getElementById("btn-restart-top").addEventListener("click", () => restartAdventure(false));
  document.getElementById("btn-end-view-resume").addEventListener("click", () => showScreen("screen-full-resume"));
  document.getElementById("btn-end-play-again").addEventListener("click", () => restartAdventure(false));
  document.getElementById("btn-full-play-again").addEventListener("click", () => restartAdventure(true));
  document.getElementById("btn-full-print").addEventListener("click", () => window.print());
});