/* ==========================================================================
   Soulmeng（魂牽夢印）— soulmeng.com v3 Interactive Logic
   ========================================================================== */

(function () {
  // 1. Mobile Navigation Drawer
  const menuBtn = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Hero Real Showcase Switcher (光柵動畫時鐘實拍影片 <-> 迷你唱片機實拍)
  const heroTabs = document.querySelectorAll(".showcase-tab");
  const heroClockSlide = document.getElementById("hero-slide-clock");
  const heroRecordSlide = document.getElementById("hero-slide-record");
  const heroCaption = document.getElementById("hero-showcase-caption");

  heroTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-hero-slide");
      heroTabs.forEach((t) => t.classList.toggle("active", t === tab));
      if (target === "clock") {
        if (heroClockSlide) heroClockSlide.style.display = "block";
        if (heroRecordSlide) heroRecordSlide.style.display = "none";
        if (heroCaption) heroCaption.textContent = "光柵動畫時鐘 · 物理遮罩實拍";
      } else {
        if (heroClockSlide) heroClockSlide.style.display = "none";
        if (heroRecordSlide) heroRecordSlide.style.display = "block";
        if (heroCaption) heroCaption.textContent = "迷你唱片機 · 手持黑膠與 NFC 感應實拍";
      }
    });
  });

  // 3. Clock Card Media Switcher (當機貓版實拍影片 <-> 台灣國旗版實拍)
  const clockSwitchBtns = document.querySelectorAll("[data-clock-view]");
  const clockCatMedia = document.getElementById("clock-view-cat");
  const clockFlagMedia = document.getElementById("clock-view-flag");

  clockSwitchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.getAttribute("data-clock-view");
      clockSwitchBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (clockCatMedia) clockCatMedia.style.display = view === "cat" ? "block" : "none";
      if (clockFlagMedia) clockFlagMedia.style.display = view === "flag" ? "block" : "none";
    });
  });

  // 4. Domain Filter for Works
  const filterBtns = document.querySelectorAll(".filter-btn");
  const workCards = document.querySelectorAll(".work-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      workCards.forEach((card) => {
        const cardCat = card.getAttribute("data-category");
        card.classList.toggle("hidden", !(cat === "all" || cardCat === cat));
      });
    });
  });

  // 5. Case Study Modal (問題 → 設計與製作 → 操作示範 → 結果)
  const CASES = {
    "barrier-clock": {
      category: "3D 互動原型 · 可延伸 STEAM 教具原型",
      title: "光柵動畫時鐘（當機貓版 × 國旗版）",
      problem:
        "一般桌上時鐘多半只是靜態時間顯示，缺乏物理互動趣味；同時希望驗證不靠螢幕、單純利用光學遮罩與機構就能讓桌面物件動起來的可能性。",
      design:
        "結合 3D 列印鐘體與放射狀物理光柵遮罩，設計「可替換底板」與「防呆卡榫」結構，讓同一個機芯與外框能快速切換當機貓、台灣國旗等不同動態圖樣，並確保對位精度。",
      demo:
        "透過機芯旋轉帶動光柵遮罩，底板上的交錯影格即刻產生連續動態視覺；亦可轉化為讓學員自繪多格圖樣的可替換式 STEAM 光學教具原型。",
      result:
        "完成當機貓與國旗兩個版本實機驗證與實拍紀錄，成為 @soulmeng.3d 轉向自主互動原型創作的代表案例。",
      links: [
        { label: "當機貓版 Reel ↗", url: "https://www.instagram.com/soulmeng.3d/reel/DX3a4gcO4ZF/" },
        { label: "國旗版 Reel ↗", url: "https://www.instagram.com/soulmeng.3d/reel/DYE-yIjv-F2/" },
      ],
    },
    "mini-record-player": {
      category: "3D 互動原型 × STEAM 進階班課程教具",
      title: "迷你唱片機（未來唱片機工作坊）",
      problem:
        "如何讓零程式背景的學員在單堂工作坊內，親手做出一件「結合生成式 AI、實體 3D 列印零件與互動播放體驗」的專屬作品？",
      design:
        "從 3D 列印唱片機外殼零件、三張客製迷你黑膠唱片封面，到內嵌 NFC 感應標籤與 Suno AI 原創音樂生成，設計完整的一站式實體＋網頁引導流程。",
      demo:
        "將印製好的迷你黑膠放上唱盤感應，即可觸發播放對應的 AI 原創曲目；搭配線上工作坊頁面引導每一個組裝與配對步驟。",
      result:
        "實際落地為觀點數位科技（WINWIN 打包勝利）10 月進階班課程與公開工作坊網站，展現跨媒介教具從原型到教學現場的完整轉換。",
      links: [
        { label: "作品操作 Reel ↗", url: "https://www.instagram.com/soulmeng.3d/reel/DeGYovHvSlN/" },
        { label: "未來唱片機工作坊 ↗", url: "https://mathewmeng.github.io/future-record-player-workshop/" },
        { label: "課程介紹頁 ↗", url: "https://member.biomedviews.com/lesson/detail/261" },
      ],
    },
    motorbang: {
      category: "GIS 空間視覺化 · 公開圖層 Web GIS",
      title: "摩托幫重機停車場地圖",
      problem:
        "大型重機騎士在市區停車時，常難以快速確認合法停車格位置與周邊據點，傳統靜態清單在手機上查詢效率低。",
      design:
        "運用 ArcGIS 公開停車圖層與共用模組 parking-map.js，打造免 API 金鑰、透過 HTTPS 即可開啟的輕量級行動端 Web GIS 地圖，並同步建立可複用的商家地圖範例。",
      demo:
        "支援依停車場名稱即時搜尋，以及經使用者同意後的瀏覽器 GPS 定位導引，直接於手機瀏覽器操作即可找點位。",
      result:
        "已獨立部署於 GitHub Pages 穩定運作，驗證將 GIS 空間圖層轉譯為日常實用工具的敏捷開發流程。",
      links: [
        { label: "開啟重機停車場地圖 ↗", url: "https://mathewmeng.github.io/motorbang/motorbang/motorparkingv3.html" },
        { label: "商家地圖範例 ↗", url: "https://mathewmeng.github.io/motorbang/example/example_store.html" },
        { label: "GitHub Repo ↗", url: "https://github.com/mathewmeng/motorbang" },
      ],
    },
    microduck: {
      category: "3D 互動原型 × STEAM 新手班課程教具",
      title: "Microduck 3D 互動模擬場",
      problem:
        "實體 3D 列印可動公仔課程在報名前，學員與家長難以從靜態圖片理解關節可動結構與成品互動感。",
      design:
        "搭配 Hyper3D AI 建模與可動組裝教具，額外使用 Three.js（WebGL 2）開發純靜態瀏覽器 3D 模擬場，讓成品直接在網頁裡走動、轉向與坐下。",
      demo:
        "支援電腦鍵盤 WASD／方向鍵、R 鍵坐下站起、C 鍵視角跟隨，以及手機觸控按鈕，並提供單行 iframe 嵌入課程官網。",
      result:
        "實際搭配 11 月新手班「Microduck」課程上線，強化線上招生預覽體驗與課堂互動延伸。",
      links: [
        { label: "開啟 3D 互動模擬場 ↗", url: "https://mathewmeng.github.io/microduck/" },
        { label: "11 月課程頁 ↗", url: "https://member.biomedviews.com/lesson/detail/266" },
        { label: "GitHub Repo ↗", url: "https://github.com/mathewmeng/microduck" },
      ],
    },
    "amoled-store": {
      category: "3D 互動原型 · 嵌入式軟硬體整合",
      title: "圓屏遊戲商店 & 苔芽換裝基地",
      problem:
        "ESP32-S3 圓形觸控 AMOLED 開發板更新韌體與安裝小遊戲通常需要指令列與環境設定，對一般玩家與創客門檻偏高。",
      design:
        "以純靜態網頁整合 Web Serial API（ARCADE/1 協定）與中文化 ESP Web Tools 安裝器，將韌體刷寫、遊戲包與寵物桌布安裝整合進單一瀏覽器商店。",
      demo:
        "使用電腦版 Chrome 或 Edge 接上 USB，即可瀏覽遊戲包詳情、一鍵安裝／移除小遊戲與更換苔芽寵物桌布，不改寫底層存檔分割區。",
      result:
        "完成端到端的嵌入式硬體 × 瀏覽器工具鏈整合，展示從硬體結構到使用者友善介面的獨立開發能力。",
      links: [
        { label: "開啟圓屏遊戲商店 ↗", url: "https://mathewmeng.github.io/mathew1/" },
        { label: "GitHub Repo ↗", url: "https://github.com/mathewmeng/mathew1" },
      ],
    },
  };

  const modalBackdrop = document.getElementById("case-modal");
  const modalClose = document.getElementById("modal-close");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalProblem = document.getElementById("modal-problem");
  const modalDesign = document.getElementById("modal-design");
  const modalDemo = document.getElementById("modal-demo");
  const modalResult = document.getElementById("modal-result");
  const modalLinks = document.getElementById("modal-links");

  function openCase(id) {
    const data = CASES[id];
    if (!data || !modalBackdrop) return;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalProblem.textContent = data.problem;
    modalDesign.textContent = data.design;
    modalDemo.textContent = data.demo;
    modalResult.textContent = data.result;
    modalLinks.innerHTML = data.links
      .map(
        (item, idx) =>
          `<a class="btn ${idx === 0 ? "btn-primary" : "btn-secondary"}" href="${item.url}" target="_blank" rel="noopener">${item.label}</a>`
      )
      .join("");
    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeCase() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-case]").forEach((btn) => {
    btn.addEventListener("click", () => openCase(btn.getAttribute("data-case")));
  });
  if (modalClose) modalClose.addEventListener("click", closeCase);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeCase();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCase();
  });

  // 6. Copy Email Helper
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async (e) => {
      e.preventDefault();
      e.stopPropagation();
      try {
        await navigator.clipboard.writeText("soulmeng.3d@gmail.com");
        copyEmailBtn.textContent = "已複製";
        setTimeout(() => (copyEmailBtn.textContent = "複製信箱"), 1800);
      } catch (_) {
        copyEmailBtn.textContent = "soulmeng.3d@gmail.com";
      }
    });
  }
})();
