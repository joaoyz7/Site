/* ==========================================================================
   VIVA LOCAL | Template de site para pequenos negócios
   --------------------------------------------------------------------------
   Para personalizar o site, edite apenas o bloco CONFIG logo abaixo.
   Os valores são aplicados automaticamente em todos os botões e textos.
   ========================================================================== */

const CONFIG = {
  // Nome da empresa (aparece no cabeçalho e no rodapé)
  brandName: "Viva Local",

  // WhatsApp: somente números, com código do país e DDD. Ex.: Brasil + DDD 11 = 5511999999999
  whatsappNumber: "5500000000000",
  whatsappMessage: "Olá! Vim pelo site e gostaria de pedir um orçamento.",

  // Telefone exibido no site e usado no link de ligação
  phoneDisplay: "(00) 00000-0000",
  phoneLink: "+5500000000000",

  // E-mail de contato
  email: "contato@exemplo.com.br",

  // Endereço e horário (deixe vazio "" para manter o texto que está no HTML)
  address: "",
  hours: "",
};

/* ========================================================================== */

(function () {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  /** Monta o link do WhatsApp com a mensagem (opcionalmente personalizada). */
  function whatsappUrl(message) {
    const text = encodeURIComponent(message || CONFIG.whatsappMessage);
    return "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + text;
  }

  /* ---------- Aplicar configurações ---------- */

  function applyConfig() {
    $$("[data-brand-name]").forEach((el) => (el.textContent = CONFIG.brandName));

    $$("[data-whatsapp]").forEach((el) => (el.href = whatsappUrl()));

    $$("[data-phone-link]").forEach((el) => (el.href = "tel:" + CONFIG.phoneLink));
    $$("[data-phone-text]").forEach((el) => (el.textContent = CONFIG.phoneDisplay));

    $$("[data-email-link]").forEach((el) => (el.href = "mailto:" + CONFIG.email));
    $$("[data-email-text]").forEach((el) => (el.textContent = CONFIG.email));

    if (CONFIG.address) {
      $$("[data-address-text]").forEach((el) => (el.textContent = CONFIG.address));
    }
    if (CONFIG.hours) {
      $$("[data-hours-text]").forEach((el) => (el.textContent = CONFIG.hours));
    }
  }

  /* ---------- Ano do rodapé ---------- */

  function setYear() {
    const year = $("#ano");
    if (year) year.textContent = new Date().getFullYear();
  }

  /* ---------- Menu mobile ---------- */

  function setupMenu() {
    const toggle = $(".menu-toggle");
    const nav = $("#menu-principal");
    if (!toggle || !nav) return;

    const label = $(".visually-hidden", toggle);

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      if (label) label.textContent = open ? "Fechar menu" : "Abrir menu";
    }

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Fecha ao clicar em um link do menu
    $$("a", nav).forEach((link) => link.addEventListener("click", () => setOpen(false)));

    // Fecha com a tecla Esc
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    // Fecha ao voltar para a tela larga
    window.matchMedia("(min-width: 801px)").addEventListener("change", (event) => {
      if (event.matches) setOpen(false);
    });
  }

  /* ---------- Cabeçalho com linha ao rolar ---------- */

  function setupHeaderShadow() {
    const header = $(".site-header");
    if (!header) return;
    const update = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* ---------- Destaque do item ativo no menu ---------- */

  function setupActiveLink() {
    if (!("IntersectionObserver" in window)) return;

    const links = $$('.main-nav a[href^="#"]').filter((a) => !a.classList.contains("btn"));
    const map = new Map();

    links.forEach((link) => {
      const section = $(link.getAttribute("href"));
      if (section) map.set(section, link);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) => {
            l.classList.remove("is-active");
            l.removeAttribute("aria-current");
          });
          const active = map.get(entry.target);
          if (active) {
            active.classList.add("is-active");
            active.setAttribute("aria-current", "true");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    map.forEach((_, section) => observer.observe(section));
  }

  /* ---------- Formulário: envia a mensagem pelo WhatsApp ---------- */

  function setupForm() {
    const form = $("#contact-form");
    if (!form) return;

    const error = $("#form-error");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = form.elements["nome"].value.trim();
      const message = form.elements["mensagem"].value.trim();

      if (!name || !message) {
        if (error) error.hidden = false;
        (name ? form.elements["mensagem"] : form.elements["nome"]).focus();
        return;
      }

      if (error) error.hidden = true;

      const text = "Olá! Meu nome é " + name + ".\n\n" + message;
      window.open(whatsappUrl(text), "_blank", "noopener");
      form.reset();
    });
  }

  /* ---------- Início ---------- */

  document.addEventListener("DOMContentLoaded", () => {
    applyConfig();
    setYear();
    setupMenu();
    setupHeaderShadow();
    setupActiveLink();
    setupForm();
  });
})();
