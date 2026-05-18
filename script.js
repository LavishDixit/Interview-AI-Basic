// ─── InterviewAI · script.js ──────────────────────────────────
// Powered by Claude API — generates real interview Q&A on demand

async function generateQuestions() {
  const role    = document.getElementById("role").value;
  const level   = document.getElementById("level").value;
  const count   = document.getElementById("count").value;
  const output  = document.getElementById("output");
  const status  = document.getElementById("status");
  const btn     = document.getElementById("generateBtn");

  // ── Validation ────────────────────────────────────────────────
  if (!role || !level) {
    showStatus("Please select both a Role and an Experience Level.", "error");
    return;
  }

  // ── UI: Loading state ─────────────────────────────────────────
  output.innerHTML = "";
  btn.disabled = true;
  btn.querySelector(".btn-text").textContent = "Generating…";
  showStatus(`Asking AI to craft ${count} ${label(level)} questions for ${label(role)}…`, "loading");

  try {
    // Calls our local Express server — API key stays safe on the backend
    const response = await fetch("http://localhost:3000/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role, level, count })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error || `Server error ${response.status}`);
    }

    const data = await response.json();
    const questions = data.questions;

    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error("Unexpected response format from AI.");
    }

    hideStatus();
    renderCards(questions, role, level);

  } catch (err) {
    console.error(err);
    showStatus("⚠️ " + (err.message || "Something went wrong. Please try again."), "error");
  } finally {
    btn.disabled = false;
    btn.querySelector(".btn-text").textContent = "Generate with AI";
  }
}

// ─── Render Q&A Cards ──────────────────────────────────────────
function renderCards(questions, role, level) {
  const output = document.getElementById("output");
  output.innerHTML = "";

  questions.forEach((item, i) => {
    // Format answer: wrap `backtick` spans into <code>
    const formattedAnswer = (item.answer || "")
      .replace(/`([^`]+)`/g, "<code>$1</code>");

    const card = document.createElement("div");
    card.className = "question-card";
    card.innerHTML = `
      <div class="q-header" onclick="toggleCard(this)">
        <div style="display:flex;flex-direction:column;gap:4px;flex:1">
          <span class="q-number">Q${i + 1} · ${label(role)}</span>
          <span class="q-text">${escapeHtml(item.question)}</span>
          <span class="q-tag">${label(level)}</span>
        </div>
        <div class="q-toggle">▾</div>
      </div>
      <div class="q-answer">
        <div class="answer-inner">
          <div class="answer-label">✦ Answer</div>
          <div class="answer-text">${formattedAnswer}</div>
          ${item.tip ? `
          <div style="margin-top:14px;padding:10px 14px;
            background:rgba(129,140,248,0.06);
            border-left:3px solid rgba(129,140,248,0.5);
            border-radius:0 8px 8px 0;
            font-size:13px;color:#94a3b8;">
            <span style="color:#818cf8;font-weight:500">💡 Tip: </span>${escapeHtml(item.tip)}
          </div>` : ""}
        </div>
      </div>
    `;
    output.appendChild(card);
  });
}

// ─── Toggle Answer ─────────────────────────────────────────────
function toggleCard(header) {
  const card = header.closest(".question-card");
  card.classList.toggle("open");
}

// ─── Status helpers ────────────────────────────────────────────
function showStatus(msg, type) {
  const el = document.getElementById("status");
  el.className = `status ${type}`;
  el.innerHTML = type === "loading"
    ? `<div class="spinner"></div><span>${msg}</span>`
    : `<span>${msg}</span>`;
}
function hideStatus() {
  document.getElementById("status").className = "status hidden";
}

// ─── Utility: human-readable labels ───────────────────────────
function label(val) {
  const map = {
    java_core:     "Java Core",
    spring_boot:   "Spring Boot",
    frontend:      "Frontend (HTML/CSS/JS)",
    react:         "React",
    sql:           "SQL & Databases",
    dsa:           "Data Structures & Algorithms",
    system_design: "System Design",
    devops:        "DevOps & Git",
    beginner:      "Beginner",
    intermediate:  "Intermediate",
    advanced:      "Advanced"
  };
  return map[val] || val;
}

// ─── Security: escape HTML in user-facing text ─────────────────
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}