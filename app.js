(function () {
  "use strict";

  var STORAGE_PICKS_KEY = "kvnk_v3_picks_v1";
  var STORAGE_AGE_KEY = "kvnk_v3_age_verified_v1";

  var QUICKVIEW_DATA = {
    "hq-390": {
      title: "HỘP QUÀ VANG KHỞI XUÂN (300K–500K)",
      price: "390.000₫",
      img: "assets/card_set_an_khang.jpg",
      desc: "Nồng độ dưới 15% ABV. Phù hợp đơn hàng quà Tết số lượng lớn của doanh nghiệp trong khung ngân sách 300K – 500K."
    },
    "hq-460": {
      title: "SET VANG ĐỎ & HẠT DINH DƯỠNG",
      price: "460.000₫",
      img: "assets/shelf_gourmet_tea_nuts.jpg",
      desc: "Nồng độ dưới 15% ABV phối cùng hũ hạt dinh dưỡng. Ảnh minh họa studio, cập nhật bộ ảnh thật từ kho sau khi duyệt."
    },
    "hq-620": {
      title: "HỘP QUÀ VANG AN KHANG TÂN NIÊN",
      price: "620.000₫",
      img: "assets/card_set_an_khang.jpg",
      desc: "Nồng độ dưới 15% ABV. Thuộc khung 500K – 700K với hộp quà ép kim sang trọng."
    },
    "hq-850": {
      title: "HỘP GỖ ĐÔI VANG NHẬP PHÚC LỘC",
      price: "850.000₫",
      img: "assets/card_set_thinh_vuong.jpg",
      desc: "Nồng độ dưới 15% ABV. Phân khúc 700K – 1.000K đựng trong hộp gỗ đôi chắc chắn."
    },
    "hq-1450": {
      title: "HỘP DA ĐÔI THỊNH VƯỢNG 2027",
      price: "1.450.000₫",
      img: "assets/card_set_thinh_vuong.jpg",
      desc: "Nồng độ dưới 15% ABV. Phân khúc 1.000K – 2.000K được doanh nghiệp ưu tiên chọn tặng đối tác."
    },
    "hq-1850": {
      title: "BỘ QUÀ VANG Ý & TRÀ HẠT CAO CẤP",
      price: "1.850.000₫",
      img: "assets/hero_b2b_gift_hamper.jpg",
      desc: "Nồng độ dưới 15% ABV kết hợp trà và hạt nhập khẩu trong phân khúc 1.000K – 2.000K."
    },
    "hq-2550": {
      title: "RƯƠNG QUÀ VANG ĐỐI TÁC KIM CƯƠNG",
      price: "2.550.000₫",
      img: "assets/card_set_hoang_gia.jpg",
      desc: "Nồng độ dưới 15% ABV. Phân khúc 2.000K – 3.000K thiết kế rương sang trọng."
    },
    "hq-3650": {
      title: "BỘ SƯU TẬP VANG VIP ĐINH MÙI 2027",
      price: "3.650.000₫",
      img: "assets/card_set_hoang_gia.jpg",
      desc: "Nồng độ dưới 15% ABV. Phân khúc trên 3 triệu dành cho lãnh đạo cấp cao và khách VIP."
    },
    "vx-y1": {
      title: "VANG ĐỎ Ý PUGLIA PRIMITIVO (DƯỚI 15% ABV)",
      price: "Báo giá tận kho",
      img: "assets/shelf_wine_collection.jpg",
      desc: "Vang Ý dưới 15% ABV hương vị tròn đầy, hỗ trợ giá tốt tận kho theo thùng hoặc ghép hộp quà."
    },
    "vx-p1": {
      title: "HỘP QUÀ VANG PHÁP BORDEAUX CỔ ĐIỂN",
      price: "Báo giá tận kho",
      img: "assets/card_set_an_khang.jpg",
      desc: "Vang Pháp dưới 15% ABV dễ biếu tặng đối tác yêu phong cách cổ điển."
    },
    "vx-c1": {
      title: "VANG CHILE RESERVA TIỆC DOANH NGHIỆP",
      price: "Giá sỉ theo thùng",
      img: "assets/card_set_thinh_vuong.jpg",
      desc: "Vang Chile dưới 15% ABV phù hợp tiệc tất niên công ty và quà tặng cuối năm."
    },
    "vx-u1": {
      title: "HỘP QUÀ VANG ÚC SHIRAZ ĐẬM VỊ",
      price: "Báo giá tận kho",
      img: "assets/hero_b2b_gift_hamper.jpg",
      desc: "Vang Úc dưới 15% ABV đóng hộp sang trọng."
    },
    "vx-t1": {
      title: "VANG TÂY BAN NHA TEMPRANILLO",
      price: "Báo giá tận kho",
      img: "assets/shelf_wine_collection.jpg",
      desc: "Vang Tây Ban Nha dưới 15% ABV hương gỗ sồi mượt mà."
    },
    "vx-n1": {
      title: "VANG NỔ & CHAMPAGNE KHAI TIỆC",
      price: "Báo giá tận kho",
      img: "assets/card_set_hoang_gia.jpg",
      desc: "Vang nổ và Champagne dưới 15% ABV tạo không khí lễ hội khai xuân."
    },
    "vx-y2": {
      title: "HỘP DA ĐÔI VANG Ý & PHÁP TÂN NIÊN",
      price: "Báo giá tận kho",
      img: "assets/card_set_thinh_vuong.jpg",
      desc: "Phối hộp da đôi 2 chai vang nhập dưới 15% ABV."
    },
    "vx-c2": {
      title: "BỘ VANG TIỆC DOANH NGHIỆP THEO THÙNG",
      price: "Giá sỉ tận kho",
      img: "assets/card_set_an_khang.jpg",
      desc: "Cung ứng theo thùng cho sự kiện và tất niên doanh nghiệp."
    },
    "gq-1": {
      title: "GIỎ QUÀ SẮC XUÂN — TRÀ & HẠT (0% CỒN)",
      price: "Báo giá B2B",
      img: "assets/shelf_gourmet_tea_nuts.jpg",
      desc: "Sản phẩm 0% cồn — an toàn tặng nhân sự, công đoàn và đối tác."
    },
    "gq-2": {
      title: "HỘP QUÀ BÁNH KẸO & TRÀ NHẬP KHẨU",
      price: "Báo giá B2B",
      img: "assets/card_set_an_khang.jpg",
      desc: "Sản phẩm 0% cồn — đóng gói thanh lịch cho mọi dịp lễ."
    },
    "gq-3": {
      title: "GIỎ QUÀ ĐOÀN VIÊN B2B — SET 01",
      price: "Báo giá B2B",
      img: "assets/hero_b2b_gift_hamper.jpg",
      desc: "Sản phẩm 0% cồn gồm 8 món trà, hạt và bánh nhập khẩu."
    },
    "gq-4": {
      title: "HỘP QUÀ THIẾT KẾ THEO YÊU CẦU",
      price: "Theo ngân sách",
      img: "assets/card_set_thinh_vuong.jpg",
      desc: "Phối riêng thành phần không cồn và in logo doanh nghiệp."
    }
  };

  var picks = [];
  var currentQuickViewId = "";

  function loadPicks() {
    try {
      var raw = window.localStorage.getItem(STORAGE_PICKS_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) picks = parsed;
      }
    } catch (_) {}
  }

  function savePicks() {
    try {
      window.localStorage.setItem(STORAGE_PICKS_KEY, JSON.stringify(picks));
    } catch (_) {}
  }

  function syncPicksUI() {
    var countBadge = document.getElementById("kv3-cart-count");
    if (countBadge) countBadge.textContent = String(picks.length);

    var mobCountBadge = document.getElementById("kv3-mobile-cart-count");
    if (mobCountBadge) mobCountBadge.textContent = String(picks.length);

    var drawerZalo = document.getElementById("kv3-drawer-zalo");
    if (drawerZalo) {
      var baseDrawerUrl = drawerZalo.getAttribute("data-base-url") || drawerZalo.href.split("?")[0];
      drawerZalo.setAttribute("data-base-url", baseDrawerUrl);
      var listText = picks.length > 0
        ? "Chào Kho Vang Nhập Khẩu, tôi cần báo giá các mẫu: " + picks.map(function (p) { return p.name; }).join(", ")
        : "Chào Kho Vang Nhập Khẩu, tôi cần tư vấn báo giá hộp quà Tết 2027.";
      drawerZalo.href = baseDrawerUrl + "?text=" + encodeURIComponent(listText);
    }

    var summaryInput = document.getElementById("kv3-chosen-summary");
    if (summaryInput) {
      summaryInput.value = picks.length > 0
        ? picks.map(function (p) { return p.name; }).join(" | ")
        : "Chưa chọn mẫu cụ thể — cần tư vấn theo 6 khung giá";
    }

    var pickButtons = document.querySelectorAll("[data-pick-id]");
    for (var i = 0; i < pickButtons.length; i++) {
      var btn = pickButtons[i];
      var pid = btn.getAttribute("data-pick-id");
      var isPicked = picks.some(function (p) { return p.id === pid; });
      btn.setAttribute("aria-pressed", isPicked ? "true" : "false");
      if (isPicked) {
        btn.classList.add("is-picked");
        btn.textContent = "Đã chọn ✓";
      } else {
        btn.classList.remove("is-picked");
        btn.textContent = "+ Chọn báo giá";
      }
    }

    renderDrawerList();
  }

  function renderDrawerList() {
    var listEl = document.getElementById("kv3-drawer-list");
    if (!listEl) return;

    while (listEl.firstChild) listEl.removeChild(listEl.firstChild);

    if (picks.length === 0) {
      var emptyMsg = document.createElement("p");
      emptyMsg.className = "nh-why-p";
      emptyMsg.textContent = "Chưa có mẫu nào trong giỏ. Hãy bấm '+ Chọn báo giá' ở các thẻ sản phẩm để gom danh sách.";
      listEl.appendChild(emptyMsg);
      return;
    }

    for (var i = 0; i < picks.length; i++) {
      (function (item) {
        var row = document.createElement("div");
        row.className = "nh-drawer-item";

        var img = document.createElement("img");
        img.className = "nh-drawer-thumb";
        img.src = item.img;
        img.alt = item.name;

        var info = document.createElement("div");
        var title = document.createElement("strong");
        title.textContent = item.name;
        title.style.display = "block";
        title.style.fontSize = "0.88rem";

        var price = document.createElement("span");
        price.textContent = item.price;
        price.className = "nh-prod-price";
        price.style.fontSize = "0.95rem";

        info.appendChild(title);
        info.appendChild(price);

        var rmBtn = document.createElement("button");
        rmBtn.type = "button";
        rmBtn.className = "nh-remove-btn";
        rmBtn.textContent = "Xóa";
        rmBtn.setAttribute("aria-label", "Xóa " + item.name);
        rmBtn.addEventListener("click", function () {
          picks = picks.filter(function (p) { return p.id !== item.id; });
          savePicks();
          syncPicksUI();
        });

        row.appendChild(img);
        row.appendChild(info);
        row.appendChild(rmBtn);
        listEl.appendChild(row);
      })(picks[i]);
    }
  }

  function togglePick(itemObj) {
    var exists = picks.some(function (p) { return p.id === itemObj.id; });
    if (exists) {
      picks = picks.filter(function (p) { return p.id !== itemObj.id; });
    } else {
      picks.push(itemObj);
    }
    savePicks();
    syncPicksUI();
  }

  function bindCatalogFilters() {
    var budgetBtns = document.querySelectorAll("[data-budget-filter]");
    var wineCards = document.querySelectorAll("[data-wine-card]");

    for (var i = 0; i < budgetBtns.length; i++) {
      budgetBtns[i].addEventListener("click", function (ev) {
        var target = ev.currentTarget.getAttribute("data-budget-filter") || "all";
        for (var j = 0; j < budgetBtns.length; j++) {
          var act = budgetBtns[j].getAttribute("data-budget-filter") === target;
          budgetBtns[j].classList.toggle("is-active", act);
          budgetBtns[j].setAttribute("aria-pressed", act ? "true" : "false");
        }
        for (var k = 0; k < wineCards.length; k++) {
          var cardBudget = wineCards[k].getAttribute("data-budget") || "";
          if (target === "all" || cardBudget === target) {
            wineCards[k].removeAttribute("hidden");
          } else {
            wineCards[k].setAttribute("hidden", "hidden");
          }
        }
      });
    }

    var originBtns = document.querySelectorAll("[data-origin-filter]");
    var originCards = document.querySelectorAll("[data-origin-card]");

    for (var m = 0; m < originBtns.length; m++) {
      originBtns[m].addEventListener("click", function (ev) {
        var target = ev.currentTarget.getAttribute("data-origin-filter") || "all";
        for (var j = 0; j < originBtns.length; j++) {
          var act = originBtns[j].getAttribute("data-origin-filter") === target;
          originBtns[j].classList.toggle("is-active", act);
          originBtns[j].setAttribute("aria-pressed", act ? "true" : "false");
        }
        for (var k = 0; k < originCards.length; k++) {
          var originVal = originCards[k].getAttribute("data-origin") || "";
          if (target === "all" || originVal.split(" ").indexOf(target) !== -1) {
            originCards[k].removeAttribute("hidden");
          } else {
            originCards[k].setAttribute("hidden", "hidden");
          }
        }
      });
    }
  }

  function bindPickAndQuickView() {
    var pickBtns = document.querySelectorAll("[data-pick-id]");
    for (var i = 0; i < pickBtns.length; i++) {
      pickBtns[i].addEventListener("click", function (ev) {
        var btn = ev.currentTarget;
        togglePick({
          id: btn.getAttribute("data-pick-id"),
          name: btn.getAttribute("data-pick-name"),
          price: btn.getAttribute("data-pick-price"),
          img: btn.getAttribute("data-pick-img")
        });
      });
    }

    var qvModal = document.getElementById("kv3-qv-modal");
    var qvTitle = document.getElementById("kv3-qv-title");
    var qvPrice = document.getElementById("kv3-qv-price");
    var qvDesc = document.getElementById("kv3-qv-desc");
    var qvImg = document.getElementById("kv3-qv-img");
    var qvPick = document.getElementById("kv3-qv-pick");
    var qvClose = document.getElementById("kv3-qv-close");

    var qvTriggers = document.querySelectorAll("[data-quickview-id]");
    for (var j = 0; j < qvTriggers.length; j++) {
      qvTriggers[j].addEventListener("click", function (ev) {
        var qid = ev.currentTarget.getAttribute("data-quickview-id");
        var data = QUICKVIEW_DATA[qid];
        if (!data || !qvModal) return;
        currentQuickViewId = qid;
        if (qvTitle) qvTitle.textContent = data.title;
        if (qvPrice) qvPrice.textContent = data.price;
        if (qvDesc) qvDesc.textContent = data.desc;
        if (qvImg) {
          qvImg.src = data.img;
          qvImg.alt = data.title;
        }
        qvModal.removeAttribute("hidden");
      });
    }

    if (qvClose && qvModal) {
      qvClose.addEventListener("click", function () {
        qvModal.setAttribute("hidden", "hidden");
      });
    }

    if (qvPick && qvModal) {
      qvPick.addEventListener("click", function () {
        var data = QUICKVIEW_DATA[currentQuickViewId];
        if (data && !picks.some(function (p) { return p.id === currentQuickViewId; })) {
          picks.push({
            id: currentQuickViewId,
            name: data.title,
            price: data.price,
            img: data.img
          });
          savePicks();
          syncPicksUI();
        }
        qvModal.setAttribute("hidden", "hidden");
      });
    }
  }

  function bindDrawerAndModals() {
    var drawer = document.getElementById("kv3-drawer");
    var openBtn = document.getElementById("kv3-open-drawer-btn");
    var openInlineBtn = document.getElementById("kv3-open-drawer-inline");
    var mobCartBtn = document.getElementById("kv3-mob-cart-btn");
    var closeBtn = document.getElementById("kv3-close-drawer-btn");
    var toFormBtn = document.getElementById("kv3-drawer-to-form");

    function openDrawer() {
      if (drawer) drawer.removeAttribute("hidden");
    }

    function closeDrawer() {
      if (drawer) drawer.setAttribute("hidden", "hidden");
    }

    if (openBtn) openBtn.addEventListener("click", openDrawer);
    if (openInlineBtn) openInlineBtn.addEventListener("click", openDrawer);
    if (mobCartBtn) mobCartBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);

    if (toFormBtn) {
      toFormBtn.addEventListener("click", function () {
        closeDrawer();
        var formSec = document.getElementById("nhan-tu-van");
        if (formSec) formSec.scrollIntoView({ behavior: "smooth" });
      });
    }

    var ageModal = document.getElementById("kv3-age-modal");
    var ageOpenBtn = document.getElementById("kv3-open-age-btn");
    var ageYesBtn = document.getElementById("kv3-age-yes");
    var ageNoBtn = document.getElementById("kv3-age-no");

    if (ageOpenBtn && ageModal) {
      ageOpenBtn.addEventListener("click", function () {
        ageModal.removeAttribute("hidden");
      });
    }

    var isLocalHost = (
      window.location.hostname === "127.0.0.1" ||
      window.location.hostname === "localhost" ||
      window.location.hostname === ""
    );
    var skipGate = window.location.search.indexOf("nogate=1") !== -1;
    var forceGate = window.location.search.indexOf("gate=1") !== -1;
    var hasAgeVerified = false;
    try {
      hasAgeVerified = window.localStorage.getItem(STORAGE_AGE_KEY) === "18_plus";
    } catch (_) {}

    if (ageModal && (forceGate || (!isLocalHost && !skipGate && !hasAgeVerified))) {
      ageModal.removeAttribute("hidden");
    }

    if (ageYesBtn && ageModal) {
      ageYesBtn.addEventListener("click", function () {
        try {
          window.localStorage.setItem(STORAGE_AGE_KEY, "18_plus");
        } catch (_) {}
        ageModal.setAttribute("hidden", "hidden");
      });
    }

    if (ageNoBtn && ageModal) {
      ageNoBtn.addEventListener("click", function () {
        ageModal.setAttribute("hidden", "hidden");
        var nonAlc = document.getElementById("gio-qua-doanh-nghiep");
        if (nonAlc) nonAlc.scrollIntoView({ behavior: "smooth" });
      });
    }
  }

  function bindQuoteForm() {
    var form = document.getElementById("kv3-quote-form");
    var clearBtn = document.getElementById("kv3-clear-list");
    var feedback = document.getElementById("kv3-form-feedback");
    var successModal = document.getElementById("kv3-success-modal");
    var successDesc = document.getElementById("kv3-success-desc");
    var successZalo = document.getElementById("kv3-success-zalo");
    var successCopy = document.getElementById("kv3-success-copy");
    var successClose = document.getElementById("kv3-success-close");
    var copyNote = document.getElementById("kv3-copy-note");
    var lastMessage = "";

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        picks = [];
        savePicks();
        syncPicksUI();
        if (feedback) feedback.textContent = "Đã xóa danh sách mẫu đã chọn.";
      });
    }

    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var name = ((document.getElementById("kv3-name") || {}).value || "").trim();
        var phone = ((document.getElementById("kv3-phone") || {}).value || "").trim();
        var company = ((document.getElementById("kv3-company") || {}).value || "").trim();
        var qty = ((document.getElementById("kv3-qty") || {}).value || "").trim();
        var chosen = ((document.getElementById("kv3-chosen-summary") || {}).value || "").trim();

        lastMessage = "Chào Kho Vang Nhập Khẩu, tôi là " + name + " (" + phone + ")" +
          (company ? ", đơn vị: " + company : "") +
          (qty ? ", số lượng: " + qty : "") +
          ". Mẫu quan tâm: " + chosen;

        if (feedback) {
          feedback.textContent = "Đã ghi nhận yêu cầu của " + name + " (" + phone + "). Chuyên viên Kho Vang Nhập Khẩu sẽ liên hệ qua Hotline/Zalo 0973 839 632.";
        }
        if (successDesc) {
          successDesc.textContent = "Cảm ơn " + name + " (" + phone + "). Bấm nút bên dưới để mở Zalo gửi nhanh danh sách tới Hotline 0973 839 632.";
        }
        if (successZalo) {
          var baseSuccessUrl = successZalo.getAttribute("data-base-url") || successZalo.href.split("?")[0];
          successZalo.setAttribute("data-base-url", baseSuccessUrl);
          successZalo.href = baseSuccessUrl + "?text=" + encodeURIComponent(lastMessage);
        }
        if (copyNote) copyNote.textContent = "";
        if (successModal) successModal.removeAttribute("hidden");
      });
    }

    if (successCopy) {
      successCopy.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText && lastMessage) {
          navigator.clipboard.writeText(lastMessage).then(function () {
            if (copyNote) copyNote.textContent = "Đã sao chép nội dung báo giá để dán nhanh vào Zalo.";
          }).catch(function () {
            if (copyNote) copyNote.textContent = lastMessage;
          });
        } else if (copyNote) {
          copyNote.textContent = lastMessage;
        }
      });
    }

    if (successClose && successModal) {
      successClose.addEventListener("click", function () {
        successModal.setAttribute("hidden", "hidden");
      });
    }
  }

  function bindScrollAndReveal() {
    var revealEls = document.querySelectorAll(".kv-reveal");
    if (revealEls.length > 0) {
      document.documentElement.classList.add("kv-reveal-ready");
      var viewH = window.innerHeight || 900;

      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
              entries[i].target.classList.add("is-visible");
              io.unobserve(entries[i].target);
            }
          }
        }, { threshold: 0.06 });

        for (var j = 0; j < revealEls.length; j++) {
          var rect = revealEls[j].getBoundingClientRect();
          if (rect.top < viewH * 1.05) {
            revealEls[j].classList.add("is-visible");
          } else {
            io.observe(revealEls[j]);
          }
        }
      } else {
        for (var k = 0; k < revealEls.length; k++) {
          revealEls[k].classList.add("is-visible");
        }
      }
    }

    var pinnedHead = document.getElementById("kv3-pinned-head");
    var scrollTopBtn = document.getElementById("kv3-scroll-top");
    var scrollRing = document.getElementById("kv3-scroll-ring");
    var mobileBar = document.getElementById("kv3-mobile-bar");
    var navLinks = document.querySelectorAll(".nh-top-link[href^='#']");
    var RING_CIRC = 138.23;

    var spyTargets = [];
    for (var n = 0; n < navLinks.length; n++) {
      var href = navLinks[n].getAttribute("href");
      var secEl = href ? document.querySelector(href) : null;
      if (secEl) {
        spyTargets.push({ link: navLinks[n], el: secEl });
      }
      navLinks[n].addEventListener("click", function (ev) {
        var targetSel = ev.currentTarget.getAttribute("href");
        var targetSec = targetSel ? document.querySelector(targetSel) : null;
        if (!targetSec) return;
        ev.preventDefault();
        var headH = pinnedHead ? pinnedHead.getBoundingClientRect().height : 78;
        var topPos = targetSec.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) - headH - 8;
        window.scrollTo({ top: Math.max(0, topPos), behavior: "smooth" });
      });
    }

    function onScroll() {
      var y = window.scrollY || window.pageYOffset || 0;
      var docEl = document.documentElement;
      var maxScroll = Math.max(1, (docEl.scrollHeight || 1) - (window.innerHeight || 900));
      var ratio = Math.min(1, Math.max(0, y / maxScroll));

      if (pinnedHead) {
        pinnedHead.classList.toggle("is-scrolled", y > 24);
      }
      if (scrollTopBtn) {
        scrollTopBtn.classList.toggle("is-visible", y > 180);
      }
      if (scrollRing) {
        scrollRing.style.strokeDashoffset = (RING_CIRC * (1 - ratio)).toFixed(2);
      }
      if (mobileBar) {
        mobileBar.classList.toggle("is-visible", y > 260);
      }

      if (spyTargets.length > 0) {
        var activeIdx = -1;
        var probeY = y + (pinnedHead ? pinnedHead.getBoundingClientRect().height : 80) + 120;
        for (var s = 0; s < spyTargets.length; s++) {
          var absTop = spyTargets[s].el.getBoundingClientRect().top + y;
          if (probeY >= absTop) {
            activeIdx = s;
          }
        }
        for (var s2 = 0; s2 < spyTargets.length; s2++) {
          spyTargets[s2].link.classList.toggle("is-active", s2 === activeIdx);
        }
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (scrollTopBtn) {
      scrollTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    var hotlineToggle = document.getElementById("kv3-hotline-toggle");
    var hotlinePop = document.getElementById("kv3-hotline-popover");
    var hotlineClose = document.getElementById("kv3-hotline-close");
    var mobHotlineBtn = document.getElementById("kv3-mob-hotline-btn");
    var mobHotlineSheet = document.getElementById("kv3-mobile-hotline-sheet");
    var mobHotlineClose = document.getElementById("kv3-mob-hotline-close");

    function closeHotlines() {
      if (hotlinePop) hotlinePop.setAttribute("hidden", "hidden");
      if (hotlineToggle) hotlineToggle.setAttribute("aria-expanded", "false");
      if (mobHotlineSheet) mobHotlineSheet.setAttribute("hidden", "hidden");
      if (mobHotlineBtn) mobHotlineBtn.setAttribute("aria-expanded", "false");
    }

    if (hotlineToggle && hotlinePop) {
      hotlineToggle.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var isHidden = hotlinePop.hasAttribute("hidden");
        if (isHidden) {
          hotlinePop.removeAttribute("hidden");
          hotlineToggle.setAttribute("aria-expanded", "true");
        } else {
          hotlinePop.setAttribute("hidden", "hidden");
          hotlineToggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    if (hotlineClose) {
      hotlineClose.addEventListener("click", closeHotlines);
    }

    if (mobHotlineBtn && mobHotlineSheet) {
      mobHotlineBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var isHidden = mobHotlineSheet.hasAttribute("hidden");
        if (isHidden) {
          mobHotlineSheet.removeAttribute("hidden");
          mobHotlineBtn.setAttribute("aria-expanded", "true");
        } else {
          mobHotlineSheet.setAttribute("hidden", "hidden");
          mobHotlineBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    if (mobHotlineClose) {
      mobHotlineClose.addEventListener("click", closeHotlines);
    }

    document.addEventListener("click", function (ev) {
      var target = ev.target;
      if (hotlinePop && !hotlinePop.hasAttribute("hidden") && !hotlinePop.contains(target) && target !== hotlineToggle) {
        hotlinePop.setAttribute("hidden", "hidden");
        if (hotlineToggle) hotlineToggle.setAttribute("aria-expanded", "false");
      }
      if (mobHotlineSheet && !mobHotlineSheet.hasAttribute("hidden") && !mobHotlineSheet.contains(target) && target !== mobHotlineBtn) {
        mobHotlineSheet.setAttribute("hidden", "hidden");
        if (mobHotlineBtn) mobHotlineBtn.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") closeHotlines();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    loadPicks();
    syncPicksUI();
    bindCatalogFilters();
    bindPickAndQuickView();
    bindDrawerAndModals();
    bindQuoteForm();
    bindScrollAndReveal();
  });
})();
