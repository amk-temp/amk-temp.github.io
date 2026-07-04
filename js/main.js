/**
 * Portfolio scripts for Anagha Mysore Kumara
 */

/**
 * Toggle the mobile hamburger navigation menu.
 */
(function initMobileNav() {
  const navToggle = document.querySelector('.nav-toggle');
  const primaryNav = document.querySelector('#primary-nav');

  if (!navToggle || !primaryNav) {
    return;
  }

  navToggle.addEventListener('click', function () {
    const isOpen = primaryNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
})();

/**
 * Experience accordion — one panel open at a time, all collapsed by default.
 */
(function initExperienceAccordion() {
  const items = document.querySelectorAll('.exp-item');

  if (!items.length) {
    return;
  }

  function closeItem(item) {
    item.classList.remove('is-open');
    const trigger = item.querySelector('.exp-item__trigger');
    const panel = item.querySelector('.exp-item__panel');

    if (trigger) {
      trigger.setAttribute('aria-expanded', 'false');
    }

    if (panel) {
      panel.setAttribute('aria-hidden', 'true');
    }
  }

  function openItem(item) {
    item.classList.add('is-open');
    const trigger = item.querySelector('.exp-item__trigger');
    const panel = item.querySelector('.exp-item__panel');

    if (trigger) {
      trigger.setAttribute('aria-expanded', 'true');
    }

    if (panel) {
      panel.setAttribute('aria-hidden', 'false');
    }
  }

  items.forEach(function (item) {
    const trigger = item.querySelector('.exp-item__trigger');

    if (!trigger) {
      return;
    }

    trigger.addEventListener('click', function () {
      const isOpen = item.classList.contains('is-open');

      items.forEach(closeItem);

      if (!isOpen) {
        openItem(item);
      }
    });
  });
})();

/**
 * Case study cards — inline accordion, one open at a time.
 */
(function initCaseStudyAccordion() {
  const cards = document.querySelectorAll('.case-card');

  if (!cards.length) {
    return;
  }

  function closeCard(card) {
    card.classList.remove('is-open');
    const trigger = card.querySelector('.case-card__toggle');
    const panel = card.querySelector('.case-card__panel');

    if (trigger) {
      trigger.setAttribute('aria-expanded', 'false');
    }

    if (panel) {
      panel.setAttribute('aria-hidden', 'true');
    }
  }

  function openCard(card) {
    card.classList.add('is-open');
    const trigger = card.querySelector('.case-card__toggle');
    const panel = card.querySelector('.case-card__panel');

    if (trigger) {
      trigger.setAttribute('aria-expanded', 'true');
    }

    if (panel) {
      panel.setAttribute('aria-hidden', 'false');
    }
  }

  cards.forEach(function (card) {
    const trigger = card.querySelector('.case-card__toggle');

    if (!trigger) {
      return;
    }

    trigger.addEventListener('click', function () {
      const isOpen = card.classList.contains('is-open');

      cards.forEach(closeCard);

      if (!isOpen) {
        openCard(card);
      }
    });
  });
})();
