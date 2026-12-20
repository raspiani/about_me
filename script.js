(function () {
  "use strict";

  var P = window.PORTFOLIO;
  var root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };

  // Teks antarmuka (bukan isi pribadi) — isi pribadi ada di content.js.
  var UI = {
    id: {
      about: "Tentang", projects: "Proyek pilihan", skills: "Keahlian",
      experience: "Pengalaman", recognition: "Publikasi & penghargaan", navRecognition: "Publikasi",
      pubs: "Publikasi ilmiah", writing: "Artikel & dashboard", awards: "Penghargaan", contact: "Kontak",
      certs: "Lisensi & sertifikasi", navCerts: "Sertifikasi", navProjects: "Proyek",
      allTraining: "Lihat {n} proyek pelatihan & kursus",
      allActivities: "Lihat {n} kegiatan mengajar & kampus", allCerts: "Lihat semua {n} sertifikasi",
      validUntil: "berlaku s.d.", months: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
      backTop: "Kembali ke atas ↑", seeProjects: "Lihat proyek", downloadCv: "Unduh CV",
      view: "Lihat proyek", basedIn: "Berbasis di",
      ribbon: "Isi halaman ini masih contoh — ganti dengan datamu di content.js",
      caption: "Gbr. 1 — Kurva belajar: galat turun seiring pengalaman.",
      train: "latih", val: "validasi", axisX: "pengalaman →", axisY: "galat",
      title: "Portofolio",
    },
    en: {
      about: "About", projects: "Selected projects", skills: "Skills",
      experience: "Experience", recognition: "Publications & awards", navRecognition: "Publications",
      pubs: "Research publications", writing: "Articles & dashboards", awards: "Awards", contact: "Contact",
      certs: "Licenses & certifications", navCerts: "Certifications", navProjects: "Projects",
      allTraining: "See {n} training & course projects",
      allActivities: "See {n} teaching & campus activities", allCerts: "See all {n} certifications",
      validUntil: "valid until", months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      backTop: "Back to top ↑", seeProjects: "See projects", downloadCv: "Download CV",
      view: "View project", basedIn: "Based in",
      ribbon: "This page still holds sample content — replace it with yours in content.js",
      caption: "Fig. 1 — A learning curve: error falls as experience grows.",
      train: "train", val: "validation", axisX: "experience →", axisY: "error",
      title: "Portfolio",
    },
  };

  var lang = "id";
  try {
    lang = localStorage.getItem("lang") ||
      ((navigator.language || "id").toLowerCase().indexOf("id") === 0 ? "id" : "en");
  } catch (e) {}

  function L(v) { return v && typeof v === "object" ? (v[lang] || v.id || "") : v; }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function ext(url) {
    return /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "";
  }

  function render() {
    var t = UI[lang];
    root.lang = lang;
    document.title = P.name + " — " + L(P.role);

    function when(d) {
      if (!d) return "";
      var p = d.split("-");
      return p[1] ? t.months[+p[1] - 1] + " " + p[0] : p[0];
    }

    document.querySelectorAll("[data-t]").forEach(function (el) {
      el.textContent = t[el.dataset.t];
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });

    var ribbon = $("ribbon");
    ribbon.hidden = !P.isPlaceholder;
    ribbon.textContent = t.ribbon;

    $("brand").textContent = P.name;
    $("navLinks").innerHTML = ["about", "projects", "skills", "experience", "recognition", "certs", "contact"]
      .map(function (k) {
        return '<a href="#' + k + '">' + ({ projects: t.navProjects, recognition: t.navRecognition, certs: t.navCerts }[k] || t[k]) + "</a>";
      }).join("");

    // Hero
    $("heroEyebrow").innerHTML =
      '<span class="dot"></span>' +
      [P.available, P.role, P.location].filter(Boolean).map(function (x) { return esc(L(x)); })
        .join('<span class="sep">/</span>');
    $("heroHeadline").innerHTML = L(P.hero.headline); // boleh berisi <em>
    $("heroIntro").textContent = L(P.hero.intro);
    $("heroCta").innerHTML =
      '<a class="btn btn--solid" href="#projects">' + t.seeProjects + "</a>" +
      (P.cvUrl ? '<a class="btn" href="' + esc(P.cvUrl) + '"' + ext(P.cvUrl) + ">" + t.downloadCv + "</a>" : "") +
      '<a class="btn" href="#contact">' + t.contact + "</a>";
    $("stats").innerHTML = P.stats.map(function (s) {
      return "<div><dt>" + esc(L(s.label)) + "</dt><dd>" + esc(s.value) + "</dd></div>";
    }).join("");
    $("chartCaption").textContent = t.caption;
    drawChart(t);

    // Tentang
    $("aboutText").innerHTML = P.about.paragraphs.map(function (p) {
      return "<p>" + esc(L(p)) + "</p>";
    }).join("");
    var photo = $("aboutPhoto");
    photo.hidden = !P.photo;
    if (P.photo) { photo.src = P.photo; photo.alt = (lang === "id" ? "Foto " : "Photo of ") + P.name; }
    $("aboutFacts").innerHTML =
      P.about.facts.map(function (f) {
        var v = Array.isArray(f.v)
          ? f.v.map(function (x) { return "<span>" + esc(L(x)) + "</span>"; }).join("")
          : esc(L(f.v));
        return "<div><dt>" + esc(L(f.k)) + "</dt><dd>" + v + "</dd></div>";
      }).join("") +
      "<div><dt>" + t.basedIn + "</dt><dd>" + esc(L(P.location)) + "</dd></div>";

    // Proyek
    $("projectList").innerHTML = P.projects.map(function (p, i) {
      var title = esc(L(p.title));
      var head = p.url
        ? '<a href="' + esc(p.url) + '"' + ext(p.url) + ' aria-label="' + t.view + ": " + title + '">' +
            title + '<span class="arrow" aria-hidden="true">↗</span></a>'
        : title;
      return '<li class="project reveal' + (p.metric ? "" : " project--plain") + '">' +
        '<span class="project__idx">' + String(i + 1).padStart(2, "0") + "</span>" +
        '<div class="project__main">' +
          "<h3>" + head + "</h3>" +
          "<p>" + esc(L(p.summary)) + "</p>" +
          '<ul class="tags">' + p.tags.map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("") +
            (p.year ? '<li class="tags__year">' + esc(p.year) + "</li>" : "") + "</ul>" +
        "</div>" +
        (p.metric
          ? '<div class="project__metric"><strong>' + esc(L(p.metric.value)) + "</strong><span>" +
              esc(L(p.metric.label)) + "</span></div>"
          : "") +
      "</li>";
    }).join("");

    // Proyek pelatihan & kursus
    var training = P.trainingProjects || [], nTrain = 0;
    $("trainGroups").innerHTML = training.map(function (g) {
      nTrain += g.items.length;
      return '<div class="certgroup"><h3>' + esc(L(g.group)) + ' <span class="count">' + g.items.length + "</span></h3><ul>" +
        g.items.map(function (p) {
          return "<li><span>" + esc(L(p.name)) +
            (p.note ? ' <span class="note">' + esc(L(p.note)) + "</span>" : "") +
            '</span><span class="muted">' + when(p.date) + "</span></li>";
        }).join("") + "</ul></div>";
    }).join("");
    $("trainAllLabel").textContent = t.allTraining.replace("{n}", nTrain);
    $("trainAll").hidden = !nTrain;

    // Keahlian
    $("skillList").innerHTML = P.skills.map(function (s) {
      return '<div class="reveal"><dt>' + esc(L(s.group)) + "</dt><dd>" +
        s.items.map(function (x) { return "<span>" + esc(L(x)) + "</span>"; }).join("") +
        "</dd></div>";
    }).join("");

    // Pengalaman
    $("timeline").innerHTML = P.experience.map(function (g) {
      return '<h3 class="sub">' + esc(L(g.group)) + '</h3><ol class="timeline">' +
        g.items.map(function (e) {
          return '<li class="reveal"><span class="timeline__when">' + esc(L(e.period)) + "</span>" +
            "<div><h4>" + esc(L(e.title)) + ' <span class="org">· ' + esc(L(e.org)) + "</span></h4>" +
            (e.desc ? "<p>" + esc(L(e.desc)) + "</p>" : "") +
            (e.roles ? '<ul class="roles">' + e.roles.map(function (r) {
              return "<li><h5>" + esc(L(r.name)) + ' <span class="roles__when">' + esc(L(r.period)) + "</span></h5>" +
                (r.desc ? "<p>" + esc(L(r.desc)) + "</p>" : "") + "</li>";
            }).join("") + "</ul>" : "") +
            "</div></li>";
        }).join("") + "</ol>";
    }).join("");

    // Publikasi & penghargaan
    function rows(items, main, side) {
      return (items || []).map(function (c) {
        var text = esc(L(main(c)));
        if (c.url) {
          text = '<a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + text +
            '<span class="ext" aria-hidden="true">↗</span></a>';
        }
        return '<li class="reveal"><span>' + text + '</span><span class="muted">' +
          side(c).filter(Boolean).map(function (x) { return esc(L(x)); }).join(" · ") + "</span></li>";
      }).join("");
    }
    $("pubList").innerHTML = rows(P.publications,
      function (c) { return c.title; }, function (c) { return [c.venue, c.year]; });
    $("writingList").innerHTML = rows(P.writing,
      function (c) { return c.title; }, function (c) { return [c.venue, when(c.date)]; });
    $("writingHead").hidden = $("writingList").hidden = !(P.writing || []).length;
    $("awardList").innerHTML = rows(P.awards,
      function (c) { return c.name; }, function (c) { return [c.issuer, c.year]; });

    var acts = P.activities || [];
    $("actList").innerHTML = rows(acts,
      function (c) { return c.name; }, function (c) { return [c.issuer, c.year]; });
    $("actAllLabel").textContent = t.allActivities.replace("{n}", acts.length);
    $("actAll").hidden = !acts.length;

    // Lisensi & sertifikasi (data di certifications.js)
    var certs = window.CERTIFICATIONS || [];
    function certName(c) {
      return c.url
        ? '<a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.name) +
            '<span class="ext" aria-hidden="true">↗</span></a>'
        : esc(c.name);
    }
    $("certFeatured").innerHTML = certs.filter(function (c) { return c.featured; }).map(function (c) {
      return '<li class="reveal"><span>' + certName(c) + '</span><span class="muted">' + esc(c.issuer) +
        " · " + when(c.date) + (c.expires ? " (" + t.validUntil + " " + when(c.expires) + ")" : "") +
        "</span></li>";
    }).join("");
    var groups = [], byIssuer = {};
    certs.forEach(function (c) {
      if (!byIssuer[c.issuer]) { byIssuer[c.issuer] = []; groups.push(c.issuer); }
      byIssuer[c.issuer].push(c);
    });
    groups.sort(function (a, b) { return byIssuer[b].length - byIssuer[a].length; });
    $("certGroups").innerHTML = groups.map(function (g) {
      return '<div class="certgroup"><h3>' + esc(g) + ' <span class="count">' + byIssuer[g].length + "</span></h3><ul>" +
        byIssuer[g].map(function (c) {
          return "<li><span>" + certName(c) + '</span><span class="muted">' + when(c.date) + "</span></li>";
        }).join("") + "</ul></div>";
    }).join("");
    $("certAllLabel").textContent = t.allCerts.replace("{n}", certs.length);
    $("certAll").hidden = !certs.length;

    // Kontak
    $("contactHeadline").textContent = L(P.contact.headline);
    $("contactText").textContent = L(P.contact.text);
    var mail = $("contactMail");
    mail.href = "mailto:" + P.email;
    mail.innerHTML = esc(P.email) + '<span class="arrow" aria-hidden="true">→</span>';
    $("socials").innerHTML = P.links.map(function (l) {
      return '<li><a href="' + esc(l.url) + '"' + ext(l.url) + ">" + esc(l.label) + " ↗</a></li>";
    }).join("");
    $("footLeft").textContent = "© " + new Date().getFullYear() + " " + P.name;

    observe();
  }

  /* --- Ilustrasi hero: kurva belajar (dekoratif) --------------------------- */
  function drawChart(t) {
    var W = 440, H = 320, m = { l: 34, r: 16, t: 18, b: 34 };
    var iw = W - m.l - m.r, ih = H - m.t - m.b;
    var seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; }
    function X(v) { return m.l + v * iw; }
    function Y(v) { return m.t + (1 - v) * ih; }

    var n = 34, train = [], val = [], dots = "";
    for (var i = 0; i < n; i++) {
      var x = i / (n - 1);
      var a = 0.08 + 0.82 * Math.exp(-4.2 * x);
      var b = 0.2 + 0.72 * Math.exp(-3.4 * x);
      train.push([X(x), Y(a)]);
      val.push([X(x), Y(b)]);
      var y = b + rnd() * 0.09 * (1.2 - x);
      dots += '<circle cx="' + X(x).toFixed(1) + '" cy="' + Y(y).toFixed(1) + '" r="2.2"/>';
    }
    function path(pts) {
      return pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("");
    }
    var grid = "";
    for (var g = 1; g <= 3; g++) {
      grid += '<line x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(g / 4) + '" y2="' + Y(g / 4) + '"/>';
    }
    var tEnd = train[n - 1], vEnd = val[n - 1];
    $("chart").innerHTML =
      '<g class="c-grid">' + grid + "</g>" +
      '<path class="c-axis" d="M' + m.l + " " + m.t + "V" + (H - m.b) + "H" + (W - m.r) + '"/>' +
      '<g class="c-dots">' + dots + "</g>" +
      '<path class="c-val" pathLength="1" d="' + path(val) + '"/>' +
      '<path class="c-train" pathLength="1" d="' + path(train) + '"/>' +
      '<text class="c-lab c-lab--accent" x="' + (tEnd[0] - 4) + '" y="' + (tEnd[1] + 16) + '" text-anchor="end">' + t.train + "</text>" +
      '<text class="c-lab" x="' + (vEnd[0] - 4) + '" y="' + (vEnd[1] - 9) + '" text-anchor="end">' + t.val + "</text>" +
      '<text class="c-lab" x="' + (W - m.r) + '" y="' + (H - 10) + '" text-anchor="end">' + t.axisX + "</text>" +
      '<text class="c-lab" x="' + m.l + '" y="' + (m.t - 6) + '">' + t.axisY + "</text>";
  }

  /* --- Animasi muncul saat digulir ---------------------------------------- */
  var io = null;
  function observe() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    if (io) io.disconnect();
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* --- Kontrol ------------------------------------------------------------ */
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.dataset.lang;
      try { localStorage.setItem("lang", lang); } catch (e) {}
      render();
    });
  });

  $("themeBtn").addEventListener("click", function () {
    var dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  render();
})();
