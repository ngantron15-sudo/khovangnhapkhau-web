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
  var lastSubmittedMessage = "";
  var formIdempotencyKey = "";
  var toastTimer = null;

  function makeIdempotencyKey(prefix) {
    return (prefix || "kvnk") + "_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 10);
  }

  function normalizePickItem(raw) {
    var qtyNum = Number(raw && raw.qty);
    var safeQty = Number.isFinite(qtyNum) && qtyNum >= 1 ? Math.min(999, Math.round(qtyNum)) : 1;
    return {
      id: String((raw && raw.id) || ""),
      name: String((raw && raw.name) || ""),
      price: String((raw && raw.price) || ""),
      img: String((raw && raw.img) || ""),
      qty: safeQty
    };
  }

  function loadPicks() {
    try {
      var raw = window.localStorage.getItem(STORAGE_PICKS_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          picks = parsed.filter(function (it) { return it && it.id; }).map(normalizePickItem);
        }
      }
    } catch (_) {}
  }

  function savePicks() {
    formIdempotencyKey = "";
    try {
      window.localStorage.setItem(STORAGE_PICKS_KEY, JSON.stringify(picks));
    } catch (_) {}
  }

  function getTotalPickQty() {
    var total = 0;
    for (var i = 0; i < picks.length; i += 1) {
      total += picks[i].qty || 1;
    }
    return total;
  }

  function buildItemsSummaryText() {
    if (picks.length === 0) {
      return "Chưa chọn mẫu cụ thể — cần tư vấn theo 6 khung giá";
    }
    return picks.map(function (p) {
      return p.name + (p.price ? " (" + p.price + ")" : "") + " x" + (p.qty || 1);
    }).join(" | ");
  }

  function buildOmnichannelText(quoteCode) {
    var name = ((document.getElementById("kv3-name") || {}).value || "").trim();
    var phone = ((document.getElementById("kv3-phone") || {}).value || "").trim();
    var company = ((document.getElementById("kv3-company") || {}).value || "").trim();
    var qty = ((document.getElementById("kv3-qty") || {}).value || "").trim();
    var chosen = ((document.getElementById("kv3-chosen-summary") || {}).value || "").trim() || buildItemsSummaryText();
    var parts = ["Chào Kho Vang Nhập Khẩu"];
    if (quoteCode) parts.push("[Mã: " + quoteCode + "]");
    if (name || phone) {
      parts.push("tôi là " + (name || "Khách hàng") + (phone ? " (" + phone + ")" : ""));
    } else {
      parts.push("tôi cần tư vấn báo giá quà Tết 2027");
    }
    if (company) parts.push("đơn vị: " + company);
    if (qty) parts.push("số lượng dự kiến: " + qty);
    if (picks.length > 0) {
      parts.push("danh sách mẫu (" + getTotalPickQty() + " hộp/giỏ): " + chosen);
    } else {
      parts.push("nhu cầu: " + chosen);
    }
    return parts.join(", ") + ".";
  }

  function showToast(msg) {
    var toastEl = document.getElementById("kv3-toast");
    if (!toastEl || !msg) return;
    toastEl.textContent = msg;
    toastEl.removeAttribute("hidden");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.setAttribute("hidden", "hidden");
    }, 3600);
  }

  function copyTextSafe(text, onDone) {
    var val = String(text || "");
    if (!val) {
      if (onDone) onDone(false);
      return;
    }
    function legacyCopy() {
      var ok = false;
      try {
        var ta = document.createElement("textarea");
        ta.value = val;
        ta.setAttribute("readonly", "readonly");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch (_) {
        ok = false;
      }
      if (onDone) onDone(ok);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(function () {
        if (onDone) onDone(true);
      }).catch(function () {
        legacyCopy();
      });
    } else {
      legacyCopy();
    }
  }

  function syncPicksUI() {
    var totalQty = getTotalPickQty();
    var countBadge = document.getElementById("kv3-cart-count");
    if (countBadge) countBadge.textContent = String(totalQty);

    var mobCountBadge = document.getElementById("kv3-mobile-cart-count");
    if (mobCountBadge) mobCountBadge.textContent = String(totalQty);

    var summaryInput = document.getElementById("kv3-chosen-summary");
    if (summaryInput) {
      summaryInput.value = buildItemsSummaryText();
    }

    var listText = buildOmnichannelText("");
    var zaloLinks = document.querySelectorAll('[data-omnichannel="zalo"]');
    for (var z = 0; z < zaloLinks.length; z += 1) {
      var zl = zaloLinks[z];
      if (zl.id === "kv3-success-zalo" && lastSubmittedMessage) continue;
      var baseUrl = zl.getAttribute("data-base-url") || (zl.href ? zl.href.split("?")[0] : "");
      if (baseUrl) {
        zl.setAttribute("data-base-url", baseUrl);
        zl.href = baseUrl + "?text=" + encodeURIComponent(listText);
      }
    }

    var pickButtons = document.querySelectorAll("[data-pick-id]");
    for (var i = 0; i < pickButtons.length; i++) {
      var btn = pickButtons[i];
      var pid = btn.getAttribute("data-pick-id");
      var pickedItem = null;
      for (var pIdx = 0; pIdx < picks.length; pIdx += 1) {
        if (picks[pIdx].id === pid) {
          pickedItem = picks[pIdx];
          break;
        }
      }
      var stepperEl = document.querySelector('[data-stepper-for="' + pid + '"]');
      var stepQtyEl = document.querySelector('[data-step-qty-for="' + pid + '"]');
      if (pickedItem) {
        btn.setAttribute("aria-pressed", "true");
        btn.classList.add("is-picked");
        if (stepperEl) {
          btn.setAttribute("hidden", "hidden");
          stepperEl.removeAttribute("hidden");
          if (stepQtyEl) stepQtyEl.textContent = String(pickedItem.qty || 1) + " hộp";
        }
      } else {
        btn.setAttribute("aria-pressed", "false");
        btn.classList.remove("is-picked");
        btn.removeAttribute("hidden");
        if (stepperEl) stepperEl.setAttribute("hidden", "hidden");
      }
    }

    var feedbackEl = document.getElementById("kv3-form-feedback");
    if (feedbackEl && picks.length > 0 && feedbackEl.textContent.indexOf("Đã xóa danh sách") !== -1) {
      feedbackEl.textContent = "";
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

        var qtyRow = document.createElement("div");
        qtyRow.className = "nh-qty-row";

        var decBtn = document.createElement("button");
        decBtn.type = "button";
        decBtn.className = "nh-qty-btn";
        decBtn.textContent = "-";
        decBtn.setAttribute("aria-label", "Giảm số lượng " + item.name);
        decBtn.addEventListener("click", function () {
          if ((item.qty || 1) > 1) {
            item.qty = (item.qty || 1) - 1;
            savePicks();
            syncPicksUI();
          }
        });

        var qtyVal = document.createElement("span");
        qtyVal.className = "nh-qty-val";
        qtyVal.textContent = String(item.qty || 1);

        var incBtn = document.createElement("button");
        incBtn.type = "button";
        incBtn.className = "nh-qty-btn";
        incBtn.textContent = "+";
        incBtn.setAttribute("aria-label", "Tăng số lượng " + item.name);
        incBtn.addEventListener("click", function () {
          if ((item.qty || 1) < 999) {
            item.qty = (item.qty || 1) + 1;
            savePicks();
            syncPicksUI();
          }
        });

        qtyRow.appendChild(decBtn);
        qtyRow.appendChild(qtyVal);
        qtyRow.appendChild(incBtn);

        info.appendChild(title);
        info.appendChild(price);
        info.appendChild(qtyRow);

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
      picks.push(normalizePickItem(itemObj));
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

    var stepBtns = document.querySelectorAll("[data-step-act]");
    for (var sb = 0; sb < stepBtns.length; sb += 1) {
      stepBtns[sb].addEventListener("click", function (ev) {
        var sBtn = ev.currentTarget;
        var act = sBtn.getAttribute("data-step-act");
        var sid = sBtn.getAttribute("data-step-id");
        if (!sid) return;
        for (var idx = 0; idx < picks.length; idx += 1) {
          if (picks[idx].id === sid) {
            if (act === "inc") {
              picks[idx].qty = Math.min(999, (picks[idx].qty || 1) + 1);
            } else if ((picks[idx].qty || 1) > 1) {
              picks[idx].qty = (picks[idx].qty || 1) - 1;
            } else {
              picks.splice(idx, 1);
            }
            savePicks();
            syncPicksUI();
            break;
          }
        }
      });
    }

    var qvModal = document.getElementById("kv3-qv-modal");
    var qvTitle = document.getElementById("kv3-qv-title");
    var qvPrice = document.getElementById("kv3-qv-price");
    var qvDesc = document.getElementById("kv3-qv-desc");
    var qvImg = document.getElementById("kv3-qv-img");
    var qvPick = document.getElementById("kv3-qv-pick");
    var qvClose = document.getElementById("kv3-qv-close");
    var qvDec = document.getElementById("kv3-qv-dec");
    var qvInc = document.getElementById("kv3-qv-inc");
    var qvQtyEl = document.getElementById("kv3-qv-qty");
    var qvZalo = document.getElementById("kv3-qv-zalo");
    var qvQty = 1;

    function syncQuickViewQty() {
      if (qvQtyEl) qvQtyEl.textContent = String(qvQty);
      var data = QUICKVIEW_DATA[currentQuickViewId];
      if (qvZalo && data) {
        var baseQvZalo = qvZalo.getAttribute("data-base-url") || (qvZalo.href ? qvZalo.href.split("?")[0] : "");
        if (baseQvZalo) {
          qvZalo.setAttribute("data-base-url", baseQvZalo);
          var qvMsg = "Chào Kho Vang Nhập Khẩu, tôi muốn hỏi báo giá mẫu: " + data.title + " (" + data.price + ") x" + qvQty + " hộp.";
          qvZalo.setAttribute("data-qv-msg", qvMsg);
          qvZalo.href = baseQvZalo + "?text=" + encodeURIComponent(qvMsg);
        }
      }
    }

    var qvTriggers = document.querySelectorAll("[data-quickview-id]");
    for (var j = 0; j < qvTriggers.length; j++) {
      qvTriggers[j].addEventListener("click", function (ev) {
        var qid = ev.currentTarget.getAttribute("data-quickview-id");
        var data = QUICKVIEW_DATA[qid];
        if (!data || !qvModal) return;
        currentQuickViewId = qid;
        var existingPick = null;
        for (var k = 0; k < picks.length; k += 1) {
          if (picks[k].id === qid) {
            existingPick = picks[k];
            break;
          }
        }
        qvQty = existingPick ? (existingPick.qty || 1) : 1;
        if (qvTitle) qvTitle.textContent = data.title;
        if (qvPrice) qvPrice.textContent = data.price;
        if (qvDesc) qvDesc.textContent = data.desc;
        if (qvImg) {
          qvImg.src = data.img;
          qvImg.alt = data.title;
        }
        syncQuickViewQty();
        qvModal.removeAttribute("hidden");
      });
    }

    if (qvDec) {
      qvDec.addEventListener("click", function () {
        if (qvQty > 1) {
          qvQty -= 1;
          syncQuickViewQty();
        }
      });
    }

    if (qvInc) {
      qvInc.addEventListener("click", function () {
        if (qvQty < 999) {
          qvQty += 1;
          syncQuickViewQty();
        }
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
        if (data) {
          var updated = false;
          for (var m = 0; m < picks.length; m += 1) {
            if (picks[m].id === currentQuickViewId) {
              picks[m].qty = qvQty;
              updated = true;
              break;
            }
          }
          if (!updated) {
            picks.push(normalizePickItem({
              id: currentQuickViewId,
              name: data.title,
              price: data.price,
              img: data.img,
              qty: qvQty
            }));
          }
          savePicks();
          syncPicksUI();
          showToast("Đã cập nhật " + qvQty + " hộp vào giỏ báo giá.");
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
    var successCode = document.getElementById("kv3-success-code");
    var successDesc = document.getElementById("kv3-success-desc");
    var successZalo = document.getElementById("kv3-success-zalo");
    var successMsg = document.getElementById("kv3-success-msg");
    var successCopy = document.getElementById("kv3-success-copy");
    var successClose = document.getElementById("kv3-success-close");
    var copyNote = document.getElementById("kv3-copy-note");
    var lastMessage = "";
    var isSubmitting = false;

    function buildPayload(channel, idempKey) {
      var name = ((document.getElementById("kv3-name") || {}).value || "").trim();
      var phone = ((document.getElementById("kv3-phone") || {}).value || "").trim();
      var company = ((document.getElementById("kv3-company") || {}).value || "").trim();
      var qty = ((document.getElementById("kv3-qty") || {}).value || "").trim();
      var chosen = ((document.getElementById("kv3-chosen-summary") || {}).value || "").trim() || buildItemsSummaryText();
      return {
        channel: channel,
        customer_name: name,
        phone: phone,
        company: company,
        estimated_qty: qty,
        items: picks.map(function (p) {
          return { id: p.id, name: p.name, price: p.price, qty: p.qty || 1 };
        }),
        items_summary: chosen,
        idempotency_key: idempKey || makeIdempotencyKey(channel)
      };
    }

    function isValidVnPhone(raw) {
      var digits = String(raw || "").replace(/[\s.\-+()]/g, "");
      return /^(0|84)\d{8,10}$/.test(digits);
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        picks = [];
        lastSubmittedMessage = "";
        savePicks();
        syncPicksUI();
        if (feedback) feedback.textContent = "Đã xóa danh sách mẫu đã chọn.";
      });
    }

    if (form) {
      form.addEventListener("input", function () {
        formIdempotencyKey = "";
      });

      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        if (isSubmitting) return;

        var nameInput = document.getElementById("kv3-name");
        var phoneInput = document.getElementById("kv3-phone");
        var name = ((nameInput || {}).value || "").trim();
        var phone = ((phoneInput || {}).value || "").trim();
        var submitBtn = form.querySelector('button[type="submit"]');

        if (!name) {
          if (feedback) feedback.textContent = "Vui lòng nhập họ tên người liên hệ.";
          if (nameInput) nameInput.focus();
          return;
        }
        if (!isValidVnPhone(phone)) {
          if (feedback) feedback.textContent = "Số điện thoại chưa đúng định dạng Việt Nam (9-12 chữ số, bắt đầu bằng 0 hoặc 84).";
          if (phoneInput) phoneInput.focus();
          return;
        }

        if (!formIdempotencyKey) {
          formIdempotencyKey = makeIdempotencyKey("form");
        }
        var payload = buildPayload("form", formIdempotencyKey);
        isSubmitting = true;
        if (submitBtn) submitBtn.disabled = true;
        if (feedback) feedback.textContent = "Đang lưu yêu cầu báo giá lên hệ thống...";

        function finishModal(quoteCode, savedOk) {
          isSubmitting = false;
          if (submitBtn) submitBtn.disabled = false;
          lastMessage = buildOmnichannelText(quoteCode);
          lastSubmittedMessage = lastMessage;

          if (successCode) {
            if (quoteCode) {
              successCode.textContent = "Mã báo giá: " + quoteCode;
              successCode.removeAttribute("hidden");
            } else {
              successCode.setAttribute("hidden", "hidden");
            }
          }

          if (feedback) {
            feedback.textContent = savedOk
              ? "Đã lưu yêu cầu (" + (quoteCode || "KVNK") + ") của " + name + " (" + phone + "). Chuyên viên Kho Vang Nhập Khẩu sẽ liên hệ qua Hotline/Zalo 0973 839 632."
              : "Tạm chưa đồng bộ máy chủ — bạn hãy bấm Sao chép hoặc mở Zalo/Messenger bên dưới để gửi ngay không mất đơn.";
          }
          if (successDesc) {
            successDesc.textContent = savedOk
              ? "Cảm ơn " + name + " (" + phone + "). Yêu cầu đã lưu vào hệ thống. Bạn có thể gửi tiếp qua Zalo hoặc Messenger bên dưới."
              : "Cảm ơn " + name + " (" + phone + "). Đường truyền tạm gián đoạn — hãy bấm Sao chép hoặc mở Zalo/Messenger để gửi ngay.";
          }
          if (successZalo) {
            var baseSuccessUrl = successZalo.getAttribute("data-base-url") || successZalo.href.split("?")[0];
            successZalo.setAttribute("data-base-url", baseSuccessUrl);
            successZalo.href = baseSuccessUrl + "?text=" + encodeURIComponent(lastMessage);
            successZalo.setAttribute("data-use-last-msg", "1");
          }
          if (successMsg) {
            successMsg.setAttribute("data-use-last-msg", "1");
          }
          copyTextSafe(lastMessage, function (copied) {
            if (copyNote) {
              copyNote.textContent = copied
                ? "Đã tự động sao chép nội dung báo giá để bạn dán nhanh (Ctrl+V) vào Zalo hoặc Messenger."
                : "";
            }
          });
          if (successModal) successModal.removeAttribute("hidden");
        }

        fetch("/api/quote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }).then(function (res) {
          return res.json().then(function (data) {
            return { ok: res.ok, data: data };
          });
        }).then(function (resp) {
          if (resp.ok && resp.data && resp.data.ok) {
            finishModal(resp.data.quote_code || "", true);
          } else {
            finishModal("", false);
            if (resp.data && resp.data.error && feedback) {
              feedback.textContent = resp.data.error;
            }
          }
        }).catch(function () {
          finishModal("", false);
        });
      });
    }

    var omniLinks = document.querySelectorAll("[data-omnichannel]");
    for (var o = 0; o < omniLinks.length; o += 1) {
      omniLinks[o].addEventListener("click", function (ev) {
        var el = ev.currentTarget;
        var channel = el.getAttribute("data-omnichannel") === "messenger" ? "messenger" : "zalo";
        var useLast = el.getAttribute("data-use-last-msg") === "1" && lastSubmittedMessage;
        var qvOverride = el.id === "kv3-qv-zalo" ? (el.getAttribute("data-qv-msg") || "") : "";
        var msgToCopy = qvOverride || (useLast ? lastSubmittedMessage : buildOmnichannelText(""));

        if (channel === "zalo") {
          var baseZ = el.getAttribute("data-base-url") || (el.href ? el.href.split("?")[0] : "");
          if (baseZ) {
            el.setAttribute("data-base-url", baseZ);
            el.href = baseZ + "?text=" + encodeURIComponent(msgToCopy);
          }
        }

        copyTextSafe(msgToCopy, function () {
          if (channel === "messenger") {
            showToast("Đã sao chép danh sách (" + getTotalPickQty() + " món)! Hãy bấm Dán (Ctrl+V) trong Messenger.");
          } else {
            showToast("Đã sao chép nội dung & mở Zalo Tư Vấn (0973 839 632).");
          }
        });

        if (!useLast) {
          var intentPayload = buildPayload(channel, makeIdempotencyKey(channel));
          try {
            fetch("/api/quote", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(intentPayload),
              keepalive: true
            }).catch(function () {});
          } catch (_) {}
        }
      });
    }

    if (successCopy) {
      successCopy.addEventListener("click", function () {
        var txt = lastMessage || buildOmnichannelText("");
        copyTextSafe(txt, function (copied) {
          if (copyNote) {
            copyNote.textContent = copied
              ? "Đã sao chép nội dung báo giá để dán nhanh vào Zalo hoặc Messenger."
              : txt;
          }
        });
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
        if (targetSel === "#dau-trang") {
          ev.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        var targetSec = targetSel ? document.querySelector(targetSel) : null;
        if (!targetSec) return;
        ev.preventDefault();
        var headH = pinnedHead ? pinnedHead.getBoundingClientRect().height : 78;
        var topPos = targetSec.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) - headH - 8;
        window.scrollTo({ top: Math.max(0, topPos), behavior: "smooth" });
      });
    }

    var brandLink = document.querySelector(".nh-brand-link[href='#dau-trang']");
    if (brandLink) {
      brandLink.addEventListener("click", function (ev) {
        ev.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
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
      var mobTopBtn = document.getElementById("kv3-mob-top-btn");
      if (mobTopBtn) {
        if (y > 220) {
          mobTopBtn.removeAttribute("hidden");
        } else {
          mobTopBtn.setAttribute("hidden", "hidden");
        }
      }
      if (scrollRing) {
        scrollRing.style.strokeDashoffset = (RING_CIRC * (1 - ratio)).toFixed(2);
      }
      if (mobileBar) {
        mobileBar.classList.toggle("is-visible", y > 160);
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

    var mobTopClickBtn = document.getElementById("kv3-mob-top-btn");
    if (mobTopClickBtn) {
      mobTopClickBtn.addEventListener("click", function () {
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

    var mobMenuBtn = document.getElementById("kv3-mob-menu-btn");
    var mobNavDrawer = document.getElementById("kv3-mob-nav-drawer");
    var mobNavClose = document.getElementById("kv3-mob-nav-close");
    var mobNavLinks = document.querySelectorAll(".nh-mob-nav-link[href^='#']");

    function closeMobMenu() {
      if (mobNavDrawer) mobNavDrawer.setAttribute("hidden", "hidden");
      if (mobMenuBtn) mobMenuBtn.setAttribute("aria-expanded", "false");
    }

    if (mobMenuBtn && mobNavDrawer) {
      mobMenuBtn.addEventListener("click", function () {
        var isHidden = mobNavDrawer.hasAttribute("hidden");
        if (isHidden) {
          mobNavDrawer.removeAttribute("hidden");
          mobMenuBtn.setAttribute("aria-expanded", "true");
        } else {
          closeMobMenu();
        }
      });
    }

    if (mobNavClose) {
      mobNavClose.addEventListener("click", closeMobMenu);
    }

    if (mobNavDrawer) {
      mobNavDrawer.addEventListener("click", function (ev) {
        if (ev.target === mobNavDrawer) closeMobMenu();
      });
    }

    for (var mnl = 0; mnl < mobNavLinks.length; mnl += 1) {
      mobNavLinks[mnl].addEventListener("click", function (ev) {
        var targetSel = ev.currentTarget.getAttribute("href");
        closeMobMenu();
        if (targetSel === "#dau-trang") {
          ev.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        var targetSec = targetSel ? document.querySelector(targetSel) : null;
        if (targetSec) {
          ev.preventDefault();
          var headH = pinnedHead ? pinnedHead.getBoundingClientRect().height : 62;
          var topPos = targetSec.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) - headH - 8;
          window.scrollTo({ top: Math.max(0, topPos), behavior: "smooth" });
        }
      });
    }

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        closeHotlines();
        closeMobMenu();
      }
    });
  }

  function bindQuickQtyChips() {
    var chips = document.querySelectorAll("[data-quick-qty]");
    var qtyInput = document.getElementById("kv3-qty");
    var formEl = document.getElementById("kv3-quote-form");
    if (!chips.length || !qtyInput) return;

    for (var i = 0; i < chips.length; i += 1) {
      chips[i].addEventListener("click", function (ev) {
        var clicked = ev.currentTarget;
        var val = clicked.getAttribute("data-quick-qty") || "";
        qtyInput.value = val;
        for (var j = 0; j < chips.length; j += 1) {
          chips[j].classList.toggle("is-active", chips[j] === clicked);
        }
        formIdempotencyKey = "";
        if (formEl) {
          formEl.dispatchEvent(new Event("input", { bubbles: true }));
        }
      });
    }
  }

  function bindLiveActivityTicker() {
    var tickerEl = document.getElementById("kv3-live-ticker");
    var titleEl = document.getElementById("kv3-live-ticker-title");
    var textEl = document.getElementById("kv3-live-ticker-text");
    var closeBtn = document.getElementById("kv3-live-ticker-close");
    if (!tickerEl || !titleEl || !textEl) return;

    var dismissed = false;
    var rotateTimer = null;
    var slides = [
      {
        title: "Hộp Quà Vang Dưới 15% ABV",
        text: "Đầy đủ 6 khung giá từ 300K – >3TR sẵn hàng phục vụ doanh nghiệp."
      },
      {
        title: "Ưu Đãi Đơn B2B Từ 30 Hộp",
        text: "Hỗ trợ thiết kế thiệp chúc Tết, in logo & giao nhanh toàn quốc."
      },
      {
        title: "Giỏ Quà 0% Cồn Tặng Công Đoàn",
        text: "Trà Ô Long, hạt dinh dưỡng & bánh nhập khẩu phù hợp mọi nhân sự."
      }
    ];
    var currentIdx = 0;

    function showSlide() {
      if (dismissed || slides.length === 0) return;
      var item = slides[currentIdx % slides.length];
      titleEl.textContent = item.title;
      textEl.textContent = item.text;
      tickerEl.removeAttribute("hidden");
      currentIdx += 1;
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        dismissed = true;
        if (rotateTimer) window.clearInterval(rotateTimer);
        tickerEl.setAttribute("hidden", "hidden");
      });
    }

    showSlide();
    rotateTimer = window.setInterval(showSlide, 7000);

    var isLocalStatic = (
      window.location.hostname === "127.0.0.1" ||
      window.location.hostname === "localhost" ||
      window.location.hostname === ""
    );

    if (!isLocalStatic) {
      try {
        fetch("/api/recent-quotes").then(function (res) {
          if (!res.ok) return null;
          return res.json();
        }).then(function (data) {
          if (data && data.ok && Array.isArray(data.items) && data.items.length > 0) {
            var liveSlides = data.items.map(function (it) {
              var chLabel = it.channel === "zalo" ? "Zalo" : (it.channel === "messenger" ? "Messenger" : "Form B2B");
              var qtyPrefix = it.estimated_qty ? it.estimated_qty + " · " : "";
              return {
                title: "Yêu cầu báo giá mới (" + chLabel + ")",
                text: qtyPrefix + String(it.product_label || "")
              };
            });
            slides = liveSlides.concat(slides);
            currentIdx = 0;
            showSlide();
          }
        }).catch(function () {});
      } catch (_) {}
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    loadPicks();
    syncPicksUI();
    bindCatalogFilters();
    bindPickAndQuickView();
    bindDrawerAndModals();
    bindQuoteForm();
    bindQuickQtyChips();
    bindScrollAndReveal();
    bindLiveActivityTicker();
  });
})();
