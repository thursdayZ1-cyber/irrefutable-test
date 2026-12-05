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

const urgeCountdownEl = document.getElementById("urge-countdown");
const startUrgeTimerBtn = document.getElementById("start-urge-timer-btn");
let urgeTimerInterval = null;

function resetUrgeTimer() {
  clearInterval(urgeTimerInterval);
  urgeTimerInterval = null;
  urgeCountdownEl.textContent = "01:30";
  startUrgeTimerBtn.disabled = false;
  startUrgeTimerBtn.textContent = "Start 90s Cool-Down";
}

startUrgeTimerBtn.addEventListener("click", () => {
  if (urgeTimerInterval) return;
  let secondsLeft = 90;
  startUrgeTimerBtn.disabled = true;
  startUrgeTimerBtn.textContent = "Stay here & breathe...";

  urgeTimerInterval = setInterval(() => {
    secondsLeft--;
    const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
    const secs = String(secondsLeft % 60).padStart(2, "0");
    urgeCountdownEl.textContent = `${mins}:${secs}`;

    if (secondsLeft <= 0) {
      clearInterval(urgeTimerInterval);
      urgeTimerInterval = null;
      urgeCountdownEl.textContent = "00:00";
      startUrgeTimerBtn.textContent = "Urge Survived!";
    }
  }, 1000);
});

urgeBtn.addEventListener("click", () => {
  closeModalBtn.textContent = "Got It";
  resetUrgeTimer();

  urgeModal.showModal();
  triggerDontDrop();
});

closeModalBtn.addEventListener("click", () => {
  resetUrgeTimer();
  urgeModal.close();
});

// 4. Date-Locked, Permanent Timestamped Check-In Tracker + Full-Screen Takeover
const checkboxes = document.querySelectorAll('#nightly-check-in-tracker input[type="checkbox"]');
const savedProgress = JSON.parse(localStorage.getItem("irrefutableCheckins")) || {};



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
  const words = ["Day", `${dayNumber}`, "Logged"];
  words.forEach((word, idx) => {
    const span = document.createElement("span");
    span.textContent = word;
    span.style.animationDelay = `${idx * 0.25}s`;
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
    spawnConfettiBurst(overlay, 50);
  }, 600);

  setTimeout(() => {
    if (document.body.contains(overlay)) {
      overlay.remove();
    }
  }, 4500);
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

// 6. Private Saved Notes & Saved Drawings (Hidden Drawers + Edit/Delete)
const NOTES_STORAGE_KEY = "irrefutableSavedNotes";
const DOODLES_STORAGE_KEY = "irrefutableSavedDoodles";

let savedNotes = JSON.parse(localStorage.getItem(NOTES_STORAGE_KEY)) || [];
let savedDoodles = JSON.parse(localStorage.getItem(DOODLES_STORAGE_KEY)) || [];
let editingNoteId = null;
let editingDoodleId = null;

// --- NOTES LOGIC ---
const noteTitleInput = document.getElementById("note-title");
const autoNoteTitleBtn = document.getElementById("auto-note-title-btn");
const ventNotes = document.getElementById("vent-notes");
const saveNoteBtn = document.getElementById("save-note-btn");
const viewNotesBtn = document.getElementById("view-notes-btn");
const notesStatus = document.getElementById("notes-status");
const savedNotesDrawer = document.getElementById("saved-notes-drawer");

function nextTitle(items, prefix) {
  const maxNum = items.reduce((max, item) => {
    const match = new RegExp(`^${prefix} (\\d+)$`, "i").exec(item.title);
    return match ? Math.max(max, Number(match[1])) : max;
  }, 0);
  return `${prefix} ${maxNum + 1}`;
}

function renderSavedNotes() {
  viewNotesBtn.textContent = `View Saved Notes (${savedNotes.length})`;
  viewNotesBtn.setAttribute("aria-expanded", String(!savedNotesDrawer.hidden));

  if (!savedNotes.length) {
    savedNotesDrawer.innerHTML = `<p class="empty-drawer-msg">No saved notes yet.</p>`;
    return;
  }

  savedNotesDrawer.replaceChildren(...savedNotes.map((note) => {
    const card = document.createElement("article");
    card.className = "saved-item-card";

    const title = document.createElement("h4");
    title.textContent = note.title;

    const meta = document.createElement("small");
    meta.className = "saved-item-meta";
    meta.textContent = note.editedAt ? `Saved: ${note.timestamp} • Edited: ${note.editedAt}` : `Saved: ${note.timestamp}`;

    const body = document.createElement("p");
    body.className = "saved-note-text";
    body.textContent = note.body;

    const actions = document.createElement("div");
    actions.className = "saved-item-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "outlet-secondary-btn";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => {
      editingNoteId = editingNoteId === note.id ? null : note.id;
      renderSavedNotes();
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "outlet-danger-btn";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      savedNotes = savedNotes.filter((n) => n.id !== note.id);
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(savedNotes));
      if (editingNoteId === note.id) editingNoteId = null;
      renderSavedNotes();
    });

    actions.append(editBtn, delBtn);
    card.append(title, meta, body, actions);

    if (editingNoteId === note.id) {
      const editor = document.createElement("div");
      editor.className = "inline-edit-box";

      const editTitle = document.createElement("input");
      editTitle.type = "text";
      editTitle.value = note.title;

      const editBody = document.createElement("textarea");
      editBody.rows = 3;
      editBody.value = note.body;

      const editRow = document.createElement("div");
      editRow.className = "saved-item-actions";

      const updateBtn = document.createElement("button");
      updateBtn.type = "button";
      updateBtn.className = "outlet-primary-btn";
      updateBtn.textContent = "Save Changes";
      updateBtn.addEventListener("click", () => {
        note.title = editTitle.value.trim() || note.title;
        note.body = editBody.value;
        note.editedAt = new Date().toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
        localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(savedNotes));
        editingNoteId = null;
        renderSavedNotes();
      });

      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "outlet-secondary-btn";
      cancelBtn.textContent = "Cancel";
      cancelBtn.addEventListener("click", () => {
        editingNoteId = null;
        renderSavedNotes();
      });

      editRow.append(updateBtn, cancelBtn);
      editor.append(editTitle, editBody, editRow);
      card.append(editor);
    }

    return card;
  }));
}

if (ventNotes) {
  renderSavedNotes();

  autoNoteTitleBtn.addEventListener("click", () => {
    noteTitleInput.value = nextTitle(savedNotes, "Note");
  });

  saveNoteBtn.addEventListener("click", () => {
    if (!ventNotes.value.trim()) {
      notesStatus.textContent = "Type something first before saving.";
      ventNotes.focus();
      return;
    }

    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: noteTitleInput.value.trim() || nextTitle(savedNotes, "Note"),
      body: ventNotes.value.trim(),
      timestamp: new Date().toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })
    };

    savedNotes.unshift(entry);
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(savedNotes));
    noteTitleInput.value = "";
    ventNotes.value = "";
    notesStatus.textContent = "Note saved privately in your browser.";
    renderSavedNotes();
  });

  viewNotesBtn.addEventListener("click", () => {
    savedNotesDrawer.hidden = !savedNotesDrawer.hidden;
    viewNotesBtn.setAttribute("aria-expanded", String(!savedNotesDrawer.hidden));
  });
}

// --- DOODLE CANVAS LOGIC ---
const doodleTitleInput = document.getElementById("doodle-title");
const autoDoodleTitleBtn = document.getElementById("auto-doodle-title-btn");
const canvas = document.getElementById("doodle-canvas");
const saveDoodleBtn = document.getElementById("save-doodle-btn");
const viewDoodlesBtn = document.getElementById("view-doodles-btn");
const clearCanvasBtn = document.getElementById("clear-canvas-btn");
const doodlesStatus = document.getElementById("doodles-status");
const savedDoodlesDrawer = document.getElementById("saved-doodles-drawer");
const swatches = document.querySelectorAll(".swatch");

if (canvas) {
  const ctx = canvas.getContext("2d");
  let isDrawing = false;
  let brushColor = "#1e293b";

  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  swatches.forEach((btn) => {
    btn.addEventListener("click", () => {
      swatches.forEach((s) => s.classList.remove("active"));
      btn.classList.add("active");
      brushColor = btn.dataset.color;
    });
  });

  function getCoords(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  }

  function startDraw(e) {
    isDrawing = true;
    const { x, y } = getCoords(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  }

  function draw(e) {
    if (!isDrawing) return;
    if (e.cancelable) e.preventDefault();
    const { x, y } = getCoords(e);
    ctx.strokeStyle = brushColor;
    ctx.lineTo(x, y);
    ctx.stroke();
  }

  function stopDraw() {
    isDrawing = false;
  }

  canvas.addEventListener("mousedown", startDraw);
  canvas.addEventListener("mousemove", draw);
  canvas.addEventListener("mouseup", stopDraw);
  canvas.addEventListener("mouseleave", stopDraw);

  canvas.addEventListener("touchstart", startDraw, { passive: false });
  canvas.addEventListener("touchmove", draw, { passive: false });
  canvas.addEventListener("touchend", stopDraw);

  function renderSavedDoodles() {
    viewDoodlesBtn.textContent = `View Saved Drawings (${savedDoodles.length})`;
    viewDoodlesBtn.setAttribute("aria-expanded", String(!savedDoodlesDrawer.hidden));

    if (!savedDoodles.length) {
      savedDoodlesDrawer.innerHTML = `<p class="empty-drawer-msg">No saved drawings yet.</p>`;
      return;
    }

    savedDoodlesDrawer.replaceChildren(...savedDoodles.map((item) => {
      const card = document.createElement("article");
      card.className = "saved-item-card";

      const title = document.createElement("h4");
      title.textContent = item.title;

      const meta = document.createElement("small");
      meta.className = "saved-item-meta";
      meta.textContent = item.editedAt ? `Saved: ${item.timestamp} • Edited: ${item.editedAt}` : `Saved: ${item.timestamp}`;

      const preview = document.createElement("img");
      preview.src = item.dataUrl;
      preview.alt = item.title;
      preview.className = "saved-doodle-preview";

      const actions = document.createElement("div");
      actions.className = "saved-item-actions";

      const loadEditBtn = document.createElement("button");
      loadEditBtn.type = "button";
      loadEditBtn.className = "outlet-secondary-btn";
      loadEditBtn.textContent = "Edit on Pad";
      loadEditBtn.addEventListener("click", () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const img = new Image();
        img.onload = () => ctx.drawImage(img, 0, 0);
        img.src = item.dataUrl;

        doodleTitleInput.value = item.title;
        editingDoodleId = item.id;
        saveDoodleBtn.textContent = "Update Drawing";
        doodlesStatus.textContent = `Editing "${item.title}" on pad above.`;
        canvas.scrollIntoView({ behavior: "smooth", block: "center" });
      });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "outlet-danger-btn";
        delBtn.textContent = "Delete";
        delBtn.addEventListener("click", () => {
            savedDoodles = savedDoodles.filter((d) => d.id !== item.id);
            localStorage.setItem(DOODLES_STORAGE_KEY, JSON.stringify(savedDoodles));
            if (editingDoodleId === item.id) {
                editingDoodleId = null;
                saveDoodleBtn.textContent = "Save Drawing";
            }
            renderSavedDoodles();
        });
        actions.append(loadEditBtn, delBtn);
        card.append(title, meta, preview, actions);
        return card;
    }));
}

  renderSavedDoodles();

  autoDoodleTitleBtn.addEventListener("click", () => {
    doodleTitleInput.value = nextTitle(savedDoodles, "Doodle");
  });

  saveDoodleBtn.addEventListener("click", () => {
    const dataUrl = canvas.toDataURL();
    const nowFormatted = new Date().toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

    if (editingDoodleId) {
      const target = savedDoodles.find((d) => d.id === editingDoodleId);
      if (target) {
        target.title = doodleTitleInput.value.trim() || target.title;
        target.dataUrl = dataUrl;
        target.editedAt = nowFormatted;
      }
      editingDoodleId = null;
      saveDoodleBtn.textContent = "Save Drawing";
      doodlesStatus.textContent = "Drawing updated.";
    } else {
      savedDoodles.unshift({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: doodleTitleInput.value.trim() || nextTitle(savedDoodles, "Doodle"),
        dataUrl,
        timestamp: nowFormatted
      });
      doodlesStatus.textContent = "Drawing saved privately in your browser.";
    }

    localStorage.setItem(DOODLES_STORAGE_KEY, JSON.stringify(savedDoodles));
    doodleTitleInput.value = "";
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    renderSavedDoodles();
  });

  viewDoodlesBtn.addEventListener("click", () => {
    savedDoodlesDrawer.hidden = !savedDoodlesDrawer.hidden;
    viewDoodlesBtn.setAttribute("aria-expanded", String(!savedDoodlesDrawer.hidden));
  });

  clearCanvasBtn.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    editingDoodleId = null;
    saveDoodleBtn.textContent = "Save Drawing";
    doodlesStatus.textContent = "Pad cleared.";
  });
}

// 7. Interactive 9x9 Sudoku Distraction Game + Saved Score, Timer & Hint
const sudokuGridEl = document.getElementById("sudoku-grid");
const difficultySelect = document.getElementById("sudoku-difficulty");
const newSudokuBtn = document.getElementById("new-sudoku-btn");
const checkSudokuBtn = document.getElementById("check-sudoku-btn");
const hintSudokuBtn = document.getElementById("hint-sudoku-btn");
const resetSudokuBtn = document.getElementById("reset-sudoku-btn");
const sudokuStatusEl = document.getElementById("sudoku-status");
const solvedCountEl = document.getElementById("sudoku-solved-count");
const sudokuTimerEl = document.getElementById("sudoku-timer");
const numpadBtns = document.querySelectorAll(".numpad-btn");

if (sudokuGridEl) {
  const SUDOKU_SCORE_KEY = "irrefutableSudokuSolved";
  let puzzlesSolved = Number(localStorage.getItem(SUDOKU_SCORE_KEY)) || 0;
  solvedCountEl.textContent = String(puzzlesSolved);

  let solutionBoard = [];
  let initialBoard = [];
  let currentBoard = [];
  let selectedCell = null;
  let boardAlreadyCounted = false;
  let elapsedSeconds = 0;
  let sudokuInterval = null;

  function startSudokuTimer() {
    clearInterval(sudokuInterval);
    elapsedSeconds = 0;
    sudokuTimerEl.textContent = "00:00";
    sudokuInterval = setInterval(() => {
      elapsedSeconds++;
      const mins = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
      const secs = String(elapsedSeconds % 60).padStart(2, "0");
      sudokuTimerEl.textContent = `${mins}:${secs}`;
    }, 1000);
  }

  function generateSolvedBoard() {
    const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
    const nums = shuffle(Array.from({ length: 9 }, (_, i) => i + 1));
    const bands = Array.from({ length: 3 }, (_, i) => i);

    const rows = shuffle(bands).flatMap((g) => shuffle(bands).map((r) => g * 3 + r));
    const cols = shuffle(bands).flatMap((g) => shuffle(bands).map((c) => g * 3 + c));

    const pattern = (r, c) => (3 * (r % 3) + Math.floor(r / 3) + c) % 9;
    return rows.map((r) => cols.map((c) => nums[pattern(r, c)]));
  }

  function createPuzzle(difficulty) {
    solutionBoard = generateSolvedBoard();
    initialBoard = solutionBoard.map((row) => [...row]);

    const blanks = difficulty === "hard" ? 50 : difficulty === "medium" ? 40 : 30;
    let removed = 0;

    while (removed < blanks) {
      const r = Math.floor(Math.random() * 9);
      const c = Math.floor(Math.random() * 9);
      if (initialBoard[r][c] !== 0) {
        initialBoard[r][c] = 0;
        removed++;
      }
    }

    currentBoard = initialBoard.map((row) => [...row]);
    selectedCell = null;
    boardAlreadyCounted = false;
    sudokuStatusEl.textContent = "";
    startSudokuTimer();
    renderBoard();
  }

  function renderBoard(showErrors = false) {
    sudokuGridEl.replaceChildren();

    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "sudoku-cell";
        if ((c + 1) % 3 === 0 && c < 8) cell.classList.add("box-right");
        if ((r + 1) % 3 === 0 && r < 8) cell.classList.add("box-bottom");

        const isGiven = initialBoard[r][c] !== 0;
        const val = currentBoard[r][c];

        if (isGiven) {
          cell.classList.add("given");
          cell.textContent = String(val);
        } else {
          cell.classList.add("editable");
          cell.textContent = val === 0 ? "" : String(val);

          if (showErrors && val !== 0) {
            cell.classList.add(val === solutionBoard[r][c] ? "correct" : "wrong");
          }
        }

        if (selectedCell && selectedCell.r === r && selectedCell.c === c) {
          cell.classList.add("selected");
        }

        cell.addEventListener("click", () => {
          selectedCell = { r, c };
          renderBoard(false);
        });

        sudokuGridEl.appendChild(cell);
      }
    }
  }

  function enterNumber(num) {
    if (!selectedCell) {
      sudokuStatusEl.textContent = "Tap an empty square on the board first.";
      return;
    }
    const { r, c } = selectedCell;
    if (initialBoard[r][c] !== 0) {
      sudokuStatusEl.textContent = "That starting number is locked.";
      return;
    }
    currentBoard[r][c] = num;
    sudokuStatusEl.textContent = "";
    renderBoard(false);
  }

  numpadBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      enterNumber(Number(btn.dataset.num));
    });
  });

  document.addEventListener("keydown", (e) => {
    if (!selectedCell || document.activeElement?.matches("input, textarea")) return;
    if (e.key >= "1" && e.key <= "9") {
      enterNumber(Number(e.key));
    } else if (e.key === "Backspace" || e.key === "Delete" || e.key === "0") {
      enterNumber(0);
    }
  });

  newSudokuBtn.addEventListener("click", () => {
    createPuzzle(difficultySelect.value);
  });

  hintSudokuBtn.addEventListener("click", () => {
    if (selectedCell && initialBoard[selectedCell.r][selectedCell.c] === 0 && currentBoard[selectedCell.r][selectedCell.c] !== solutionBoard[selectedCell.r][selectedCell.c]) {
      const { r, c } = selectedCell;
      currentBoard[r][c] = solutionBoard[r][c];
      sudokuStatusEl.textContent = "Hint filled in!";
      renderBoard(false);
      return;
    }

    const emptyCells = [];
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (currentBoard[r][c] !== solutionBoard[r][c]) {
          emptyCells.push({ r, c });
        }
      }
    }

    if (!emptyCells.length) {
      sudokuStatusEl.textContent = "Board is already complete—hit Check Board!";
      return;
    }

    const pick = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    selectedCell = pick;
    currentBoard[pick.r][pick.c] = solutionBoard[pick.r][pick.c];
    sudokuStatusEl.textContent = "Hint filled in!";
    renderBoard(false);
  });

  resetSudokuBtn.addEventListener("click", () => {
    currentBoard = initialBoard.map((row) => [...row]);
    selectedCell = null;
    sudokuStatusEl.textContent = "Board reset to starting numbers.";
    renderBoard(false);
  });

  checkSudokuBtn.addEventListener("click", () => {
    let hasEmpty = false;
    let hasWrong = false;

    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (currentBoard[r][c] === 0) hasEmpty = true;
        else if (currentBoard[r][c] !== solutionBoard[r][c]) hasWrong = true;
      }
    }

    renderBoard(true);

    if (!hasEmpty && !hasWrong) {
      clearInterval(sudokuInterval);
      if (!boardAlreadyCounted) {
        boardAlreadyCounted = true;
        puzzlesSolved++;
        localStorage.setItem(SUDOKU_SCORE_KEY, String(puzzlesSolved));
        solvedCountEl.textContent = String(puzzlesSolved);
      }
      sudokuStatusEl.textContent = `Solved in ${sudokuTimerEl.textContent}! Total solved: ${puzzlesSolved}!`;
    } else if (hasWrong) {
      sudokuStatusEl.textContent = "Red squares have a mistake—keep going!";
    } else {
      sudokuStatusEl.textContent = "Looking good so far! Keep filling in the empty squares.";
    }
  });

  createPuzzle("easy");
}

