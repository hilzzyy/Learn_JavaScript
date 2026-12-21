(() => {
  const STORAGE_DONE = "js_interaktif_v3_done";
  const STORAGE_EXERCISE_CODE = "js_interaktif_v3_exercise";
  const STORAGE_SANDBOX_CODE = "js_interaktif_v3_sandbox";
  const LEVELS = ["Dasar", "Menengah", "Mahir"];

  const modules = window.JS_MODULES || [];
  let activeIndex = 0;
  let editorMode = "exercise"; // "exercise" | "sandbox"
  let doneSet = readJson(STORAGE_DONE, []);
  doneSet = new Set(Array.isArray(doneSet) ? doneSet : []);
  let exerciseCodes = readJson(STORAGE_EXERCISE_CODE, {});
  let sandboxCodes = readJson(STORAGE_SANDBOX_CODE, {});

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
    modePill: document.getElementById("modePill"),
    switchModeBtn: document.getElementById("switchModeBtn"),
    latihanLevel: document.getElementById("latihanLevel"),
    latihanPromptTitle: document.getElementById("latihanPromptTitle"),
    latihanPromptBody: document.getElementById("latihanPromptBody"),
    toggleHintBtn: document.getElementById("toggleHintBtn"),
    hintText: document.getElementById("hintText"),
    testResults: document.getElementById("testResults"),
    latihanNextModuleBtn: document.getElementById("latihanNextModuleBtn"),

    highlightPre: document.getElementById("highlightPre"),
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
      // Abaikan jika storage diblokir
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  }

  function highlightJS(code) {
    const escaped = escapeHtml(code);
    const pattern =
      /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(const|let|var|function|return|if|else|switch|case|break|default|for|of|in|while|do|try|catch|finally|throw|new|class|extends|super|get|set|async|await|yield|true|false|null|undefined|typeof|instanceof)\b|\b(\d+(?:\.\d+)?)\b|\b([a-zA-Z_$][\w$]*)(?=\s*\()/g;

    return (
      escaped.replace(pattern, (m, cmt, str, kw, num, fn) => {
        if (cmt) return `<span class="tok-cmt">${cmt}</span>`;
        if (str) return `<span class="tok-str">${str}</span>`;
        if (kw) return `<span class="tok-kw">${kw}</span>`;
        if (num) return `<span class="tok-num">${num}</span>`;
        if (fn) return `<span class="tok-fn">${fn}</span>`;
        return m;
      }) + "\n"
    );
  }

  function syncEditorVisuals() {
    const code = els.codeEditor.value;
    els.highlightPre.innerHTML = highlightJS(code);
    els.highlightPre.scrollTop = els.codeEditor.scrollTop;
    els.highlightPre.scrollLeft = els.codeEditor.scrollLeft;

    const count = code.split("\n").length;
    let out = "";
    for (let i = 1; i <= count; i++) out += i + "\n";
    els.lineNumbers.textContent = out.trimEnd();
    els.lineNumbers.scrollTop = els.codeEditor.scrollTop;
  }

  function saveCurrentCode() {
    const id = modules[activeIndex].id;
    const code = els.codeEditor.value;
    if (editorMode === "sandbox") {
      sandboxCodes[id] = code;
      writeJson(STORAGE_SANDBOX_CODE, sandboxCodes);
    } else {
      exerciseCodes[id] = code;
      writeJson(STORAGE_EXERCISE_CODE, exerciseCodes);
    }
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
    if (done >= 16) levelAktif = "Mahir";
    else if (done >= 8) levelAktif = "Menengah";
    els.statLevel.textContent = levelAktif;

    const firstUndone = modules.findIndex((m) => !doneSet.has(m.id));
    els.startBtn.textContent =
      done === 0 ? "Mulai Belajar" : firstUndone === -1 ? "Ulangi dari Awal" : "Lanjutkan Belajar";
  }

  function renderHome() {
    els.roadmapGrid.innerHTML = "";
    const descs = {
      Dasar: "Output console, variabel, konversi tipe, logika, percabangan, loop, fungsi, array dasar.",
      Menengah: "Array modern, objek, optional chaining, regex, DOM, error handling, JSON.",
      Mahir: "Closure, async/await, fetch/abort, OOP privat, memoization, generator, debounce, algoritma."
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
            <button class="btn btn-ghost btn-xs try-example-btn" type="button">Coba di Sandbox</button>
          </div>
          <pre><code>${highlightJS(ex.code)}</code></pre>
        `;
        card.querySelector(".try-example-btn").addEventListener("click", () => {
          openWorkspace(activeIndex, "sandbox", ex.code);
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

  function openWorkspace(index, mode = "exercise", sandboxSeed = null) {
    activeIndex = Math.max(0, Math.min(modules.length - 1, index));
    editorMode = mode;
    const mod = modules[activeIndex];
    const ex = mod.exercise;

    els.latihanTitleBadge.textContent = mod.title;
    els.latihanLevel.textContent = mod.level;

    if (mode === "sandbox") {
      els.modePill.textContent = "Mode Sandbox";
      els.modePill.className = "mode-pill sandbox";
      els.switchModeBtn.textContent = "Pindah ke Latihan";
      els.latihanPromptTitle.textContent = "Ruang Eksperimen Bebas";
      els.latihanPromptBody.innerHTML =
        `<p>Kode di sini tersimpan terpisah dari jawaban latihanmu. Silakan ubah dan tekan <strong>Jalankan</strong> (Ctrl+Enter).</p>`;
      els.toggleHintBtn.hidden = true;
      els.hintText.hidden = true;
      els.checkTestsBtn.hidden = true;
      els.testResults.hidden = true;
      els.latihanNextModuleBtn.hidden = true;

      els.codeEditor.value =
        sandboxSeed !== null ? sandboxSeed : (sandboxCodes[mod.id] ?? mod.examples?.[0]?.code ?? "");
      saveCurrentCode();
    } else {
      els.modePill.textContent = "Mode Latihan";
      els.modePill.className = "mode-pill";
      els.switchModeBtn.textContent = "Pindah ke Sandbox";
      els.latihanPromptTitle.textContent = ex.title;
      els.latihanPromptBody.innerHTML = `<p>${ex.prompt}</p>`;
      els.toggleHintBtn.hidden = false;
      els.hintText.hidden = true;
      els.hintText.textContent = ex.hint || "Baca kembali contoh kode pada materi.";
      els.toggleHintBtn.textContent = "Tampilkan Petunjuk";
      els.checkTestsBtn.hidden = false;
      els.testResults.hidden = true;
      els.testResults.innerHTML = "";
      els.latihanNextModuleBtn.hidden = !doneSet.has(mod.id) || activeIndex === modules.length - 1;

      els.codeEditor.value = exerciseCodes[mod.id] ?? ex.starter;
    }

    syncEditorVisuals();
    clearConsole();
    appendLog(
      "system",
      mode === "sandbox"
        ? "Mode Sandbox aktif: eksperimen di sini tidak menimpa kode latihan."
        : "Tekan Jalankan (Ctrl+Enter) untuk melihat output, atau Cek Jawaban untuk menguji latihan."
    );

    setView("latihan");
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
    saveCurrentCode();
    const code = els.codeEditor.value;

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
    saveCurrentCode();
    const code = els.codeEditor.value;

    els.testResults.hidden = false;
    els.testResults.innerHTML = "";

    const exportLines = (ex.exportNames || [])
      .map((n) => `${n}: typeof ${n} !== "undefined" ? ${n} : undefined`)
      .join(", ");

    const capturedLogs = [];
    const captureConsole = {
      log: (...a) => capturedLogs.push(a.map(formatVal).join(" ")),
      info: (...a) => capturedLogs.push(a.map(formatVal).join(" ")),
      warn: () => {},
      error: () => {},
      clear: () => {}
    };

    let ctx;
    try {
      const fn = new Function("console", `"use strict";\n${code}\nreturn { ${exportLines} };`);
      ctx = fn(captureConsole);
    } catch (err) {
      els.testResults.innerHTML = `<div class="test-fail">Error sintaks/runtime: ${escapeHtml(err.message)}</div>`;
      appendLog("error", [err]);
      return;
    }

    let passed = 0;
    for (const t of ex.tests) {
      const row = document.createElement("div");
      try {
        const ok = await t.fn(ctx, capturedLogs);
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
    exerciseCodes = {};
    sandboxCodes = {};
    writeJson(STORAGE_DONE, []);
    writeJson(STORAGE_EXERCISE_CODE, {});
    writeJson(STORAGE_SANDBOX_CODE, {});
    renderHome();
  });

  els.goToLatihanBtn.addEventListener("click", () => openWorkspace(activeIndex, "exercise"));
  els.switchModeBtn.addEventListener("click", () => {
    const nextMode = editorMode === "exercise" ? "sandbox" : "exercise";
    openWorkspace(activeIndex, nextMode);
  });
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
    syncEditorVisuals();
    saveCurrentCode();
  });
  els.codeEditor.addEventListener("scroll", () => {
    els.highlightPre.scrollTop = els.codeEditor.scrollTop;
    els.highlightPre.scrollLeft = els.codeEditor.scrollLeft;
    els.lineNumbers.scrollTop = els.codeEditor.scrollTop;
  });
  els.codeEditor.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const s = els.codeEditor.selectionStart;
      const end = els.codeEditor.selectionEnd;
      els.codeEditor.value = els.codeEditor.value.slice(0, s) + "  " + els.codeEditor.value.slice(end);
      els.codeEditor.selectionStart = els.codeEditor.selectionEnd = s + 2;
      syncEditorVisuals();
      saveCurrentCode();
    } else if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      runCode();
    }
  });

  els.resetCodeBtn.addEventListener("click", () => {
    const mod = modules[activeIndex];
    els.codeEditor.value =
      editorMode === "sandbox" ? (mod.examples?.[0]?.code ?? "") : mod.exercise.starter;
    syncEditorVisuals();
    saveCurrentCode();
  });
  els.runCodeBtn.addEventListener("click", runCode);
  els.checkTestsBtn.addEventListener("click", checkTests);
  els.clearConsoleBtn.addEventListener("click", clearConsole);

  // Init
  renderHome();
  setView("home");
})();
