(() => {
  "use strict";
  document.documentElement.classList.add("js-ready");

  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#site-nav");
  const closeMenu = () => {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.querySelector(".sr-only").textContent = "Menüyü aç";
  };
  menuToggle.addEventListener("click", () => {
    const open = !navigation.classList.contains("is-open");
    navigation.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.querySelector(".sr-only").textContent = open ? "Menüyü kapat" : "Menüyü aç";
  });
  navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && navigation.classList.contains("is-open")) {
      closeMenu();
      menuToggle.focus();
    }
  });

  const panel = document.querySelector(".preview-panel");
  const spinButton = document.querySelector(".spin-toggle");
  const status = document.querySelector("#spin-status");
  const action = document.querySelector("#spin-action");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let userChoseMotion = false;
  const setPlaying = playing => {
    panel.dataset.playing = String(playing);
    spinButton.setAttribute("aria-pressed", String(playing));
    spinButton.setAttribute("aria-label", playing ? "Disk dönüşünü durdur" : "Disk dönüşünü başlat");
    status.textContent = playing ? "Dönüyor" : "Duraklatıldı";
    action.textContent = playing ? "Durdur" : "Döndür";
  };
  setPlaying(!reducedMotion.matches);
  spinButton.addEventListener("click", () => {
    userChoseMotion = true;
    panel.dataset.motionOverride = "true";
    setPlaying(panel.dataset.playing !== "true");
  });
  reducedMotion.addEventListener("change", event => {
    if (!userChoseMotion) setPlaying(!event.matches);
  });

  const dialog = document.querySelector(".account-dialog");
  const dialogTitle = document.querySelector("#dialog-title");
  const dialogSteps = document.querySelector("#dialog-steps");
  const steps = {
    login: [
      "DISC’i kurup masaüstü uygulamasını açın.",
      "Üst çubuktaki hesap simgesini seçin.",
      "Giriş ekranında hesabınızla oturum açın."
    ],
    register: [
      "DISC’i kurup masaüstü uygulamasını açın.",
      "Üst çubuktaki hesap simgesini seçin.",
      "Üye ol seçeneğini açıp kayıt formunu doldurun."
    ]
  };
  let accountTrigger = null;
  document.querySelectorAll("[data-account]").forEach(button => {
    button.addEventListener("click", () => {
      const mode = button.dataset.account;
      accountTrigger = button;
      closeMenu();
      dialogTitle.textContent = mode === "login" ? "DISC’te giriş yap" : "DISC’e üye ol";
      dialogSteps.replaceChildren(...steps[mode].map(text => {
        const item = document.createElement("li");
        item.textContent = text;
        return item;
      }));
      dialog.showModal();
    });
  });
  dialog.querySelectorAll(".close-dialog, .dialog-dismiss").forEach(button => {
    button.addEventListener("click", () => dialog.close());
  });
  dialog.addEventListener("click", event => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog &&
        (event.clientX < box.left || event.clientX > box.right ||
         event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (accountTrigger) {
      if (accountTrigger.getClientRects().length) accountTrigger.focus();
      else menuToggle.focus();
    }
    accountTrigger = null;
  });
})();
