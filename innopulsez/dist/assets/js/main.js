const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const menu = document.querySelector('#site-menu');
const menuToggle = document.querySelector('.menu-toggle');

menuToggle.addEventListener('click', () => {
  menu.showModal();
  menuToggle.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
});
document.querySelector('.menu-close').addEventListener('click', () => menu.close());
menu.addEventListener('click', event => {
  const bounds = menu.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
    event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (event.target === menu && outside) menu.close();
});
menu.addEventListener('close', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  menuToggle.focus();
});
window.addEventListener('pageshow', () => {
  if (menu.open) menu.close();
});

document.querySelectorAll('[data-tabs]').forEach(explorer => {
  const tabs = [...explorer.querySelectorAll('[role="tab"]')];
  const selectTab = tab => {
    tabs.forEach(item => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
    });
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
      const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
      if (!keys.includes(event.key)) return;
      event.preventDefault();
      const positions = {
        ArrowRight: (index + 1) % tabs.length,
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      };
      const next = tabs[positions[event.key]];
      selectTab(next);
      next.focus();
    });
  });
});

const search = document.querySelector('#faq-search');
if (search) {
  const questions = [...document.querySelectorAll('.faq-item')];
  search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    questions.forEach(question => {
      question.hidden = !question.textContent.toLowerCase().includes(query);
    });
    const count = questions.filter(question => !question.hidden).length;
    document.querySelector('#faq-status').textContent = query
      ? `${count} ${count === 1 ? 'question' : 'questions'} found.`
      : '';
  });
}

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  const interest = new URLSearchParams(location.search).get('interest');
  const choices = [...contactForm.querySelectorAll('[name="interest"]')];
  const matchingChoice = choices.find(choice => choice.value === interest);
  if (matchingChoice) matchingChoice.checked = true;
  if (interest && !matchingChoice) {
    contactForm.elements.message.value = `I would like to discuss: ${interest}.\n\n`;
  }

  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const data = new FormData(contactForm);
    const interests = data.getAll('interest').join(', ') || 'An initial conversation';
    const body = [
      `Name: ${data.get('name').trim()}`,
      `Email: ${data.get('email').trim()}`,
      `Company: ${data.get('company').trim() || 'Not supplied'}`,
      `Interest: ${interests}`,
      '',
      data.get('message').trim()
    ].join('\r\n');
    document.querySelector('#prepared-inquiry').value = body;
    document.querySelector('#email-fallback').hidden = false;
    const subject = encodeURIComponent('Innopulsez project inquiry');
    window.location.href = `mailto:info@innopulsez.xyz?subject=${subject}&body=${encodeURIComponent(body)}`;
  });

  document.querySelector('#copy-inquiry').addEventListener('click', async () => {
    const draft = document.querySelector('#prepared-inquiry');
    const status = document.querySelector('#copy-status');
    try {
      await navigator.clipboard.writeText(draft.value);
      status.textContent = 'Inquiry copied.';
    } catch {
      draft.focus();
      draft.select();
      status.textContent = 'Your inquiry is selected. Use your device’s copy command.';
    }
  });
}

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from('[data-hero]', { y: 55, opacity: 0, duration: 1.2, stagger: .12, ease: 'power3.out', delay: .15 });
    gsap.utils.toArray('[data-reveal]').forEach(element => {
      gsap.from(element, {
        y: 32,
        opacity: 0,
        duration: .85,
        ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 94%', once: true }
      });
    });
    const stage = document.querySelector('[data-stage]');
    if (stage) {
      const drift = gsap.to('.brand-core', { y: -12, rotation: 3, repeat: -1, yoyo: true, duration: 3, ease: 'sine.inOut' });
      const visibility = new IntersectionObserver(entries => {
        entries.forEach(entry => entry.isIntersecting && !document.hidden ? drift.play() : drift.pause());
      });
      visibility.observe(stage);
      const onVisibility = () => {
        if (document.hidden) drift.pause();
        else if (stage.getBoundingClientRect().bottom > 0) drift.play();
      };
      document.addEventListener('visibilitychange', onVisibility);
      gsap.to('.stage-orbit', { rotation: 12, ease: 'none', scrollTrigger: { trigger: stage, start: 'top bottom', end: 'bottom top', scrub: 1 } });
      return () => {
        visibility.disconnect();
        document.removeEventListener('visibilitychange', onVisibility);
      };
    }
  });
}
