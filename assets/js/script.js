/* VIVA LOCAL | Personalize os dados abaixo antes de publicar. */
const CONFIG = {
  brandName: "Viva Local",
  whatsappNumber: "", // País + DDD + número, somente dígitos. Ex.: 5511999999999
  whatsappMessage: "Olá! Vim pelo site e gostaria de pedir um orçamento.",
  phoneDisplay: "",
  phoneLink: "",
  email: "",
  address: "",
  hours: "",
};

(() => {
  "use strict";
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const digits = (value) => String(value || "").replace(/\D/g, "");
  const whatsappReady = () => digits(CONFIG.whatsappNumber).length >= 12;
  const whatsappUrl = (message = CONFIG.whatsappMessage) =>
    `https://wa.me/${digits(CONFIG.whatsappNumber)}?text=${encodeURIComponent(message)}`;

  function applyConfig() {
    $$('[data-brand-name]').forEach((el) => { el.textContent = CONFIG.brandName || "Sua empresa"; });

    $$('[data-whatsapp]').forEach((el) => {
      if (whatsappReady()) {
        el.href = whatsappUrl();
        el.hidden = false;
      } else {
        el.hidden = true;
        el.removeAttribute('href');
      }
    });

    const phoneReady = Boolean(digits(CONFIG.phoneLink).length >= 10 && CONFIG.phoneDisplay.trim());
    $$('[data-contact-phone]').forEach((el) => { el.hidden = !phoneReady; });
    $$('[data-phone-link]').forEach((el) => {
      if (!phoneReady) return;
      el.href = `tel:${CONFIG.phoneLink}`;
      el.textContent = CONFIG.phoneDisplay;
    });

    const emailReady = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONFIG.email);
    $$('[data-contact-email]').forEach((el) => { el.hidden = !emailReady; });
    $$('[data-email-link]').forEach((el) => {
      if (!emailReady) { el.hidden = true; return; }
      el.href = `mailto:${CONFIG.email}`;
      el.textContent = CONFIG.email;
      el.hidden = false;
    });

    const optionalFields = [
      ['address', '[data-contact-address]', '[data-address-text]'],
      ['hours', '[data-contact-hours]', '[data-hours-text]'],
    ];
    optionalFields.forEach(([key, rowSelector, textSelector]) => {
      const value = String(CONFIG[key] || '').trim();
      $$(rowSelector).forEach((row) => { row.hidden = !value; });
      $$(textSelector).forEach((el) => { el.textContent = value; });
    });

    const form = $('#contact-form');
    if (form && !whatsappReady()) {
      const button = $('button[type="submit"]', form);
      if (button) button.disabled = true;
      const help = $('.form-help', form);
      if (help) help.textContent = 'O formulário ficará disponível assim que o número de WhatsApp for configurado.';
    }
  }

  function setupMenu() {
    const toggle = $('.menu-toggle');
    const nav = $('#menu-principal');
    if (!toggle || !nav) return;
    const label = $('.visually-hidden', toggle);
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      if (label) label.textContent = open ? 'Fechar menu' : 'Abrir menu';
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    $$('a', nav).forEach((link) => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia('(min-width: 801px)').addEventListener('change', (event) => {
      if (event.matches) setOpen(false);
    });
  }

  function setupScrollEffects() {
    const header = $('.site-header');
    const update = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });

    if (!('IntersectionObserver' in window)) return;
    const links = $$('.main-nav a[href^="#"]').filter((a) => !a.classList.contains('btn'));
    const sections = links.map((link) => ({ link, section: $(link.getAttribute('href')) })).filter((item) => item.section);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        sections.forEach(({ link }) => { link.classList.remove('is-active'); link.removeAttribute('aria-current'); });
        const current = sections.find(({ section }) => section === entry.target)?.link;
        if (current) { current.classList.add('is-active'); current.setAttribute('aria-current', 'location'); }
      });
    }, { rootMargin: '-42% 0px -52% 0px' });
    sections.forEach(({ section }) => observer.observe(section));
  }


  function setupRevealAnimations() {
    const elements = $$(
      '.hero-text, .hero-media, .about-media, .about-text, .section-head, .card, .project-card, .differentials-grid, .contact-info, .contact-form'
    );

    if (!elements.length) return;

    // Sem IntersectionObserver, mantém o conteúdo visível normalmente.
    if (!('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('has-reveal-animations');

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

    elements.forEach((element) => {
      element.classList.add('reveal-on-scroll');
      observer.observe(element);
    });
  }

  function setupForm() {
    const form = $('#contact-form');
    if (!form || !whatsappReady()) return;
    const error = $('#form-error');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = form.elements.nome.value.trim();
      const message = form.elements.mensagem.value.trim();
      if (!name || !message) {
        if (error) error.hidden = false;
        (name ? form.elements.mensagem : form.elements.nome).focus();
        return;
      }
      if (error) error.hidden = true;
      window.open(whatsappUrl(`Olá! Meu nome é ${name}.\n\n${message}`), '_blank', 'noopener,noreferrer');
      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyConfig();
    const year = $('#ano');
    if (year) year.textContent = new Date().getFullYear();
    setupMenu();
    setupScrollEffects();
    setupRevealAnimations();
    setupForm();
  });
})();
