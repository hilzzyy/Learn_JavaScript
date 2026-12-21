(() => {
  const STORAGE_DONE = "js_interaktif_v2_done";
  const STORAGE_CODE = "js_interaktif_v2_code";
  const LEVELS = ["Dasar", "Menengah", "Mahir"];

  const modules = window.JS_MODULES || [];
  let activeIndex = 0;
  let doneSet = readJson(STORAGE_DONE, []);
  doneSet = new Set(Array.isArray(doneSet) ? doneSet : []);
  let savedCodes = readJson(STORAGE_CODE, {});

  const els = {
    brandBtn: document.getElementById("brandBtn"),
    navHomeBtn: document.getElementById("navHomeBtn"),
    moduleDropdownBtn: document.getElementById("moduleDropdownBtn"),
    dropdownLabel: document.getElementById("dropdownLabel"),
    moduleDropdownMenu: document.getElementById("moduleDropdownMenu"),
    dropdownSearch: document.getElementById("dropdownSearch"),
    dropdownList: document.getElementById("dropdownList"),
    progressFill: document.getElementById("progressFill"),
    progressText: document.getElementById("progressText"),

    viewHome: document.getElementById("viewHome"),
    viewMateri: document.getElementById("viewMateri"),
    viewLatihan: document.getElementById("viewLatihan"),

    startBtn: document.getElementById("startBtn"),
    resetAllBtn: document.getElementById("resetAllBtn"),
    statDone: document.getElementById("statDone"),
    statPercent: document.getElementById("statPercent"),
    statLevel: document.getElementById("statLevel"),
    roadmapGrid: document.getElementById("roadmapGrid"),

    materiLevelBadge: document.getElementById("materiLevelBadge"),
    materiNumber: document.getElementById("materiNumber"),
    materiDoneTag: document.getElementById("materiDoneTag"),
    materiTitle: document.getElementById("materiTitle"),
    materiBody: document.getElementById("materiBody"),
    materiExamples: document.getElementById("materiExamples"),
    goToLatihanBtn: document.getElementById("goToLatihanBtn"),
    prevMateriBtn: document.getElementById("prevMateriBtn"),
    nextMateriBtn: document.getElementById("nextMateriBtn"),
    markDoneMateriBtn: document.getElementById("markDoneMateriBtn"),

    backToMateriBtn: document.getElementById("backToMateriBtn"),
    latihanTitleBadge: document.getElementById("latihanTitleBadge"),
    latihanLevel: document.getElementById("latihanLevel"),
    latihanPromptTitle: document.getElementById("latihanPromptTitle"),
    latihanPromptBody: document.getElementById("latihanPromptBody"),
    toggleHintBtn: document.getElementById("toggleHintBtn"),
    hintText: document.getElementById("hintText"),
    testResults: document.getElementById("testResults"),
    latihanNextModuleBtn: document.getElementById("latihanNextModuleBtn"),

    codeEditor: document.getElementById("codeEditor"),
    lineNumbers: document.getElementById("lineNumbers"),
    resetCodeBtn: document.getElementById("resetCodeBtn"),
    runCodeBtn: document.getElementById("runCodeBtn"),
    checkTestsBtn: document.getElementById("checkTestsBtn"),
    clearConsoleBtn: document.getElementById("clearConsoleBtn"),
    consoleOutput: document.getElementById("consoleOutput")
  };

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  }

  function setView(name) {
    els.viewHome.classList.toggle("active", name === "home");
    els.viewMateri.classList.toggle("active", name === "materi");
    els.viewLatihan.classList.toggle("active", name === "latihan");
    els.navHomeBtn.classList.toggle("active", name === "home");
    els.dropdownLabel.textContent =
      name === "home" ? "Pilih Modul" : modules[activeIndex].title;
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function toggleDropdown(force) {
    const open = force !== undefined ? force : els.moduleDropdownMenu.hidden;
    els.moduleDropdownMenu.hidden = !open;
    els.moduleDropdownBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      renderDropdown(els.dropdownSearch.value);
      els.dropdownSearch.focus();
    }
  }

  function renderDropdown(filter = "") {
    const q = filter.trim().toLowerCase();
    els.dropdownList.innerHTML = "";

    LEVELS.forEach((level) => {
      const group = modules
        .map((m, i) => ({ m, i }))
        .filter(({ m }) => m.level === level && (!q || m.title.toLowerCase().includes(q)));

      if (!group.length) return;

      const label = document.createElement("div");
      label.className = "dropdown-group-label";
      label.textContent = level;
      els.dropdownList.appendChild(label);

      group.forEach(({ m, i }) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dropdown-item";
        if (i === activeIndex) btn.classList.add("active");

        const text = document.createElement("span");
        text.textContent = m.title;

        const dot = document.createElement("span");
        dot.className = doneSet.has(m.id) ? "status-dot done" : "status-dot";

        btn.append(text, dot);
        btn.addEventListener("click", () => {
          openMateri(i);
          toggleDropdown(false);
        });
        els.dropdownList.appendChild(btn);
      });
    });
  }

  function updateProgress() {
    const total = modules.length;
    const done = doneSet.size;
    const pct = total ? Math.round((done / total) * 100) : 0;

    els.progressFill.style.width = `${pct}%`;
    els.progressText.textContent = `${done}/${total}`;
    els.statDone.textContent = `${done} / ${total}`;
    els.statPercent.textContent = `${pct}%`;

    let levelAktif = "Dasar";
    if (done >= 12) levelAktif = "Mahir";
    else if (done >= 6) levelAktif = "Menengah";
    els.statLevel.textContent = levelAktif;

    const firstUndone = modules.findIndex((m) => !doneSet.has(m.id));
    els.startBtn.textContent = done === 0 ? "Mulai Belajar" : firstUndone === -1 ? "Ulangi dari Awal" : "Lanjutkan Belajar";
  }

  function renderHome() {
    els.roadmapGrid.innerHTML = "";
    const descs = {
      Dasar: "Sintaks inti, variabel, logika, percabangan, loop, dan fungsi.",
      Menengah: "Array modern, objek, DOM, error handling, JSON, dan storage.",
      Mahir: "Closure, async/await, OOP privat, functional, debounce, dan algoritma."
    };

    LEVELS.forEach((level) => {
      const card = document.createElement("div");
      card.className = "level-card";

      const title = document.createElement("h2");
      title.textContent = level;

      const desc = document.createElement("p");
      desc.textContent = descs[level];

      const ul = document.createElement("ul");
      ul.className = "level-list";

      modules.forEach((m, idx) => {
        if (m.level !== level) return;
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        const span = document.createElement("span");
        span.textContent = m.title;
        const dot = document.createElement("span");
        dot.className = doneSet.has(m.id) ? "status-dot done" : "status-dot";
        btn.append(span, dot);
        btn.addEventListener("click", () => openMateri(idx));
        li.appendChild(btn);
        ul.appendChild(li);
      });

      card.append(title, desc, ul);
      els.roadmapGrid.appendChild(card);
    });

    updateProgress();
  }

  function openMateri(index) {
    activeIndex = Math.max(0, Math.min(modules.length - 1, index));
    const mod = modules[activeIndex];
    const isDone = doneSet.has(mod.id);

    els.materiLevelBadge.textContent = mod.level;
    els.materiNumber.textContent = `Modul ${activeIndex + 1} dari ${modules.length}`;
    els.materiDoneTag.hidden = !isDone;
    els.materiTitle.textContent = mod.title;
    els.materiBody.innerHTML = mod.theory;

    els.materiExamples.innerHTML = "";
    if (mod.examples && mod.examples.length) {
      const heading = document.createElement("h2");
      heading.textContent = "Contoh Kode";
      heading.style.fontSize = "21px";
      heading.style.marginBottom = "14px";
      els.materiExamples.appendChild(heading);

      mod.examples.forEach((ex) => {
        const card = document.createElement("div");
        card.className = "code-card";
        card.innerHTML = `
          <div class="code-card-head">
            <span>${escapeHtml(ex.label)}</span>
            <button class="btn btn-ghost btn-xs try-example-btn" type="button">Coba di Editor</button>
          </div>
          <pre><code>${escapeHtml(ex.code)}</code></pre>
        `;
        card.querySelector(".try-example-btn").addEventListener("click", () => {
          openLatihan(activeIndex, ex.code);
        });
        els.materiExamples.appendChild(card);
      });
    }

    els.prevMateriBtn.disabled = activeIndex === 0;
    els.nextMateriBtn.disabled = activeIndex === modules.length - 1;
    els.markDoneMateriBtn.textContent = isDone ? "Batal Selesai" : "Tandai Selesai";

    setView("materi");
    updateProgress();
  }

  function openLatihan(index, overrideCode = null) {
    activeIndex = Math.max(0, Math.min(modules.length - 1, index));
    const mod = modules[activeIndex];
    const ex = mod.exercise;

    els.latihanTitleBadge.textContent = mod.title;
    els.latihanLevel.textContent = mod.level;
    els.latihanPromptTitle.textContent = ex.title;
    els.latihanPromptBody.innerHTML = `<p>${ex.prompt}</p>`;

    els.hintText.hidden = true;
    els.hintText.textContent = ex.hint || "Baca kembali contoh kode pada materi.";
    els.toggleHintBtn.textContent = "Tampilkan Petunjuk";

    els.testResults.hidden = true;
    els.testResults.innerHTML = "";
    els.latihanNextModuleBtn.hidden = !doneSet.has(mod.id) || activeIndex === modules.length - 1;

    els.codeEditor.value = overrideCode !== null ? overrideCode : (savedCodes[mod.id] ?? ex.starter);
    updateLineNumbers();
    clearConsole();
    appendLog("system", "Tekan Jalankan (Ctrl+Enter) untuk melihat output, atau Cek Jawaban untuk menguji latihan.");

    setView("latihan");
  }

  function updateLineNumbers() {
    const count = els.codeEditor.value.split("\n").length;
    let out = "";
    for (let i = 1; i <= count; i++) out += i + "\n";
    els.lineNumbers.textContent = out.trimEnd();
  }

  function formatVal(val) {
    if (typeof val === "string") return val;
    if (val instanceof Error) return `${val.name}: ${val.message}`;
    if (val && typeof val === "object") {
      try { return JSON.stringify(val); } catch { return String(val); }
    }
    return String(val);
  }

  function appendLog(type, args) {
    const div = document.createElement("div");
    div.className = `log-line log-${type}`;
    div.textContent = Array.isArray(args) ? args.map(formatVal).join(" ") : String(args);
    els.consoleOutput.appendChild(div);
    els.consoleOutput.scrollTop = els.consoleOutput.scrollHeight;
  }

  function clearConsole() {
    els.consoleOutput.innerHTML = "";
  }

  function runCode() {
    clearConsole();
    const mod = modules[activeIndex];
    const code = els.codeEditor.value;
    savedCodes[mod.id] = code;
    writeJson(STORAGE_CODE, savedCodes);

    const sandboxConsole = {
      log: (...a) => appendLog("info", a),
      info: (...a) => appendLog("info", a),
      warn: (...a) => appendLog("warn", a),
      error: (...a) => appendLog("error", a),
      clear: clearConsole
    };

    try {
      const fn = new Function("console", `"use strict";\n${code}`);
      const res = fn(sandboxConsole);
      if (res !== undefined) appendLog("return", ["=>", res]);
      if (!els.consoleOutput.children.length) {
        appendLog("system", "Kode selesai dieksekusi tanpa output console.");
      }
    } catch (err) {
      appendLog("error", [err]);
    }
  }

  async function checkTests() {
    const mod = modules[activeIndex];
    const ex = mod.exercise;
    const code = els.codeEditor.value;
    savedCodes[mod.id] = code;
    writeJson(STORAGE_CODE, savedCodes);

    els.testResults.hidden = false;
    els.testResults.innerHTML = "";

    const exportLines = (ex.exportNames || [])
      .map((n) => `${n}: typeof ${n} !== "undefined" ? ${n} : undefined`)
      .join(", ");

    const silentConsole = { log: () => {}, info: () => {}, warn: () => {}, error: () => {} };

    let ctx;
    try {
      const fn = new Function("console", `"use strict";\n${code}\nreturn { ${exportLines} };`);
      ctx = fn(silentConsole);
    } catch (err) {
      els.testResults.innerHTML = `<div class="test-fail">Error sintaks/runtime: ${escapeHtml(err.message)}</div>`;
      appendLog("error", [err]);
      return;
    }

    let passed = 0;
    for (const t of ex.tests) {
      const row = document.createElement("div");
      try {
        const ok = await t.fn(ctx);
        if (ok) {
          passed++;
          row.className = "test-pass";
          row.textContent = `✓ PASS: ${t.desc}`;
        } else {
          row.className = "test-fail";
          row.textContent = `✗ FAIL: ${t.desc}`;
        }
      } catch (err) {
        row.className = "test-fail";
        row.textContent = `✗ ERROR: ${t.desc} (${err.message})`;
      }
      els.testResults.appendChild(row);
    }

    if (passed === ex.tests.length) {
      doneSet.add(mod.id);
      writeJson(STORAGE_DONE, [...doneSet]);
      updateProgress();
      appendLog("info", [`Semua test lulus (${passed}/${ex.tests.length}). Modul ditandai selesai.`]);
      if (activeIndex < modules.length - 1) {
        els.latihanNextModuleBtn.hidden = false;
      }
    } else {
      appendLog("warn", [`${passed}/${ex.tests.length} test lulus. Periksa kembali kodemu.`]);
    }
  }

  // Events
  els.brandBtn.addEventListener("click", () => {
    toggleDropdown(false);
    renderHome();
    setView("home");
  });
  els.navHomeBtn.addEventListener("click", () => {
    toggleDropdown(false);
    renderHome();
    setView("home");
  });
  els.moduleDropdownBtn.addEventListener("click", () => toggleDropdown());
  els.dropdownSearch.addEventListener("input", () => renderDropdown(els.dropdownSearch.value));

  document.addEventListener("click", (e) => {
    if (!els.moduleDropdownMenu.hidden && !e.target.closest(".dropdown")) {
      toggleDropdown(false);
    }
  });

  els.startBtn.addEventListener("click", () => {
    const firstUndone = modules.findIndex((m) => !doneSet.has(m.id));
    openMateri(firstUndone === -1 ? 0 : firstUndone);
  });

  els.resetAllBtn.addEventListener("click", () => {
    doneSet.clear();
    savedCodes = {};
    writeJson(STORAGE_DONE, []);
    writeJson(STORAGE_CODE, {});
    renderHome();
  });

  els.goToLatihanBtn.addEventListener("click", () => openLatihan(activeIndex));
  els.prevMateriBtn.addEventListener("click", () => openMateri(activeIndex - 1));
  els.nextMateriBtn.addEventListener("click", () => openMateri(activeIndex + 1));
  els.markDoneMateriBtn.addEventListener("click", () => {
    const id = modules[activeIndex].id;
    if (doneSet.has(id)) doneSet.delete(id);
    else doneSet.add(id);
    writeJson(STORAGE_DONE, [...doneSet]);
    openMateri(activeIndex);
  });

  els.backToMateriBtn.addEventListener("click", () => openMateri(activeIndex));
  els.latihanNextModuleBtn.addEventListener("click", () => openMateri(activeIndex + 1));
  els.toggleHintBtn.addEventListener("click", () => {
    const hidden = els.hintText.hidden;
    els.hintText.hidden = !hidden;
    els.toggleHintBtn.textContent = hidden ? "Sembunyikan Petunjuk" : "Tampilkan Petunjuk";
  });

  els.codeEditor.addEventListener("input", () => {
    updateLineNumbers();
    savedCodes[modules[activeIndex].id] = els.codeEditor.value;
    writeJson(STORAGE_CODE, savedCodes);
  });
  els.codeEditor.addEventListener("scroll", () => {
    els.lineNumbers.scrollTop = els.codeEditor.scrollTop;
  });
  els.codeEditor.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const s = els.codeEditor.selectionStart;
      const end = els.codeEditor.selectionEnd;
      els.codeEditor.value = els.codeEditor.value.slice(0, s) + "  " + els.codeEditor.value.slice(end);
      els.codeEditor.selectionStart = els.codeEditor.selectionEnd = s + 2;
      updateLineNumbers();
    } else if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      runCode();
    }
  });

  els.resetCodeBtn.addEventListener("click", () => {
    const starter = modules[activeIndex].exercise.starter;
    els.codeEditor.value = starter;
    updateLineNumbers();
    savedCodes[modules[activeIndex].id] = starter;
    writeJson(STORAGE_CODE, savedCodes);
  });
  els.runCodeBtn.addEventListener("click", runCode);
  els.checkTestsBtn.addEventListener("click", checkTests);
  els.clearConsoleBtn.addEventListener("click", clearConsole);

  renderHome();
  setView("home");
})();
