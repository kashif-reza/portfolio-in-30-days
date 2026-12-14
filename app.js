/* portfolio-in-30-days — v0.1 — plan checklist, builder wizard, preview + export */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* ---------- Theme toggle ---------- */
  var themeBtn = $("#themeToggle");
  var savedTheme = localStorage.getItem("p30d-theme");
  if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);
  function syncThemeBtn() {
    themeBtn.textContent = document.documentElement.getAttribute("data-theme") === "dark" ? "☀️ Light" : "🌙 Dark";
  }
  syncThemeBtn();
  themeBtn.addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("p30d-theme", next);
    syncThemeBtn();
  });

  /* ---------- 30-Day Plan ---------- */
  var DAYS = [
    // Week 1 — Discover
    [1, "Write your one-line goal", "Finish this sentence: “I want a portfolio that helps me get ___.” Write it down — everything else follows from it."],
    [2, "List what you can already do", "Write down every skill, course, class project and part-time job you have. No skill is too small to list today."],
    [3, "Pick your sector", "Choose one sector to aim at first: CSE, Design, Business, Engineering, Medical or Content. A focused portfolio beats a vague one."],
    [4, "Find 3 portfolios you like", "Search for portfolios in your sector. Note one thing you like about each — a layout, a section, a sentence."],
    [5, "Write your About in 5 lines", "Who you are, what you study or do, what you are good at, what you are building toward, and one honest line about why it matters to you."],
    [6, "Pick 2 projects to feature", "Choose the two projects you are proudest of — class projects count. If you have none yet, pick one small thing to build in Week 2."],
    [7, "Week 1 review", "Read your goal, About and project list out loud. Fix anything that sounds copied or untrue. You now know who your portfolio is about."],
    // Week 2 — Build
    [8, "Gather your proof", "Collect screenshots, links, certificates and grades for your two projects. Put them all in one folder on your computer."],
    [9, "Write project 1 properly", "Title, one sentence on what it is, 3 bullets on what YOU did, the tools you used, and a link or screenshot."],
    [10, "Write project 2 properly", "Same format as project 1. If it was a team project, say clearly which part was yours."],
    [11, "Turn a class project into a portfolio project", "Add a real problem it solves, what you learned, and what you would improve next. That turns homework into evidence."],
    [12, "Make or update your CV", "One page: contact, education, skills, your two projects, and any experience. Use Google Docs and export a clean PDF."],
    [13, "Collect one recommendation", "Ask a teacher, teammate or employer for 2–3 honest lines about working with you. Save it to use in your portfolio."],
    [14, "Week 2 review", "You should now have: an About, two finished project write-ups, a one-page CV and one recommendation. If something is missing, finish it today."],
    // Week 3 — Design
    [15, "Pick a template structure", "Choose a sector template below. Copy its section order: Hero, About, Skills, Projects, Experience, Contact."],
    [16, "Use the Portfolio Builder", "Fill in the builder on this page with your real details. Read the preview and fix anything that sounds wrong."],
    [17, "Take good project screenshots", "Full screen, no cluttered tabs, crop to the important part, save as PNG. One clear screenshot beats five messy ones."],
    [18, "Design your header and colours", "Pick two colours and one font and use them everywhere. Keep it simple — clean and readable beats fancy."],
    [19, "Add your links", "GitHub, LinkedIn, email and your CV download. Test every link by clicking it. A broken link is worse than no link."],
    [20, "Get one honest review", "Show your portfolio to a friend, senior or teacher. Ask: what is confusing, what is missing, what would you remove?"],
    [21, "Week 3 review", "Apply the feedback. Your portfolio should now look like a real person made it — because one did."],
    // Week 4 — Launch
    [22, "Deploy free on Vercel", "Push your site to GitHub, import it in Vercel, deploy. You now have a live link you can share anywhere."],
    [23, "Fix your LinkedIn in 1 hour", "Photo, headline with your goal, About copied from your portfolio, your two projects, and your live portfolio link."],
    [24, "Write your launch post", "One short post: what you built, what you learned in 30 days, and your link. Post it on LinkedIn and share it with friends."],
    [25, "Apply to 3 real opportunities", "Internship, freelance gig or part-time role — use your portfolio link in every application, not just your CV."],
    [26, "Ask for feedback publicly", "Share your portfolio in a class group or community and ask what to improve. Real feedback is the fastest way to get better."],
    [27, "Plan your next project", "Pick one small project that fills the biggest gap a recruiter would see. Start it this week, even if it is tiny."],
    [28, "Update your portfolio with what you learned", "Add the new project idea, fix the weakest section, and update your goal line if it has changed."],
    [29, "Do a final check", "Open your portfolio on your phone. Check every link, every spelling mistake, and every screenshot one last time."],
    [30, "Launch day — share it", "Your portfolio is live. Share the link, tell people what you built in 30 days, and keep updating it as you grow. 🎉"]
  ];
  var WEEKS = [
    { n: 1, title: "Week 1 — Discover", desc: "Who you are, what you can do, and which sector you are aiming at.", days: DAYS.slice(0, 7) },
    { n: 2, title: "Week 2 — Build", desc: "Your projects, your About and your CV — the real content of the portfolio.", days: DAYS.slice(7, 14) },
    { n: 3, title: "Week 3 — Design", desc: "Templates, screenshots and polish — make it look like you care.", days: DAYS.slice(14, 21) },
    { n: 4, title: "Week 4 — Launch", desc: "Deploy it, put it on LinkedIn, share it and apply.", days: DAYS.slice(21, 30) }
  ];

  var planEl = $("#planWeeks");
  var done = {};
  try { done = JSON.parse(localStorage.getItem("p30d-plan") || "{}"); } catch (e) { done = {}; }

  WEEKS.forEach(function (w, wi) {
    var wrap = document.createElement("div");
    wrap.className = "week" + (wi === 0 ? " open" : "");
    var head = document.createElement("div");
    head.className = "week-head";
    head.innerHTML = "<div><h3>" + w.title + "</h3><p>" + w.desc + "</p></div><span>▾</span>";
    head.addEventListener("click", function () { wrap.classList.toggle("open"); });
    var body = document.createElement("div");
    body.className = "week-body";
    w.days.forEach(function (d) {
      var row = document.createElement("label");
      row.className = "day" + (done[d[0]] ? " done" : "");
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = !!done[d[0]];
      cb.addEventListener("change", function () {
        done[d[0]] = cb.checked;
        if (!cb.checked) delete done[d[0]];
        localStorage.setItem("p30d-plan", JSON.stringify(done));
        row.classList.toggle("done", cb.checked);
        updateProgress();
      });
      var txt = document.createElement("span");
      txt.className = "day-text";
      var t = document.createElement("span");
      t.className = "day-title";
      t.textContent = "Day " + d[0] + " — " + d[1];
      txt.appendChild(t);
      txt.appendChild(document.createElement("br"));
      txt.appendChild(document.createTextNode(d[2]));
      row.appendChild(cb);
      row.appendChild(txt);
      body.appendChild(row);
    });
    wrap.appendChild(head);
    wrap.appendChild(body);
    planEl.appendChild(wrap);
  });

  function updateProgress() {
    var count = Object.keys(done).length;
    var pct = Math.round((count / 30) * 100);
    $("#progressFill").style.width = pct + "%";
    $("#progressText").textContent = count + " of 30 days done — " + pct + "%";
    $("#progressNote").textContent = pct === 100
      ? "You did it — your portfolio is live. Keep updating it as you grow."
      : pct === 0 ? "Tick Day 1 to start. One small step a day is the whole method."
      : "Keep going — one day at a time.";
  }
  updateProgress();
  $("#resetPlan").addEventListener("click", function () {
    if (!confirm("Clear all 30 checkboxes and start again?")) return;
    done = {};
    localStorage.removeItem("p30d-plan");
    $$("#planWeeks input[type=checkbox]").forEach(function (c) { c.checked = false; });
    $$("#planWeeks .day").forEach(function (d) { d.classList.remove("done"); });
    updateProgress();
  });

  /* ---------- Builder wizard ---------- */
  var FIELDS = ["bName", "bSector", "bGoal", "bSkill1", "bLevel1", "bSkill2", "bLevel2", "bSkill3", "bLevel3", "bProj1Title", "bProj1Did", "bProj1Link", "bProj2Title", "bProj2Did", "bProj2Link"];
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem("p30d-builder") || "{}"); } catch (e) { saved = {}; }
  FIELDS.forEach(function (id) {
    var el = document.getElementById(id);
    if (el && saved[id]) el.value = saved[id];
    if (el) el.addEventListener("input", function () {
      var cur = {};
      FIELDS.forEach(function (f) { var e = document.getElementById(f); if (e && e.value) cur[f] = e.value; });
      localStorage.setItem("p30d-builder", JSON.stringify(cur));
    });
  });

  var step = 0;
  var panels = $$(".wpanel");
  var indicators = $$(".wstep");
  function showStep(n) {
    step = Math.max(0, Math.min(3, n));
    panels.forEach(function (p, i) { p.classList.toggle("active", i === step); });
    indicators.forEach(function (s, i) {
      s.classList.toggle("active", i === step);
      s.classList.toggle("done", i < step);
    });
    $("#prevBtn").style.visibility = step === 0 ? "hidden" : "visible";
    $("#nextBtn").textContent = step === 3 ? "↻ Start again" : "Next →";
    if (step === 3) renderPreview();
    document.getElementById("builder").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  $("#nextBtn").addEventListener("click", function () {
    if (step === 3) { showStep(0); return; }
    if (step === 0 && !document.getElementById("bName").value.trim()) {
      alert("Please enter your name first — the preview needs it.");
      document.getElementById("bName").focus();
      return;
    }
    showStep(step + 1);
  });
  $("#prevBtn").addEventListener("click", function () { showStep(step - 1); });
  indicators.forEach(function (s, i) { s.addEventListener("click", function () { showStep(i); }); });

  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ""; }
  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function getData() {
    return {
      name: val("bName") || "Your Name",
      sector: val("bSector") || "CSE",
      goal: val("bGoal") || "Building my portfolio, one day at a time.",
      skills: [
        { name: val("bSkill1"), level: val("bLevel1") },
        { name: val("bSkill2"), level: val("bLevel2") },
        { name: val("bSkill3"), level: val("bLevel3") }
      ].filter(function (s) { return s.name; }),
      projects: [
        { title: val("bProj1Title"), did: val("bProj1Did"), link: val("bProj1Link") },
        { title: val("bProj2Title"), did: val("bProj2Did"), link: val("bProj2Link") }
      ].filter(function (p) { return p.title; })
    };
  }
  function portfolioHTML(d) {
    var skills = d.skills.map(function (s) {
      return "<li><strong>" + esc(s.name) + "</strong> — " + esc(s.level || "Learning") + "</li>";
    }).join("\n");
    var projects = d.projects.map(function (p) {
      return "<article><h3>" + esc(p.title) + "</h3><p>" + esc(p.did) + "</p>" +
        (p.link ? '<p><a href="' + esc(p.link) + '">' + esc(p.link) + "</a></p>" : "") + "</article>";
    }).join("\n");
    return "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n" +
      "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n" +
      "<title>" + esc(d.name) + " — Portfolio</title>\n" +
      "<style>body{font-family:system-ui,sans-serif;max-width:720px;margin:40px auto;padding:0 20px;line-height:1.6;color:#1a1f1c}" +
      "h1{color:#006A4E}h2{border-bottom:2px solid #006A4E;padding-bottom:4px}a{color:#006A4E}</style>\n</head>\n<body>\n" +
      "<h1>" + esc(d.name) + "</h1>\n<p><strong>" + esc(d.sector) + "</strong> — " + esc(d.goal) + "</p>\n" +
      "<h2>Skills</h2>\n<ul>\n" + (skills || "<li>Add your skills in the builder.</li>") + "\n</ul>\n" +
      "<h2>Projects</h2>\n" + (projects || "<p>Add a project in the builder.</p>") + "\n" +
      "<p><small>Built with portfolio-in-30-days — a free guide by Kashif Reza.</small></p>\n</body>\n</html>\n";
  }
  function renderPreview() {
    var d = getData();
    var skillsHtml = d.skills.map(function (s) {
      return '<span class="tag">' + esc(s.name) + " — " + esc(s.level || "Learning") + "</span>";
    }).join(" ") || "<p>Add your skills in Step 2.</p>";
    var projHtml = d.projects.map(function (p) {
      return "<li><strong>" + esc(p.title) + "</strong> — " + esc(p.did) +
        (p.link ? ' <a href="' + esc(p.link) + '" target="_blank" rel="noopener">View →</a>' : "") + "</li>";
    }).join("") || "<li>Add a project in Step 3.</li>";
    $("#previewBox").innerHTML =
      "<h3>" + esc(d.name) + "</h3>" +
      '<p class="goal">' + esc(d.sector) + " — " + esc(d.goal) + "</p>" +
      "<h4>Skills</h4><p>" + skillsHtml + "</p>" +
      "<h4>Projects</h4><ul>" + projHtml + "</ul>" +
      "<p><small>Preview only — download the full HTML below to keep or publish it.</small></p>";
  }
  $("#copyHtmlBtn").addEventListener("click", function () {
    var html = portfolioHTML(getData());
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(html).then(function () { alert("Portfolio HTML copied — paste it into a file called index.html."); },
        function () { alert("Copy failed — use Download instead."); });
    } else { alert("Copy is not supported in this browser — use Download instead."); }
  });
  $("#downloadHtmlBtn").addEventListener("click", function () {
    var d = getData();
    var blob = new Blob([portfolioHTML(d)], { type: "text/html" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = (d.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "my-portfolio") + "-portfolio.html";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });

  /* ---------- Templates: pre-fill builder sector ---------- */
  $$("[data-sector]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sector = btn.getAttribute("data-sector");
      document.getElementById("bSector").value = sector;
      var cur = {};
      FIELDS.forEach(function (f) { var e = document.getElementById(f); if (e && e.value) cur[f] = e.value; });
      localStorage.setItem("p30d-builder", JSON.stringify(cur));
      showStep(0);
      document.getElementById("bName").focus();
    });
  });
})();
