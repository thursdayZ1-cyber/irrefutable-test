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

// 4. Date-Locked, Permanent Timestamped Check-In Tracker
const checkboxes = document.querySelectorAll('#nightly-check-in-tracker input[type="checkbox"]');
const savedProgress = JSON.parse(localStorage.getItem("irrefutableCheckins")) || {};

// Get today's local date as YYYY-MM-DD
const todayObj = new Date();
const todayStr = `${todayObj.getFullYear()}-${String(todayObj.getMonth() + 1).padStart(2, "0")}-${String(todayObj.getDate()).padStart(2, "0")}`;

checkboxes.forEach((box) => {
  const dayId = box.id;
  const targetDate = box.dataset.date;
  const timeLabel = document.getElementById(`${dayId}-time`);

  // Restore permanent completed state from localStorage
  if (savedProgress[dayId]) {
    box.checked = true;
    box.disabled = true;
    timeLabel.textContent = savedProgress[dayId];
  } else if (targetDate > todayStr) {
    // Lock future days so she can't tap ahead early
    box.disabled = true;
    timeLabel.textContent = "Locked until day arrives";
  }

  // Permanently lock & record timestamp when checked
  box.addEventListener("change", () => {
    if (box.checked) {
      const now = new Date();
      const formattedTime = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      const stamp = `Done at ${formattedTime}`;

      box.disabled = true;
      timeLabel.textContent = stamp;

      savedProgress[dayId] = stamp;
      localStorage.setItem("irrefutableCheckins", JSON.stringify(savedProgress));
    }
  });
});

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
