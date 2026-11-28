// 1. Calm Music Toggle
const musicBtn = document.getElementById("music-btn");
const bgMusic = document.getElementById("bg-music");

musicBtn.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play();
    musicBtn.textContent = "Pause Music";
    musicBtn.setAttribute("aria-pressed", "true");
  } else {
    bgMusic.pause();
    musicBtn.textContent = "Play Calm Music";
    musicBtn.setAttribute("aria-pressed", "false");
  }
});

// 2. Live Countdown Timer to Friday, Dec 4, 2026 at 6:00 PM
const deadline = new Date("2026-12-04T18:00:00").getTime();

function updateCountdown() {
  const now = Date.now();
  const diff = deadline - now;

  if (diff <= 0) {
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// 3. Emergency Pause Modal + Falling "DON'T" Interrupt
const urgeBtn = document.getElementById("urge-btn");
const urgeModal = document.getElementById("urge-modal");
const closeModalBtn = document.getElementById("close-modal-btn");

function triggerDontDrop() {
  const positions = ["dont-left", "dont-center", "dont-right"];

  positions.forEach((posClass, index) => {
    const drop = document.createElement("div");
    drop.className = `dont-drop ${posClass}`;
    drop.textContent = "DON'T";
    drop.style.animationDelay = `${index * 0.15}s`;
    urgeModal.appendChild(drop);

    setTimeout(() => {
      drop.remove();
    }, 3800);
  });
}

urgeBtn.addEventListener("click", () => {
  urgeModal.showModal();
  triggerDontDrop();
});

closeModalBtn.addEventListener("click", () => {
  urgeModal.close();
});

// Close modal if she taps outside the card backdrop
urgeModal.addEventListener("click", (event) => {
  if (event.target === urgeModal) {
    urgeModal.close();
  }
});

// 4. Date-Locked, Permanent Timestamped Check-In Tracker + Full-Screen Takeover
const checkboxes = document.querySelectorAll('#nightly-check-in-tracker input[type="checkbox"]');
const savedProgress = JSON.parse(localStorage.getItem("irrefutableCheckins")) || {};

const hypeMessages = [
  "Good job!", "You did well!", "Proud of you!", "I believe in you!",
  "Almost there!", "You are the catch!", "Another day, another slay!",
  "Standards maintained!", "Self-respect looks good on you!", "Zero crumbs accepted!",
  "Main character energy!", "Unbothered and thriving!", "Peace protected!",
  "You deserve real effort!", "Leveling up daily!", "No chasing, ever!",
  "Queen behavior!", "You stood on business!", "Healing in real time!",
  "Too busy winning!", "Protected your energy!", "Look at that discipline!",
  "High standards only!", "You chose yourself today!", "Not folding under pressure!",
  "Grace and self-control!", "Future you is thanking you!", "Pure willpower!",
  "Unmatched self-worth!", "Keeping your crown straight!", "One step closer to Friday!",
  "Strength looks effortless on you!", "You didn't settle!", "Calm, cool, collected!",
  "Masterclass in patience!", "You set the bar!", "Big win tonight!", "Irrefutable strength!"
];

const badgeColors = [
  { bg: "#e0f2fe", text: "#0369a1" },
  { bg: "#f3e8ff", text: "#6b21a8" },
  { bg: "#dcfce7", text: "#166534" },
  { bg: "#fce7f3", text: "#9d174d" },
  { bg: "#ffedd5", text: "#9a3412" },
  { bg: "#fef9c3", text: "#854d0e" }
];

const confettiColors = ["#89cff0", "#5ab2de", "#c084fc", "#4ade80", "#fb7185", "#facc15"];

function spawnConfettiBurst(container, count = 80) {
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = `${10 + Math.random() * 80}vw`;
    piece.style.top = `${10 + Math.random() * 60}vh`;
    piece.style.backgroundColor = confettiColors[i % confettiColors.length];

    const angle = Math.random() * Math.PI * 2;
    const distance = 120 + Math.random() * 260;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance + 140;

    piece.style.setProperty("--dx", `${dx}px`);
    piece.style.setProperty("--dy", `${dy}px`);
    piece.style.setProperty("--rot", `${Math.random() * 720}deg`);

    container.appendChild(piece);
    setTimeout(() => piece.remove(), 3200);
  }
}

function launchCelebration(dayNumber) {
  const overlay = document.createElement("div");
  overlay.className = "celebration-overlay";

  const headline = document.createElement("h2");
  headline.className = "celebration-headline";
  const words = ["DAY", `${dayNumber}`, "COMPLETE!!!"];
  words.forEach((word, idx) => {
    const span = document.createElement("span");
    span.textContent = word;
    span.style.animationDelay = `${idx * 0.45}s`;
    headline.appendChild(span);
  });

  const doneBtn = document.createElement("button");
  doneBtn.type = "button";
  doneBtn.className = "celebration-close-btn";
  doneBtn.textContent = "Back to Tracker";
  doneBtn.addEventListener("click", () => overlay.remove());

  overlay.append(headline, doneBtn);
  document.body.appendChild(overlay);

  setTimeout(() => {
    spawnConfettiBurst(overlay, 80);
    setTimeout(() => spawnConfettiBurst(overlay, 80), 3500);
    setTimeout(() => spawnConfettiBurst(overlay, 80), 7000);

    // 24 non-overlapping grid slots (3 columns x 8 rows on mobile, 4 x 6 on desktop)
    const isMobile = window.innerWidth < 640;
    const cols = isMobile ? 2 : 4;
    const rows = isMobile ? 6 : 6;
    const totalSlots = cols * rows;

    const slots = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        slots.push({ r, c });
      }
    }

    // Shuffle slots & messages so they pop in randomly across the screen without overlapping
    slots.sort(() => 0.5 - Math.random());
    const shuffledMsgs = [...hypeMessages].sort(() => 0.5 - Math.random()).slice(0, totalSlots);

    shuffledMsgs.forEach((msg, index) => {
      setTimeout(() => {
        const slot = slots[index];
        const badge = document.createElement("div");
        const palette = badgeColors[index % badgeColors.length];

        const cellWidth = 84 / cols;
        const cellHeight = 52 / rows;
        const leftPct = 8 + slot.c * cellWidth + cellWidth / 2 + (Math.random() - 0.5) * 3;
        const topPct = 28 + slot.r * cellHeight + cellHeight / 2 + (Math.random() - 0.5) * 2;

        badge.className = "hype-pop";
        badge.textContent = msg;
        badge.style.backgroundColor = palette.bg;
        badge.style.color = palette.text;
        badge.style.borderColor = palette.text;
        badge.style.left = `${leftPct}%`;
        badge.style.top = `${topPct}%`;
        badge.style.transform = `translate(-50%, -50%) rotate(${(Math.random() - 0.5) * 8}deg)`;

        overlay.appendChild(badge);
      }, index * 380);
    });
  }, 1500);

  setTimeout(() => {
    if (document.body.contains(overlay)) {
      overlay.remove();
    }
  }, 15500);
}


const todayObj = new Date();
const todayStr = `${todayObj.getFullYear()}-${String(todayObj.getMonth() + 1).padStart(2, "0")}-${String(todayObj.getDate()).padStart(2, "0")}`;

checkboxes.forEach((box, index) => {
  const dayId = box.id;
  const targetDate = box.dataset.date;
  const timeLabel = document.getElementById(`${dayId}-time`);

  if (savedProgress[dayId]) {
    box.checked = true;
    box.disabled = true;
    timeLabel.textContent = savedProgress[dayId];
  } else if (targetDate > todayStr) {
    box.disabled = true;
    timeLabel.textContent = "Locked until day arrives";
  }

  box.addEventListener("change", () => {
    if (box.checked) {
      const now = new Date();
      const formattedTime = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      const stamp = `Done at ${formattedTime}`;

      box.disabled = true;
      timeLabel.textContent = stamp;

      savedProgress[dayId] = stamp;
      localStorage.setItem("irrefutableCheckins", JSON.stringify(savedProgress));

      const dayNumber = box.id === "fri-start" ? 0 : index;
      launchCelebration(dayNumber);
    }
  });
});

const resetTestBtn = document.getElementById("reset-test-btn");
if (resetTestBtn) {
  resetTestBtn.addEventListener("click", () => {
    localStorage.removeItem("irrefutableCheckins");
    location.reload();
  });
}


// 5. Custom Baby-Blue Cursor Dot & Glow (Laptop / Mouse Devices Only)
if (window.matchMedia("(pointer: fine)").matches) {
  document.body.classList.add("custom-cursor-active");

  const dot = document.createElement("div");
  dot.className = "cursor-dot";

  const ring = document.createElement("div");
  ring.className = "cursor-ring";

  document.body.append(dot, ring);

  document.addEventListener("mousemove", (e) => {
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
    ring.style.left = `${e.clientX}px`;
    ring.style.top = `${e.clientY}px`;
  });
}
