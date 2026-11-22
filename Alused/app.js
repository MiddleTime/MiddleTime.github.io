"use strict";

const main = document.querySelector("main");
const navigation = document.querySelector("#nav");
const drafts = new Map();
let runnerFrame;
let receiveRunnerMessage;
let activeOutput;
let runTimer;
let rendered = false;
let completed = [];

try {
  const saved = JSON.parse(localStorage.getItem("koodikapad-completed") || "[]");
  if (Array.isArray(saved)) completed = saved.filter(id => lessons.some(lesson => lesson.id === id));
} catch {
  // Progress is still available during this visit.
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

function showNavigation(active) {
  const home = '<a class="nav-item ' + (active === "avaleht" ? "active" : "") + '" href="#avaleht"' +
    (active === "avaleht" ? ' aria-current="page"' : "") + '><span class="nav-icon" aria-hidden="true">⌂</span>Kursuse ülevaade</a>';
  navigation.innerHTML = home + lessons.map(lesson =>
    '<a class="nav-item ' + (active === lesson.id ? "active" : "") + '" href="#' + lesson.id + '"' +
    (active === lesson.id ? ' aria-current="page"' : "") + '><span class="nav-icon ' + lesson.color +
    '" aria-hidden="true">' + lesson.symbol + '</span><span>' + lesson.title + '</span>' +
    (completed.includes(lesson.id) ? '<span class="nav-check" title="Läbitud">✓</span>' : "") + '</a>'
  ).join("");
  document.querySelector("#progress-text").textContent = completed.length + " / " + lessons.length;
  document.querySelector("#progress-bar").value = completed.length;
}

function showHome() {
  const next = lessons.find(lesson => !completed.includes(lesson.id));
  const action = completed.length && next ? "Jätka õppimist" : "Alusta sissejuhatusest";
  const cards = lessons.map(lesson =>
    '<a class="lesson-card" href="#' + lesson.id + '"><span class="lesson-icon ' + lesson.color +
    '" aria-hidden="true">' + lesson.symbol + '</span><div><h3>' + lesson.title + '</h3><p>' + lesson.blurb +
    '</p></div>' + (completed.includes(lesson.id) ? '<span class="card-mark" title="Läbitud">✓</span>' : '') + '</a>'
  ).join("");

  main.innerHTML = [
    '<section class="hero">',
      '<div class="hero-copy">',
        '<span class="hero-label"><span aria-hidden="true">✦</span> ESIMESED SAMMUD KOODIS</span>',
        '<h1>Programmeerimise<br><em>alused.</em></h1>',
        '<p>Õpi JavaScripti kasside, koerte ja päriselust tuttavate näidete abil. Sobib ka siis, kui kirjutad oma elu esimest koodirida.</p>',
        '<a class="button dark" href="#' + (next ? next.id : lessons[0].id) + '">' + action + '</a>',
      '</div>',
      '<img src="hero.webp" width="1140" height="760" alt="Oranž kass kirjutab sülearvutil koodi ja koer jälgib teda.">',
    '</section>',
    '<div class="course-facts"><span><b aria-hidden="true">▤</b> ' + lessons.length + ' õppetükki</span>' +
      '<span><b aria-hidden="true">⌘</b> ' + lessons.reduce((sum, lesson) => sum + lesson.tasks.length, 0) +
      ' praktilist ülesannet</span><span><b aria-hidden="true">▷</b> Kood töötab brauseris</span></div>',
    '<section class="overview" aria-labelledby="overview-heading">',
      '<div class="section-head"><div><h2 id="overview-heading">Mida õpid?</h2><p>Igas õppetükis saad näidet muuta ja seejärel ise kaks ülesannet lahendada.</p></div></div>',
      '<div class="lesson-grid">' + cards + '</div>',
    '</section>'
  ].join("");
}

function editor(key, starter, label) {
  const code = drafts.get(key) ?? starter;
  return '<div class="editor" data-editor="' + key + '"><div class="editor-head"><label for="code-' + key + '">' +
    label + '</label><span>JavaScript</span></div><textarea id="code-' + key +
    '" rows="' + Math.min(15, Math.max(4, starter.split("\n").length + 1)) +
    '" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off">' + escapeHtml(code) +
    '</textarea><div class="editor-controls"><button class="button run" type="button" data-run>Käivita</button>' +
    '<button class="button reset" type="button" data-reset>Taasta algkood</button></div>' +
    '<div class="output"><span>Konsool</span><pre aria-live="polite">Väljund ilmub siia.</pre></div></div>';
}

function showLesson(lesson) {
  const index = lessons.indexOf(lesson);
  const isComplete = completed.includes(lesson.id);
  const next = lessons[index + 1];
  const starters = new Map();
  const lessonEditor = (key, starter, label) => {
    starters.set(key, starter);
    return editor(key, starter, label);
  };
  const figure = lesson.visual.map(([value, label]) =>
    '<div><strong>' + escapeHtml(value) + '</strong><span>' + label + '</span></div>'
  ).join("");
  const toc = lesson.sections.map(([heading], topic) =>
    '<li><button type="button" data-topic="' + topic + '">' + escapeHtml(heading) + '</button></li>'
  ).join("") + '<li><button type="button" data-topic="mistakes">Levinud vead</button></li>';
  const explanations = lesson.sections.map(([heading, copy, snippet], topic) =>
    '<section class="explanation" aria-labelledby="topic-' + topic + '">' +
    '<h3 id="topic-' + topic + '" tabindex="-1">' + escapeHtml(heading) + '</h3>' +
    '<div class="student-explanation">' +
    copy.split("\n\n").map(paragraph => '<p>' + paragraph + '</p>').join("") +
    '</div>' +
    (snippet ? lessonEditor(lesson.id + "-topic-" + topic, snippet, "Näidiskood") : "") + '</section>'
  ).join("");
  const mistakes = lesson.mistakes.map(({title, code, corrected, explanation}, index) => {
    const key = lesson.id + "-mistake-" + index;
    const headingId = "mistake-" + index;
    return '<section class="exercise mistake" aria-labelledby="' + headingId + '">' +
      '<h3 id="' + headingId + '">' + escapeHtml(title) + '</h3>' +
      '<div class="student-explanation"><p>' + escapeHtml(explanation) + '</p></div>' +
      lessonEditor(key, code, "Veaga kood") +
      '<details class="mistake-fix"><summary>Vaata parandust</summary>' +
      lessonEditor(key + "-fix", corrected, "Parandatud kood") + '</details></section>';
  }).join("");
  const exercises = lesson.tasks.map(([name, instructions, starter], task) =>
    '<article class="exercise"><p class="exercise-number">Ülesanne ' + (task + 1) + '</p><h3>' + name + '</h3><p>' + instructions + '</p>' +
    lessonEditor(lesson.id + "-" + task, starter, "Sinu kood") +
    '</article>'
  ).join("");

  main.innerHTML =
    '<article class="lesson" data-lesson="' + lesson.id + '"><a class="back" href="#avaleht">Kursuse ülevaade</a>' +
    '<header class="lesson-header ' + lesson.color + '"><div><div class="lesson-count">ÕPPETÜKK ' + (index + 1) + ' / ' + lessons.length +
    '</div><h1>' + lesson.heading + '</h1><p>' + lesson.lead + '</p></div>' +
    '<span class="header-symbol" aria-hidden="true">' + lesson.symbol + '</span></header>' +
    '<div class="lesson-body"><nav class="lesson-toc" aria-label="Õppetüki teemad"><h2>Selles õppetükis</h2><ul>' +
    toc + '</ul></nav><div class="theory"><div class="theory-header">' +
    '<h2>Kuidas see töötab?</h2><span class="theory-mode">Õpilase vaade</span></div>' +
    '<div class="diagram diagram-' + lesson.id + '" aria-label="Teema skeem">' +
    figure + '</div>' + explanations + '</div><section class="example"><h2>Koondnäide</h2>' +
    '<p>Ennusta, mis konsooli ilmub. Seejärel käivita kood ja proovi mõnda väärtust muuta.</p>' +
    lessonEditor(lesson.id + "-example", lesson.example, "Näidiskood") + '</section>' +
    '<section class="mistakes" aria-labelledby="topic-mistakes"><h2 id="topic-mistakes" tabindex="-1">Levinud vead</h2>' +
    '<p>Käivita veaga kood ja vaata konsooli. Seejärel proovi koodi ise parandada või ava parandatud näide.</p>' +
    mistakes + '</section><section class="practice"><h2>Harjuta ise</h2>' +
    exercises + '</section><div class="lesson-end"><button type="button" class="button dark" id="complete" aria-pressed="' + isComplete +
    '">' + (isComplete ? "✓ Märgitud läbituks" : "Märgi õppetükk läbituks") + '</button>' +
    (next ? '<a class="button outline" href="#' + next.id + '">Järgmine õppetükk</a>' :
      '<a class="button outline" href="#avaleht">Tagasi ülevaatesse</a>') + '</div></div></article>';

  for (const button of main.querySelectorAll("[data-topic]")) {
    button.addEventListener("click", () => {
      const heading = document.getElementById("topic-" + button.dataset.topic);
      heading.scrollIntoView({ block: "start" });
      heading.focus({ preventScroll: true });
    });
  }

  main.querySelectorAll("[data-editor]").forEach(box => {
    const textarea = box.querySelector("textarea");
    const key = box.dataset.editor;
    const starter = starters.get(key);
    textarea.addEventListener("input", () => drafts.set(key, textarea.value));
    box.querySelector("[data-run]").addEventListener("click", () => runCode(box, textarea.value));
    box.querySelector("[data-reset]").addEventListener("click", () => {
      stopRun();
      textarea.value = starter;
      drafts.delete(key);
      box.querySelector("pre").textContent = "Algkood on taastatud.";
      textarea.focus();
    });
    textarea.addEventListener("keydown", event => {
      if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        runCode(box, textarea.value);
      }
    });
  });

  const mark = main.querySelector("#complete");
  mark.addEventListener("click", () => {
    const nowComplete = !completed.includes(lesson.id);
    completed = nowComplete ? [...completed, lesson.id] : completed.filter(id => id !== lesson.id);
    try { localStorage.setItem("koodikapad-completed", JSON.stringify(completed)); } catch {}
    mark.textContent = nowComplete ? "✓ Märgitud läbituks" : "Märgi õppetükk läbituks";
    mark.setAttribute("aria-pressed", nowComplete);
    showNavigation(lesson.id);
  });
}

function stopRun() {
  clearTimeout(runTimer);
  if (receiveRunnerMessage) window.removeEventListener("message", receiveRunnerMessage);
  receiveRunnerMessage = undefined;
  runnerFrame?.remove();
  runnerFrame = undefined;
  if (activeOutput) activeOutput.textContent = "Käivitus katkestati."; 
  activeOutput = undefined;
}

function runCode(box, code) {
  stopRun();
  const output = box.querySelector("pre");
  activeOutput = output;
  output.textContent = "Kood töötab…";

  const frame = document.createElement("iframe");
  runnerFrame = frame;
  frame.hidden = true;
  frame.title = "JavaScripti käivituskeskkond";
  frame.setAttribute("sandbox", "allow-scripts");
  frame.src = "./runner.html";

  const finish = (message) => {
    activeOutput = undefined;
    stopRun();
    output.textContent = message;
  };
  let runnerReady = false;
  receiveRunnerMessage = (event) => {
    if (event.source !== frame.contentWindow || event.origin !== "null") return;
    if (!runnerReady) {
      if (event.data?.ready !== true) return;
      runnerReady = true;
      clearTimeout(runTimer);
      runTimer = setTimeout(() => finish("Koodi käitusaeg sai täis. Kui kasutad tsüklit, kontrolli, kas see saab lõppeda."), 2500);
      frame.contentWindow.postMessage(code, "*");
      return;
    }
    const { lines, error } = event.data ?? {};
    if (!Array.isArray(lines) || !lines.every(line => typeof line === "string")) return;
    const messages = typeof error === "string" ? [...lines, error] : lines;
    finish(messages.join("\n") || "Kood käivitus. Väljundi kuvamiseks kasuta console.log(...).");
  };
  window.addEventListener("message", receiveRunnerMessage);
  const startupError = "Käivituskeskkonda ei õnnestunud laadida. Kontrolli, kas runner.html on index.html-iga samas kaustas.";
  frame.addEventListener("error", () => finish(startupError), { once: true });
  runTimer = setTimeout(() => finish(startupError), 5000);
  document.body.append(frame);
}

function render() {
  stopRun();
  const id = location.hash.slice(1);
  if (id === "sisu") {
    if (!rendered) {
      showNavigation("avaleht");
      showHome();
      rendered = true;
    }
    main.focus();
    return;
  }
  const lesson = lessons.find(item => item.id === id);
  showNavigation(lesson?.id ?? "avaleht");
  if (lesson) showLesson(lesson);
  else showHome();
  document.title = lesson ? lesson.title + " — Koodikäpad" : "Koodikäpad — JavaScripti algkursus";
  if (rendered) {
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
  rendered = true;
}

window.addEventListener("hashchange", render);
render();
