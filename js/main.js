/* NIZAMAK - landing page interactions */
(function () {
  "use strict";

  /* ---------------- Data ---------------- */
  var BEFORE = [
    "ورق", "Excel", "رسائل واتساب", "حسابات منفصلة", "بيانات ضايعة", "متابعة يدوية"
  ];
  var AFTER = [
    "نظام واحد", "بيانات مركزية", "تقارير لحظية", "صلاحيات مستخدمين", "Automation", "Dashboard"
  ];

  var SERVICES = [
    { t: "ERP", d: "إدارة متكاملة لكل عمليات شركتك.", i: "svg1" },
    { t: "POS", d: "نقطة بيع سريعة وسهلة ومتكاملة.", i: "svg2" },
    { t: "Inventory", d: "تحكم كامل في المخزون والحركة والأصناف.", i: "svg3" },
    { t: "Accounting", d: "تابع الإيرادات والمصروفات والحسابات.", i: "svg4" },
    { t: "HR", d: "إدارة الموظفين والحضور والمرتبات.", i: "svg5" },
    { t: "CRM", d: "إدارة العملاء والمبيعات والمتابعة.", i: "svg6" },
    { t: "Business Automation", d: "حوّل العمليات اليدوية إلى عمليات ذكية.", i: "svg7" },
    { t: "Web & Mobile Apps", d: "مواقع وتطبيقات مصممة خصيصًا لفكرتك.", i: "svg8" },
    { t: "Custom Software", d: "لو احتياجك مش موجود... نبنيه من الصفر.", i: "svg9" }
  ];

  var INDUSTRIES = [
    { e: "🏪", t: "المحلات", m: ["POS", "الأصناف والمنتجات", "المخزون", "العملاء", "المبيعات", "التقارير"] },
    { e: "🏭", t: "المصانع", m: ["الإنتاج", "المواد الخام", "المخزون", "المشتريات", "المبيعات", "الحسابات"] },
    { e: "🍽️", t: "المطاعم", m: ["POS", "الأوردرات", "المطبخ", "المخزون", "التقارير"] },
    { e: "🏢", t: "الشركات", m: ["ERP", "HR", "الحسابات", "CRM", "العمليات", "التقارير"] },
    { e: "🏥", t: "العيادات", m: ["المواعيد", "ملفات المرضى", "الكشوفات", "الفواتير", "التقارير"] },
    { e: "📦", t: "المخازن والتوزيع", m: ["المخزون", "الحركة", "الشحن والتوزيع", "المشتريات", "التقارير"] },
    { e: "🚚", t: "النقل والخدمات", m: ["الطلبات", "الأسطول", "الجداول", "الفواتير", "التقارير"] },
    { e: "🛒", t: "التجارة", m: ["المنتجات", "الطلبات", "المخزون", "العملاء", "التقارير"] },
    { e: "⚙️", t: "أي نشاط آخر", m: ["فهم شغلك", "تحديد الاحتياج", "تصميم مخصوص", "تطوير", "تشغيل ودعم"] }
  ];

  var BAD = ["خصائص مش محتاجها", "قوالب محدودة على شغلك", "تعقيد زيادة عن اللزوم", "عمليات مفروضة عليك"];
  var GOOD = ["شغلك إنت", "شاشاتك إنت", "صلاحياتك إنت", "تقاريرك إنت", "قواعد بيزنسك", "ربطك وتكاملاتك"];

  var ERP_MODULES = ["Sales", "Purchasing", "Inventory", "Accounting", "HR", "CRM", "Production", "Reports", "Users & Permissions"];

  var DEMO_TABS = [
    { id: "dashboard", t: "Dashboard", label: "مبيعات اليوم", m: "12,480" },
    { id: "sales", t: "Sales", label: "فاتورة اليوم", m: "386" },
    { id: "inventory", t: "Inventory", label: "صنف متاح", m: "1,240" },
    { id: "accounting", t: "Accounting", label: "إيراد الشهر", m: "98,500" },
    { id: "hr", t: "HR", label: "موظف", m: "42" },
    { id: "reports", t: "Reports", label: "تقرير جاهز", m: "18" },
    { id: "pos", t: "POS", label: "بيع في الساعة", m: "58" }
  ];

  var PROCESS = [
    { t: "نفهم شغلك", d: "نجلس معاك ونفهم طبيعة نشاطك وشغلك اليومي." },
    { t: "نحدد احتياجاتك", d: "نحدد بالظبط محتاج إيه النظام ينجز." },
    { t: "نصمم النظام", d: "نصمم الشكل والواجهات على مقاس شغلك." },
    { t: "نطور ونختبر", d: "نبني النظام ونجربه عشان يشتغل صح." },
    { t: "نسلمك وندعمك", d: "نسلمك نظامك ونفضل معاك بعد التشغيل." }
  ];

  var WHY = [
    { t: "100% Custom", d: "كل تفصيلة معمولة على حسب احتياجك.", i: "svg1" },
    { t: "Built From Scratch", d: "مش قالب جاهز متغير الألوان.", i: "svg2" },
    { t: "Scalable", d: "ابدأ صغير وكبر النظام معاك.", i: "svg3" },
    { t: "Easy To Use", d: "واجهة بسيطة للموظف وصاحب البيزنس.", i: "svg4" },
    { t: "Technical Support", d: "إحنا معاك بعد التسليم.", i: "svg5" },
    { t: "Business Focused", d: "بنبدأ من مشكلة شغلك قبل ما نبدأ الكود.", i: "svg6" }
  ];

  var IDEAS = [
    { e: "🏭", t: "نظام إدارة مصنع", d: "إنتاج، مواد خام، مخزون ومحاسبة في نظام واحد." },
    { e: "🍽️", t: "نظام إدارة مطعم", d: "من الـ POS لحد المطبخ والمخزون والتقارير." },
    { e: "🛒", t: "نظام POS ومخازن", d: "بيع سريع مع متابعة كاملة لحد المخزون." },
    { e: "🏢", t: "نظام ERP لشركة", d: "كل أقسام الشركة على منصة إدارة واحدة." },
    { e: "🏥", t: "نظام إدارة عيادة", d: "مواعيد، ملفات مرضى، كشوفات وفواتير." },
    { e: "🤝", t: "نظام CRM", d: "إدارة عملاءك ومتابعة المبيعات بدقة." }
  ];

  var FAQS = [
    { q: "هل البرنامج بيتعمل مخصوص لنشاطي؟", a: "أكيد. ده أساس شغلنا — بنصمم ونطور البرنامج كله على حسب طبيعة نشاطك وشغلك." },
    { q: "هل ممكن أبدأ ببرنامج صغير وأطوره بعدين؟", a: "نعم، بنصمم النظام من البداية قابل للتطوير، تقدر تبدأ بالإحتياج الأساسي وتضيف لاحقًا." },
    { q: "هل لازم أدفع اشتراك شهري؟", a: "لا، مفيش اشتراك شهري إجباري. بتشتري نظامك وتكون مالك له." },
    { q: "هل بتعملوا ERP كامل؟", a: "نعم، بنبني ERP متكامل يشمل المبيعات والمشتريات والمخزون والحسابات والموارد البشرية وغيرها." },
    { q: "هل البرنامج يشتغل Offline؟", a: "حسب طبيعة المشروع، يمكن تنفيذ أنظمة تعمل محليًا أو عبر الإنترنت." },
    { q: "هل ممكن أربط النظام بأجهزة أو خدمات أخرى؟", a: "نعم، بننفذ تكاملات مع أجهزة البيع والطابعات والحسابات والخدمات الخارجية حسب احتياجك." },
    { q: "هل توفرون دعم فني؟", a: "نعم، بنوفر دعم فني ومتابعة بعد تسليم النظام." },
    { q: "هل يمكن إضافة خصائص جديدة مستقبلًا؟", a: "بالطبع، النظام قابل للتوسعة وإضافة ميزات جديدة وقت ما تحتاج." },
    { q: "هل بتعملوا تطبيق موبايل وموقع مع النظام؟", a: "نعم، بنعمل مواقع وتطبيقات موبايل مكملة للنظام على حسب احتياجك." }
  ];

  /* Small inline SVG icons */
  var SVGS = {
    svg1: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/></svg>',
    svg2: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v8m0-4 2-2M12 7l-2-2"/><path d="M12 3a4 4 0 0 0-4 4v5a4 4 0 0 0 8 0V7a4 4 0 0 0-4-4z"/></svg>',
    svg3: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    svg4: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    svg5: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    svg6: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96 12 12.01l8.73-5.05M12 22.08V12"/></svg>',
    svg7: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M19.1 4.9l-2.8 2.8M7.7 16.3l-2.8 2.8"/></svg>',
    svg8: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    svg9: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 14l3-4 3 3 5-7"/></svg>'
  };

  function $$(sel, ctx) { return (ctx || document).querySelector(sel); }
  function wait(sel, fn, tries) {
    var n = tries || 0;
    var el = $$(sel);
    if (el) { fn(el); return; }
    if (n > 40) return;
    setTimeout(function () { wait(sel, fn, n + 1); }, 50);
  }

  /* ---------------- Render: Services ---------------- */
  wait("#servicesGrid", function (grid) {
    grid.innerHTML = SERVICES.map(function (s) {
      return '<div class="svc-card reveal"><span class="svc-ic">' + SVGS[s.i] + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p><span class="svc-more">اعرف أكتر ‹</span></div>';
    }).join("");
    bindReveal(grid);
  });

  /* ---------------- Render: Solutions / Industries ---------------- */
  wait("#indTabs", function (tabs) {
    tabs.innerHTML = INDUSTRIES.map(function (ind, i) {
      return '<button class="ind-tab' + (i === 0 ? " is-active" : "") + '" data-i="' + i + '" role="tab" aria-selected="' + (i === 0) + '"><span>' + ind.e + '</span> ' + ind.t + '</button>';
    }).join("");
    renderIndPanel(0);
    tabs.addEventListener("click", function (e) {
      var t = e.target.closest(".ind-tab");
      if (!t) return;
      tabs.querySelectorAll(".ind-tab").forEach(function (b) { b.classList.remove("is-active"); b.setAttribute("aria-selected", "false"); });
      t.classList.add("is-active"); t.setAttribute("aria-selected", "true");
      renderIndPanel(parseInt(t.dataset.i, 10));
    });
  });

  function renderIndPanel(i) {
    var panel = $$("#indPanel");
    if (!panel) return;
    var ind = INDUSTRIES[i];
    var line = ind.m.map(function (m, k) {
      return '<span>' + m + '</span>' + (k < ind.m.length - 1 ? '<i>←</i>' : "");
    }).join("");
    panel.innerHTML = '<div class="panel-head"><h3>' + ind.e + ' ' + ind.t + '</h3><span class="panel-tag">مخصّص ليك</span></div><div class="mod-line">' + line + '</div>';
  }

  /* ---------------- Render: Customization compare ---------------- */
  wait("#badList", function (el) {
    el.innerHTML = BAD.map(function (x) { return '<li><span class="m"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M18 6 6 18M6 6l12 12"/></svg></span>' + x + '</li>'; }).join("");
  });
  wait("#goodList", function (el) {
    el.innerHTML = GOOD.map(function (x) { return '<li><span class="m"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M20 6 9 17l-5-5"/></svg></span>' + x + '</li>'; }).join("");
  });

  /* ---------------- Render: ERP chips ---------------- */
  wait("#erpChips", function (el) {
    el.innerHTML = ERP_MODULES.map(function (m) { return '<span>' + m + '</span>'; }).join("");
  });

  /* ---------------- Render: Demo ---------------- */
  wait("#demoTabs", function (tabs) {
    tabs.innerHTML = DEMO_TABS.map(function (d, i) {
      return '<button class="demo-tab' + (i === 0 ? " is-active" : "") + '" data-d="' + d.id + '">' + d.t + '</button>';
    }).join("");
    renderDemo(DEMO_TABS[0]);
    tabs.addEventListener("click", function (e) {
      var t = e.target.closest(".demo-tab");
      if (!t) return;
      tabs.querySelectorAll(".demo-tab").forEach(function (b) { b.classList.remove("is-active"); });
      t.classList.add("is-active");
      var d = DEMO_TABS.filter(function (x) { return x.id === t.dataset.d; })[0];
      renderDemo(d);
    });
  });

  function renderDemo(d) {
    var win = $$("#demoWindow");
    if (!win) return;
    var bars = [86, 64, 92, 71, 55, 78, 63, 40]
      .map(function (w, k) { return '<div class="dbar"><div class="track"><i data-w="' + w + '" style="transition-delay:' + (k * 40) + 'ms"></i></div><span class="lbl">' + w + '%</span></div>'; })
      .join("");
    win.innerHTML =
      '<div class="demo-frame-top"><i></i><i></i><i></i><span class="mono">' + d.id + '</span></div>' +
      '<div class="demo-body">' +
        '<div class="demo-grid">' +
          '<div>' +
            '<div class="demo-metric"><span>' + d.label + '</span><strong>' + d.m + '</strong></div>' +
            '<div class="demo-twin"><div class="demo-mini"><span class="muted">▲</span><b class="green">+12%</b></div><div class="demo-mini"><span class="muted">▼</span><b>+3%</b></div></div>' +
          '</div>' +
          '<div class="demo-progress"><h4>' + d.t + '</h4>' + bars + '</div>' +
        '</div>' +
        '<p class="demo-note">ده شكل من شاشات أنظمة بنبنيها — تعديل كامل على مقاس شغلك.</p>' +
      '</div>';
    /* animate bars */
    win.querySelectorAll(".track i").forEach(function (bar) {
      var w = bar.getAttribute("data-w");
      requestAnimationFrame(function () { bar.style.width = w + "%"; });
    });
  }

  /* ---------------- Render: Process ---------------- */
  wait("#processGrid", function (el) {
    el.innerHTML = PROCESS.map(function (s, i) {
      return '<div class="step reveal"><span class="step-num">' + String(i + 1).padStart(2, "0") + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p></div>';
    }).join("");
    bindReveal(el);
  });

  /* ---------------- Render: Why ---------------- */
  wait("#whyGrid", function (el) {
    el.innerHTML = WHY.map(function (w) {
      return '<div class="why-card reveal"><span class="why-ic">' + SVGS[w.i] + '</span><div><h3>' + w.t + '</h3><p>' + w.d + '</p></div></div>';
    }).join("");
    bindReveal(el);
  });

  /* ---------------- Render: Ideas ---------------- */
  wait("#ideasGrid", function (el) {
    el.innerHTML = IDEAS.map(function (x) {
      return '<div class="idea-card2 reveal"><span class="idea-emoji">' + x.e + '</span><h3>' + x.t + '</h3><p>' + x.d + '</p><span class="badge">مثال</span></div>';
    }).join("");
    bindReveal(el);
  });

  /* ---------------- Render: FAQ ---------------- */
  wait("#faqList", function (el) {
    el.innerHTML = FAQS.map(function (f, i) {
      return '<div class="faq-item' + (i === 0 ? " open" : "") + '">' +
        '<button class="faq-q" aria-expanded="' + (i === 0) + '">' +
          '<h4>' + f.q + '</h4><span class="faq-icon"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></span>' +
        '</button>' +
        '<div class="faq-a"><p>' + f.a + '</p></div>' +
      '</div>';
    }).join("");

    el.querySelectorAll(".faq-item").forEach(function (item, i) {
      var ans = item.querySelector(".faq-a");
      var btn = item.querySelector(".faq-q");
      if (i === 0) { ans.style.maxHeight = ans.scrollHeight + "px"; }
      btn.addEventListener("click", function () {
        var isOpen = item.classList.contains("open");
        el.querySelectorAll(".faq-item").forEach(function (other) {
          other.classList.remove("open");
          other.querySelector(".faq-a").style.maxHeight = "0";
          other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("open");
          ans.style.maxHeight = ans.scrollHeight + "px";
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  });

  /* ---------------- Before/After toggle ---------------- */
  wait("#ideaGrid", function (grid) {
    function render(state) {
      var list = state === "after" ? AFTER : BEFORE;
      grid.classList.toggle("after", state === "after");
      grid.innerHTML = list.map(function (x) {
        return '<div class="idea-chip"><span class="' + (state === "after" ? "ck" : "x") + '">' +
          (state === "after" ? '<svg viewBox="0 0 24 24" style="width:14px;height:14px" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M20 6 9 17l-5-5"/></svg>' : '<svg viewBox="0 0 24 24" style="width:14px;height:14px" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M18 6 6 18M6 6l12 12"/></svg>') +
          '</span>' + x + '</div>';
      }).join("");
    }
    render("before");

    var label = $$("[data-idea-label]");
    var toggles = document.querySelectorAll(".toggle-btn");
    toggles.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var st = btn.dataset.state;
        toggles.forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        if (st === "after") btn.classList.add("after-mode"); else btn.classList.remove("after-mode");
        render(st);
        label.textContent = st === "after" ? "بعد نظامك" : "قبل نظامك";
        label.classList.toggle("is-after", st === "after");
        toggles.forEach(function (b) { b.setAttribute("aria-selected", b === btn ? "true" : "false"); });
      });
    });
  });

  /* ---------------- Header scroll ---------------- */
  function onScroll() {
    $$(".header").classList.toggle("scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- Mobile nav ---------------- */
  wait("#navToggle", function (toggle) {
    var links = $$("#navLinks");
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.classList.toggle("active", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.classList.remove("active");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  });

  /* ---------------- Counters ---------------- */
  function animateCounters(root) {
    var els = (root || document).querySelectorAll("[data-count]");
    els.forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      var dur = 1200, start = null;
      function fmt(n) { return n.toLocaleString("en-US"); }
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }
  wait(".hero", function (hero) {
    if (hero.getBoundingClientRect().top < window.innerHeight) animateCounters(hero);
  });

  /* ---------------- Reveal on scroll ---------------- */
  function bindReveal(scope) {
    var els = (scope || document).querySelectorAll(".reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }
  bindReveal(document);
})();
