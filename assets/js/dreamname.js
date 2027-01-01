// 名前変換
// TEXTS で入力した名前をブラウザに保存し、本文中の ##NAME1## を置き換えます。
// 名前が未入力のときは、作品ごとのデフォルト名（data-default-name）を使います。
(function () {
  var KEY = "shiu-dream-name-1";
  var PEOPLE_KEY = "shiu-dream-people"; // 夢主ごとの名前 {"紬":"入力した名前"}
  var MARK = /##([^#\n]{1,20})##/g;      // ##NAME1## または ##紬## のような印

  function getName() {
    try { return (localStorage.getItem(KEY) || "").trim(); } catch (e) { return ""; }
  }
  function setName(v) {
    try {
      if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY);
    } catch (e) {}
  }

  function getPeople() {
    try {
      var o = JSON.parse(localStorage.getItem(PEOPLE_KEY) || "{}");
      return o && typeof o === "object" ? o : {};
    } catch (e) { return {}; }
  }
  function setPeople(o) {
    try {
      if (Object.keys(o).length) localStorage.setItem(PEOPLE_KEY, JSON.stringify(o));
      else localStorage.removeItem(PEOPLE_KEY);
    } catch (e) {}
  }

  // 印の中の人を、表示する名前にする
  // @ の後ろは同じ名前の別人を分けるための目印で、画面には出ない（例: ##メイ@hone## → メイ）
  // 優先順: その人だけの名前 → TEXTSの名前（その作品の夢主だけ・一覧では使わない）→ 元の名前
  function resolve(who, box) {
    var main = box.getAttribute("data-default-name") || window.SITE_DEFAULT_DREAM_NAME || "ナナシ";
    if (who === "NAME1") who = main;
    var people = getPeople();
    if (Object.prototype.hasOwnProperty.call(people, who) && people[who]) return people[who];
    if (who === main && !box.hasAttribute("data-name-list")) return getName() || who.split("@")[0];
    return who.split("@")[0];
  }

  // 本文の印を名前に置き換える
  function applyNames() {
    document.querySelectorAll("[data-default-name]").forEach(function (box) {
      // 一度置き換えた箇所
      box.querySelectorAll("span.dn").forEach(function (s) { s.textContent = resolve(s.getAttribute("data-who"), box); });
      // まだ置き換えていない箇所
      var walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
      var targets = [];
      while (walker.nextNode()) {
        if (walker.currentNode.nodeValue.indexOf("##") !== -1) targets.push(walker.currentNode);
      }
      targets.forEach(function (node) {
        var parts = node.nodeValue.split(MARK);
        var frag = document.createDocumentFragment();
        parts.forEach(function (part, i) {
          // split は「地の文, 人, 地の文, 人…」の順に並ぶ
          if (i % 2) {
            var s = document.createElement("span");
            s.className = "dn";
            s.setAttribute("data-who", part);
            s.textContent = resolve(part, box);
            frag.appendChild(s);
            return;
          }
          if (part) frag.appendChild(document.createTextNode(part));
        });
        node.parentNode.replaceChild(frag, node);
      });
    });
  }

  // TEXTS の入力欄
  function setupForm() {
    var input = document.getElementById("dream-name");
    if (!input) return;
    var status = document.getElementById("dream-status");
    var current = document.getElementById("dream-current");
    function show() {
      var n = getName();
      if (current) current.textContent = n ? "現在の名前：" + n : "名前は未設定です（作品ごとの名前で表示されます）";
    }
    input.value = getName();
    show();
    document.getElementById("dream-save").addEventListener("click", function () {
      var v = input.value.trim();
      if (!v) { status.textContent = "名前を入力してください"; return; }
      setName(v);
      status.textContent = "保存しました";
      show();
    });
    document.getElementById("dream-clear").addEventListener("click", function () {
      setName("");
      input.value = "";
      status.textContent = "リセットしました";
      show();
    });
  }

  // 作品の目次にある、夢主ごとの入力欄
  function setupPeople() {
    document.querySelectorAll("[data-people-form]").forEach(function (form) {
      var inputs = form.querySelectorAll("input[data-who]");
      var status = form.querySelector(".people-status");
      function fill() {
        var people = getPeople();
        inputs.forEach(function (i) { i.value = people[i.getAttribute("data-who")] || ""; });
      }
      fill();
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var people = getPeople();
        inputs.forEach(function (i) {
          var v = i.value.trim(), who = i.getAttribute("data-who");
          if (v) people[who] = v; else delete people[who];
        });
        setPeople(people);
        fill();
        applyNames();
        status.textContent = "保存しました";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupForm();
    setupPeople();
    applyNames();
  });
})();

// 年齢確認（age_gate: true の話）
document.addEventListener("DOMContentLoaded", function () {
  var gate = document.querySelector("[data-gate]");
  var body = document.querySelector("[data-gated]");
  if (!gate || !body) return;
  var KEY = "shiu-age-ok";
  function open() {
    gate.hidden = true;
    gate.style.display = "none";
    body.hidden = false;
  }
  try { if (sessionStorage.getItem(KEY) === "1") { open(); return; } } catch (e) {}
  var input = gate.querySelector(".age-gate-input");
  var err = gate.querySelector(".age-gate-error");
  function check() {
    if (input.value.trim().toLowerCase() === "yes") {
      try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
      open();
    } else {
      err.hidden = false;
    }
  }
  gate.querySelector(".age-gate-btn").addEventListener("click", check);
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
});

// 拍手（TOP）：Googleフォームへ送信。中身はフォームの「回答」で読む
document.addEventListener("DOMContentLoaded", function () {
  var box = document.querySelector("[data-clap]");
  if (!box) return;
  var btn = box.querySelector(".clap-btn");
  var msg = box.querySelector(".clap-message");
  var err = box.querySelector(".clap-error");
  btn.addEventListener("click", function () {
    var text = msg.value.trim() || "（拍手のみ）";
    var data = new URLSearchParams();
    data.append(box.getAttribute("data-entry"), text);
    btn.disabled = true;
    err.hidden = true;
    fetch(box.getAttribute("data-action"), { method: "POST", mode: "no-cors", body: data })
      .then(function () {
        msg.value = "";
        setTimeout(function () { btn.disabled = false; }, 3000);
      })
      .catch(function () {
        err.hidden = false;
        btn.disabled = false;
      });
  });
});
