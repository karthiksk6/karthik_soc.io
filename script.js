// =========================================
// 1. MOBILE HAMBURGER MENU
// =========================================
const hamburgerBtn = document.getElementById("hamburger-btn");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-links a");

hamburgerBtn.addEventListener("click", () => {
  hamburgerBtn.classList.toggle("open");
  navMenu.classList.toggle("open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburgerBtn.classList.remove("open");
    navMenu.classList.remove("open");
  });
});

// =========================================
// 2. TERMINAL TYPING EFFECT
// =========================================
const roles = [
  "Security Analyst",
  "Cybersecurity Engineer",
  "SIEM & Incident Responder",
  "System Administrator",
  "Network Security Specialist"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedElement = document.getElementById("typed-text");

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    typedElement.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedElement.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 45 : 95;

  if (!isDeleting && charIndex === currentRole.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

document.addEventListener("DOMContentLoaded", typeEffect);

// =========================================
// 3. 3D SECURITY ID CARD TILT & FLIP
// =========================================
const idCard = document.getElementById("security-id-card");
const idGlare = document.getElementById("id-glare");

if (idCard) {
  idCard.addEventListener("click", () => {
    idCard.classList.toggle("flipped");
    idCard.style.transform = idCard.classList.contains("flipped")
      ? "rotateY(180deg)"
      : "rotateX(0deg) rotateY(0deg) scale(1)";
  });

  idCard.addEventListener("mousemove", (e) => {
    if (idCard.classList.contains("flipped")) return;

    const rect = idCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;

    idCard.style.transition = "transform 0.08s ease-out";
    idCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;

    if (idGlare) {
      const glareX = (x / rect.width) * 100;
      const glareY = (y / rect.height) * 100;
      idGlare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(0, 255, 102, 0.22), rgba(255, 42, 75, 0.08) 40%, transparent 70%)`;
    }
  });

  idCard.addEventListener("mouseleave", () => {
    idCard.style.transition = "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)";
    idCard.style.transform = idCard.classList.contains("flipped")
      ? "rotateY(180deg)"
      : "rotateX(0deg) rotateY(0deg) scale(1)";
  });
}

// =========================================
// 4. LIVE SIEM TRIAGE SIMULATOR
// =========================================
const siemAlerts = [
  {
    log: `[TIMESTAMP] 2026-11-28T06:14:22Z
[SOURCE_IP] 185.220.101.4 (Tor Exit Node)
[TARGET_IP] 10.0.4.12 (prod-auth-gw01)
[EVENT]     420 failed SSH logins in 60s for user 'root'
[MITRE]     T1110.001 - Brute Force: Password Guessing`,
    remediation: "IP 185.220.101.4 blocked at perimeter firewall & fail2ban rule enforced.",
    resolved: false
  },
  {
    log: `[TIMESTAMP] 2026-11-28T06:18:05Z
[ENDPOINT]  WIN-FINANCE-04 (10.0.5.88)
[PROCESS]   powershell.exe -NoP -NonI -W Hidden -Enc JABzAD0...
[PARENT]    WINWORD.EXE (Invoice_Q4.docm)
[MITRE]     T1059.001 - Command & Scripting Interpreter: PowerShell`,
    remediation: "Host WIN-FINANCE-04 isolated via EDR & malicious process PID 4812 terminated.",
    resolved: false
  },
  {
    log: `[TIMESTAMP] 2026-11-28T06:21:49Z
[SOURCE_IP] 10.0.8.45 (dev-workstation-09)
[QUERY]     a9f8e21.c2-sync.xyz (TXT Record every 30s)
[BYTES_OUT] 14.2 MB over DNS port 53
[MITRE]     T1071.004 - Application Layer Protocol: DNS`,
    remediation: "Domain c2-sync.xyz sinkholed in internal DNS & packet capture queued for forensics.",
    resolved: false
  }
];

let currentAlertIdx = 0;
const alertButtons = document.querySelectorAll(".alert-item");
const logScreen = document.getElementById("log-screen");
const containBtn = document.getElementById("contain-btn");
const triageStatus = document.getElementById("triage-status");
const activeThreatsCount = document.getElementById("active-threats-count");

function renderAlert(index) {
  currentAlertIdx = index;
  const alertData = siemAlerts[index];

  alertButtons.forEach((btn) => btn.classList.remove("active"));
  alertButtons[index].classList.add("active");

  logScreen.textContent = alertData.log;

  if (alertData.resolved) {
    containBtn.disabled = true;
    containBtn.textContent = "Threat Contained";
    triageStatus.innerHTML = `<span class="green-text">[RESOLVED] ${alertData.remediation}</span>`;
  } else {
    containBtn.disabled = false;
    containBtn.textContent = "Execute Containment";
    triageStatus.textContent = "Status: Awaiting Analyst Action";
  }
}

alertButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const idx = parseInt(btn.getAttribute("data-alert"), 10);
    renderAlert(idx);
  });
});

containBtn.addEventListener("click", () => {
  const alertData = siemAlerts[currentAlertIdx];
  if (!alertData.resolved) {
    alertData.resolved = true;
    alertButtons[currentAlertIdx].classList.add("resolved");
    renderAlert(currentAlertIdx);

    const remaining = siemAlerts.filter((a) => !a.resolved).length;
    activeThreatsCount.textContent = `ACTIVE ALERTS: ${remaining}`;
    if (remaining === 0) {
      activeThreatsCount.className = "green-text";
      activeThreatsCount.textContent = "ALL THREATS CONTAINED";
    }
  }
});

renderAlert(0);

// =========================================
// 5. SCROLL REVEAL ANIMATION
// =========================================
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// =========================================
// 6. INTERACTIVE CYBER NODE CANVAS (GREEN & RED)
// =========================================
const canvas = document.getElementById("cyber-canvas");
const ctx = canvas.getContext("2d");

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const nodes = [];
const nodeCount = 55;

for (let i = 0; i < nodeCount; i++) {
  nodes.push({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.7,
    vy: (Math.random() - 0.5) * 0.7,
    color: Math.random() > 0.2 ? "#00ff66" : "#ff2a4b"
  });
}

function animateCanvas() {
  ctx.clearRect(0, 0, width, height);

  for (let i = 0; i < nodes.length; i++) {
    const n1 = nodes[i];
    n1.x += n1.vx;
    n1.y += n1.vy;

    if (n1.x < 0 || n1.x > width) n1.vx *= -1;
    if (n1.y < 0 || n1.y > height) n1.vy *= -1;

    ctx.beginPath();
    ctx.arc(n1.x, n1.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = n1.color;
    ctx.fill();

    for (let j = i + 1; j < nodes.length; j++) {
      const n2 = nodes[j];
      const dx = n1.x - n2.x;
      const dy = n1.y - n2.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 130) {
        ctx.beginPath();
        ctx.moveTo(n1.x, n1.y);
        ctx.lineTo(n2.x, n2.y);
        const isThreat = n1.color === "#ff2a4b" || n2.color === "#ff2a4b";
        ctx.strokeStyle = isThreat
          ? `rgba(255, 42, 75, ${1 - dist / 130})`
          : `rgba(0, 255, 102, ${1 - dist / 130})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animateCanvas);
}

animateCanvas();

// =========================================
// 7. SCROLL SPY GLOW & ANIMATED RED LINE
// =========================================
const progressBar = document.getElementById("nav-progress-bar");
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

function updateNavbarScroll() {
  // 1. Animate the red scroll progress bar across the navbar
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  if (progressBar) {
    progressBar.style.width = `${scrollPercent}%`;
  }

  // 2. Highlight & glow the active section link in the navbar
  let currentSectionId = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 160;
    const sectionHeight = section.offsetHeight;
    if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
      currentSectionId = section.getAttribute("id");
    }
  });

  navItems.forEach((link) => {
    link.classList.remove("active-section");
    if (currentSectionId && link.getAttribute("href") === `#${currentSectionId}`) {
      link.classList.add("active-section");
    }
  });
}

window.addEventListener("scroll", updateNavbarScroll);
window.addEventListener("load", updateNavbarScroll);

// =========================================
// 8. THREAT FORENSICS REPORT ACCORDION
// =========================================
const intelButtons = document.querySelectorAll(".toggle-intel-btn");

intelButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".intel-card");
    const isExpanded = card.classList.toggle("expanded");

    btn.innerHTML = isExpanded
      ? "COLLAPSE INVESTIGATION PARAMETERS &uarr;"
      : "EXPAND COMPLETE INVESTIGATION PARAMETERS &darr;";
  });
});

// =========================================
// 9. CERTIFICATE LIGHTBOX INSPECTOR
// =========================================
const certImageBoxes = document.querySelectorAll(".cert-image-right");
const certModal = document.getElementById("cert-modal");
const certModalImg = document.getElementById("cert-modal-img");
const certModalTitle = document.getElementById("cert-modal-title");
const certModalClose = document.getElementById("cert-modal-close");

certImageBoxes.forEach((box) => {
  box.addEventListener("click", () => {
    const img = box.querySelector("img");
    if (!img || img.style.display === "none") return;

    certModalImg.src = img.src;
    certModalTitle.textContent = box.getAttribute("data-cert-title") || "CERTIFICATE INSPECTION";
    certModal.classList.add("open");
    certModal.setAttribute("aria-hidden", "false");
  });
});

function closeCertModal() {
  if (!certModal) return;
  certModal.classList.remove("open");
  certModal.setAttribute("aria-hidden", "true");
}

if (certModalClose) {
  certModalClose.addEventListener("click", closeCertModal);
}

if (certModal) {
  certModal.addEventListener("click", (e) => {
    if (e.target === certModal) closeCertModal();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCertModal();
});


// =========================================
// 10. EXPERIENCE DOCUMENT LIGHTBOX VIEWER
// =========================================
const expDocButtons = document.querySelectorAll(".open-doc-modal");

expDocButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const imgSrc = btn.getAttribute("data-doc-src");
    const docTitle = btn.getAttribute("data-doc-title");

    if (certModal && certModalImg && imgSrc) {
      certModalImg.src = imgSrc;
      certModalTitle.textContent = docTitle || "DOCUMENT VERIFICATION";
      certModal.classList.add("open");
      certModal.setAttribute("aria-hidden", "false");
    }
  });
});


// =========================================
// 11. DIRECT PACKET DISPATCH MAIL HANDLER
// =========================================
const secureContactForm = document.getElementById("secure-contact-form");

if (secureContactForm) {
  secureContactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const senderName = document.getElementById("sender-name").value.trim();
    const payloadText = document.getElementById("sender-payload").value.trim();

    const subject = encodeURIComponent(`[SOC Portfolio Inquiry] From ${senderName}`);
    const body = encodeURIComponent(`Sender Identifier: ${senderName}\n\nData Payload:\n${payloadText}`);

    window.location.href = `mailto:neetipallikarthik1@gmail.com?subject=${subject}&body=${body}`;
  });
}