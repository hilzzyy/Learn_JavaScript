(() => {
  const STORAGE_DONE = "js_interaktif_done_v1";
  const STORAGE_CODE = "js_interaktif_code_v1";

  const modules = window.JS_MODULES || [];
  let activeIndex = 0;
  let doneSet = loadDone();
  let savedCodes = loadCodes();

  const els = {
    sidebar: document.getElementById("sidebar"),
    toggleSidebar: document.getElementById("toggleSidebar"),
    searchInput: document.getElementById("searchInput"),
    moduleList: document.getElementById("moduleList"),
    progressFill: document.getElementById("progressFill"),
    progressText: document.getElementById("progressText"),
    resetProgressBtn: document.getElementById("resetProgressBtn"),
    lessonBadge: document.getElementById("lessonBadge"),
    lessonTitle: document.getElementById("lessonTitle"),
    tabMateri: document.getElementById("tabMateri"),
    tabLatihan: document.getElementById("tabLatihan"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    markDoneBtn: document.getElementById("markDoneBtn"),
    codeEditor: document.getElementById("codeEditor"),
    lineNumbers: document.getElementById("lineNumbers"),
    runCodeBtn: document.getElementById("runCodeBtn"),
    runTestsBtn: document.getElementById("runTestsBtn"),
    resetCodeBtn: document.getElementById("resetCodeBtn"),
    clearConsoleBtn: document.getElementById("clearConsoleBtn"),
    consoleOutput: document.getElementById("consoleOutput")
  };

  function loadDone() {
    try {
      const raw = localStorage.getItem(STORAGE_DONE);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function saveDone() {
    try {
      localStorage.setItem(STORAGE_DONE, JSON.stringify([...doneSet]));
    } catch {
    }
  }

  function loadCodes() {
    try {
      const raw = localStorage.getItem(STORAGE_CODE);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveCode(id, code) {
    savedCodes[id] = code;
    try {
      localStorage.setItem(STORAGE_CODE, JSON.stringify(savedCodes));
    } catch {
      
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  }

  function formatArg(val) {
    if (typeof val === "string") return val;
    if (val instanceof Error) return `${val.name}: ${val.message}`;
    if (val && typeof val === "object") {
      try {
        return JSON.stringify(val);
      } catch {
        return String(val);
      }
    }
    return String(val);
  }

  function appendLog(type, args) {
    const line = document.createElement("div");
    line.className = `log-line log-${type}`;
    line.textContent = Array.isArray(args) ? args.map(formatArg).join(" ") : String(args);
    els.consoleOutput.appendChild(line);
    els.consoleOutput.scrollTop = els.consoleOutput.scrollHeight;
  }

  function clearConsole() {
    els.consoleOutput.innerHTML = "";
  }

  function updateLineNumbers() {
    const count = els.codeEditor.value.split("\n").length;
    let nums = "";
    for (let i = 1; i <= count; i++) {
      nums += i + "\n";
    }
    els.lineNumbers.textContent = nums.trimEnd();
  }

  function updateProgress() {
    const total = modules.length;
    const count = doneSet.size;
    const pct = total ? Math.round((count / total) * 100) : 0;
    els.progressFill.style.width = `${pct}%`;
    els.progressText.textContent = `${count}/${total}`;
  }

  function renderSidebar(filter = "") {
    const q = filter.trim().toLowerCase();
    els.moduleList.innerHTML = "";
    modules.forEach((mod, idx) => {
      if (q && !mod.title.toLowerCase().includes(q)) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "module-item";
      if (idx === activeIndex) btn.classList.add("active");
      if (doneSet.has(mod.id)) btn.classList.add("done");

      const label = document.createElement("span");
      label.textContent = mod.title;
      const dot = document.createElement("span");
      dot.className = "status-dot";
      dot.title = doneSet.has(mod.id) ? "Selesai" : "Belum selesai";

      btn.append(label, dot);
      btn.addEventListener("click", () => {
        selectModule(idx);
        els.sidebar.classList.remove("open");
      });
      els.moduleList.appendChild(btn);
    });
  }

  function selectModule(index) {
    activeIndex = Math.max(0, Math.min(modules.length - 1, index));
    const mod = modules[activeIndex];
    els.lessonBadge.textContent = `Modul ${activeIndex + 1} dari ${modules.length}`;
    els.lessonTitle.textContent = mod.title;

    let materiHtml = mod.theory;
    if (mod.examples && mod.examples.length) {
      materiHtml += `<h2>Contoh Kode</h2>`;
      mod.examples.forEach((ex, i) => {
        materiHtml += `
          <div class="code-block">
            <button class="try-btn" type="button" data-example-idx="${i}">Coba di Editor</button>
            <pre><code>${escapeHtml(ex.code)}</code></pre>
          </div>
        `;
      });
    }
    els.tabMateri.innerHTML = materiHtml;
    els.tabMateri.querySelectorAll(".try-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ex = mod.examples[Number(btn.dataset.exampleIdx)];
        if (ex) {
          els.codeEditor.value = ex.code;
          updateLineNumbers();
          saveCode(mod.id, ex.code);
          runUserCode();
        }
      });
    });

    const ex = mod.exercise;
    els.tabLatihan.innerHTML = `
      <div class="exercise-card">
        <h3>${escapeHtml(ex.title)}</h3>
        <p>${ex.prompt}</p>
        <button id="loadStarterBtn" class="btn btn-secondary btn-sm" type="button">Muat Template Latihan</button>
        <div id="testResult" class="test-result" hidden></div>
      </div>
    `;
    document.getElementById("loadStarterBtn").addEventListener("click", () => {
      els.codeEditor.value = ex.starter;
      updateLineNumbers();
      saveCode(mod.id, ex.starter);
    });

    const code = savedCodes[mod.id] ?? ex.starter;
    els.codeEditor.value = code;
    updateLineNumbers();

    els.prevBtn.disabled = activeIndex === 0;
    els.nextBtn.disabled = activeIndex === modules.length - 1;
    els.markDoneBtn.textContent = doneSet.has(mod.id) ? "Selesai ✓" : "Tandai Selesai";

    renderSidebar(els.searchInput.value);
    updateProgress();
  }

  function runUserCode() {
    clearConsole();
    const code = els.codeEditor.value;
    const mod = modules[activeIndex];
    saveCode(mod.id, code);

    const sandboxConsole = {
      log: (...args) => appendLog("info", args),
      info: (...args) => appendLog("info", args),
      warn: (...args) => appendLog("warn", args),
      error: (...args) => appendLog("error", args),
      clear: clearConsole
    };

    try {
      const fn = new Function("console", `"use strict";\n${code}`);
      const res = fn(sandboxConsole);
      if (res !== undefined) {
        appendLog("return", ["=>", res]);
      }
      if (!els.consoleOutput.children.length) {
        appendLog("system", "Kode selesai tanpa output console.");
      }
    } catch (err) {
      appendLog("error", [err]);
    }
  }

  async function runExerciseTests() {
    const mod = modules[activeIndex];
    const ex = mod.exercise;
    const code = els.codeEditor.value;
    saveCode(mod.id, code);

    switchTab("latihan");
    const box = document.getElementById("testResult");
    box.hidden = false;
    box.innerHTML = "";

    const exportLines = (ex.exportNames || [])
      .map((name) => `${name}: typeof ${name} !== "undefined" ? ${name} : undefined`)
      .join(", ");

    const sandboxConsole = {
      log: () => {},
      warn: () => {},
      error: () => {},
      info: () => {}
    };

    let ctx = {};
    try {
      const fn = new Function("console", `"use strict";\n${code}\nreturn { ${exportLines} };`);
      ctx = fn(sandboxConsole);
    } catch (err) {
      box.innerHTML = `<div class="test-fail">Error sintaks/runtime: ${escapeHtml(err.message)}</div>`;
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
      box.appendChild(row);
    }

    if (passed === ex.tests.length) {
      doneSet.add(mod.id);
      saveDone();
      updateProgress();
      renderSidebar(els.searchInput.value);
      els.markDoneBtn.textContent = "Selesai ✓";
      appendLog("info", [`Semua test modul "${mod.title}" lulus (${passed}/${ex.tests.length}).`]);
    } else {
      appendLog("warn", [`Test lulus: ${passed}/${ex.tests.length}. Periksa kembali kode kamu.`]);
    }
  }

  function switchTab(name) {
    document.querySelectorAll(".tab").forEach((t) => {
      const active = t.dataset.tab === name;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    els.tabMateri.classList.toggle("active", name === "materi");
    els.tabLatihan.classList.toggle("active", name === "latihan");
  }

  // Event Listeners
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => switchTab(tab.dataset.tab));
  });

  els.searchInput.addEventListener("input", () => renderSidebar(els.searchInput.value));
  els.toggleSidebar.addEventListener("click", () => els.sidebar.classList.toggle("open"));

  els.prevBtn.addEventListener("click", () => selectModule(activeIndex - 1));
  els.nextBtn.addEventListener("click", () => selectModule(activeIndex + 1));

  els.markDoneBtn.addEventListener("click", () => {
    const id = modules[activeIndex].id;
    if (doneSet.has(id)) {
      doneSet.delete(id);
    } else {
      doneSet.add(id);
    }
    saveDone();
    updateProgress();
    renderSidebar(els.searchInput.value);
    els.markDoneBtn.textContent = doneSet.has(id) ? "Selesai ✓" : "Tandai Selesai";
  });

  els.resetProgressBtn.addEventListener("click", () => {
    doneSet.clear();
    savedCodes = {};
    try {
      localStorage.removeItem(STORAGE_DONE);
      localStorage.removeItem(STORAGE_CODE);
    } catch {
      // Abaikan
    }
    selectModule(activeIndex);
  });

  els.codeEditor.addEventListener("input", () => {
    updateLineNumbers();
    saveCode(modules[activeIndex].id, els.codeEditor.value);
  });

  els.codeEditor.addEventListener("scroll", () => {
    els.lineNumbers.scrollTop = els.codeEditor.scrollTop;
  });

  els.codeEditor.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = els.codeEditor.selectionStart;
      const end = els.codeEditor.selectionEnd;
      els.codeEditor.value =
        els.codeEditor.value.substring(0, start) + "  " + els.codeEditor.value.substring(end);
      els.codeEditor.selectionStart = els.codeEditor.selectionEnd = start + 2;
      updateLineNumbers();
    } else if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      runUserCode();
    }
  });

  els.runCodeBtn.addEventListener("click", runUserCode);
  els.runTestsBtn.addEventListener("click", runExerciseTests);
  els.resetCodeBtn.addEventListener("click", () => {
    const mod = modules[activeIndex];
    els.codeEditor.value = mod.exercise.starter;
    updateLineNumbers();
    saveCode(mod.id, mod.exercise.starter);
  });
  els.clearConsoleBtn.addEventListener("click", clearConsole);

  selectModule(0);
})();
