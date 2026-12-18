(function () {
  "use strict";

  var lock = document.getElementById("lock");
  var app = document.getElementById("app");
  var form = document.getElementById("unlockForm");
  var passwordInput = document.getElementById("password");
  var lockError = document.getElementById("lockError");
  var dataCache = null;

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function minutesLabel(value) {
    var n = Number(value) || 0;
    var h = Math.floor(n / 60);
    var m = n % 60;
    if (h && m) return h + "h " + m + "m";
    if (h) return h + "h";
    return m + "m";
  }

  function showApp() {
    lock.hidden = true;
    app.hidden = false;
    if (dataCache) render(dataCache);
  }

  function unlock() {
    if (sessionStorage.getItem("kaoyanUnlocked") === "1") {
      showApp();
      loadData();
      return true;
    }
    return false;
  }

  function render(data) {
    dataCache = data;
    document.getElementById("target").textContent = data.target || "";
    document.getElementById("phase").textContent = data.phase || "";
    document.getElementById("updated").textContent = "更新于 " + (data.generatedAt ? new Date(data.generatedAt).toLocaleString("zh-CN") : "—");
    document.getElementById("examNote").textContent = data.examDateNote || "";
    document.getElementById("targetScore").textContent = data.targetScore || "待定";
    document.getElementById("wordLine").textContent = "单词：" + ((data.word && data.word.status) || "—");

    var targetTime = new Date(data.examDate + "T00:00:00+08:00").getTime();
    var diff = Math.ceil((targetTime - Date.now()) / 86400000);
    document.getElementById("days").textContent = diff >= 0 ? String(diff) : "已过";

    var subjects = data.todaySubjectMinutes || {};
    var max = 0;
    Object.keys(subjects).forEach(function (k) { max = Math.max(max, Number(subjects[k]) || 0); });
    var bars = document.getElementById("subjectBars");
    bars.innerHTML = "";
    Object.keys(subjects).forEach(function (name) {
      var value = Number(subjects[name]) || 0;
      var row = document.createElement("div");
      row.className = "bar-row";
      row.innerHTML = '<span class="bar-label">' + escapeHtml(name) + '</span>' +
        '<span class="bar-track"><span class="bar-fill" style="width:' + (max ? Math.round(value / max * 100) : 0) + '%"></span></span>' +
        '<span class="bar-value">' + escapeHtml(minutesLabel(value)) + '</span>';
      bars.appendChild(row);
    });
    document.getElementById("todayNote").textContent = data.hasTodayLog ? "来自今日收工日志。" : "今日暂无收工记录。";

    var completion = data.week && data.week.completion;
    var hasCompletion = completion !== null && completion !== undefined && !isNaN(Number(completion));
    document.getElementById("completion").textContent = hasCompletion ? Math.round(Number(completion)) + "%" : "—";
    var completionBar = document.getElementById("completionBar");
    completionBar.style.width = hasCompletion ? Math.max(0, Math.min(100, Number(completion))) + "%" : "0%";
    completionBar.style.opacity = hasCompletion ? "1" : "0";
    document.getElementById("weekNote").textContent = (data.week && data.week.note) || "";

    var list = document.getElementById("next7");
    list.innerHTML = "";
    (data.next7 || []).forEach(function (item) {
      var li = document.createElement("li");
      li.innerHTML = '<div class="date">' + escapeHtml(item.date) + '</div>' +
        '<div><div class="title">' + escapeHtml(item.title) + '</div>' +
        '<div class="detail">' + escapeHtml(item.detail || "") + '</div></div>';
      list.appendChild(li);
    });

    var notes = document.getElementById("notes");
    notes.innerHTML = "";
    (data.notes || []).forEach(function (note) {
      var div = document.createElement("div");
      div.textContent = "· " + note;
      notes.appendChild(div);
    });
  }

  function loadData() {
    fetch("data.json?ts=" + Date.now(), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("data.json " + r.status); return r.json(); })
      .then(function (data) { render(data); })
      .catch(function (err) {
        document.getElementById("todayNote").textContent = "数据加载失败：" + err.message;
      });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var expected = (window.KAOYAN_DASHBOARD && window.KAOYAN_DASHBOARD.password) || "";
    if (passwordInput.value === expected) {
      sessionStorage.setItem("kaoyanUnlocked", "1");
      lockError.textContent = "";
      showApp();
      loadData();
    } else {
      lockError.textContent = "口令不对。";
      passwordInput.select();
    }
  });

  if (sessionStorage.getItem("kaoyanUnlocked") === "1") {
    showApp();
    loadData();
  } else {
    passwordInput.focus();
  }
})();
