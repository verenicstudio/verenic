const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

const setMenuOpen = (open) => {
  nav.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
};

menuToggle.addEventListener('click', () => setMenuOpen(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) setMenuOpen(false);
});

const progress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
}, { passive: true });

document.getElementById('year').textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// ===== Effects =====
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const intro = document.getElementById('intro');
const endIntro = () => intro.classList.add('done');
intro.addEventListener('click', endIntro);
setTimeout(endIntro, 3500);

// Particles with connecting lines (hero and lab)
if (!calm) {
  document.querySelectorAll('canvas.fx').forEach((cv) => {
    const g = cv.getContext('2d');
    let dots = [];
    let on = false;
    let raf;
    const size = () => {
      cv.width = cv.offsetWidth;
      cv.height = cv.offsetHeight;
      dots = Array.from({ length: Math.min(80, (cv.width / 16) | 0) }, () => ({
        x: Math.random() * cv.width,
        y: Math.random() * cv.height,
        a: (Math.random() - 0.5) * 0.4,
        b: (Math.random() - 0.5) * 0.4,
      }));
    };
    const draw = () => {
      g.clearRect(0, 0, cv.width, cv.height);
      dots.forEach((p, i) => {
        p.x = (p.x + p.a + cv.width) % cv.width;
        p.y = (p.y + p.b + cv.height) % cv.height;
        g.fillStyle = 'rgba(225,232,242,.7)';
        g.fillRect(p.x, p.y, 2, 2);
        for (const q of dots.slice(i + 1)) {
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 110) {
            g.strokeStyle = `rgba(201,209,220,${0.18 * (1 - d / 110)})`;
            g.beginPath();
            g.moveTo(p.x, p.y);
            g.lineTo(q.x, q.y);
            g.stroke();
          }
        }
      });
      if (on) raf = requestAnimationFrame(draw);
    };
    size();
    addEventListener('resize', size);
    new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (on) draw();
    }).observe(cv);
  });
}

// Stagger cards in a row
document.querySelectorAll('.pillars,.project-grid,.audience-grid,.process-steps,.service-list,.values-grid,.ecosystem-grid,.why-grid')
  .forEach((box) => [...box.children].forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 0.08 + 's';
  }));

// 3D tilt + spotlight
document.querySelectorAll('.pillar-card,.project-card,.audience-item,.engagement-card,.mv-card,.eco-card')
  .forEach((el) => {
    el.classList.add('spot');
    if (!fine || calm) return;
    if (el.classList.contains('reveal')) el.classList.add('tilt');
    el.addEventListener('pointermove', (e) => {
      el.style.transitionDelay = '0s';
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      el.style.setProperty('--x', x + 'px');
      el.style.setProperty('--y', y + 'px');
      el.style.setProperty('--rx', (0.5 - y / r.height) * 8 + 'deg');
      el.style.setProperty('--ry', (x / r.width - 0.5) * 8 + 'deg');
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });

// Words light up + process line fills as you scroll
const h2 = document.querySelector('.statement h2');
const words = [];
const walk = (n) => [...n.childNodes].forEach((c) => {
  if (c.nodeType === 3) {
    const f = document.createDocumentFragment();
    c.textContent.split(/(\s+)/).forEach((t) => {
      if (!t.trim()) {
        f.append(t);
        return;
      }
      const s = document.createElement('span');
      s.className = 'w';
      s.textContent = t;
      words.push(s);
      f.append(s);
    });
    c.replaceWith(f);
  } else {
    walk(c);
  }
});
h2.querySelectorAll('em').forEach((em) => {
  em.style.cssText = 'background:none;color:#c9d1dc;animation:none';
});
walk(h2);

const steps = document.querySelector('.process-steps');
const clamp = (v) => Math.max(0, Math.min(1, v));
const onScroll = () => {
  const a = clamp((innerHeight - h2.getBoundingClientRect().top) / (innerHeight * 0.55));
  words.forEach((w, i) => w.classList.toggle('on', i < a * words.length));
  const r = steps.getBoundingClientRect();
  steps.style.setProperty('--p', clamp((innerHeight * 0.7 - r.top) / r.height));
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Cursor glow + magnetic buttons
if (fine && !calm) {
  const glow = document.querySelector('.cursor-glow');
  addEventListener('pointermove', (e) => {
    glow.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
  });
  document.querySelectorAll('.button,.nav-cta').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    b.addEventListener('pointerleave', () => {
      b.style.transform = '';
    });
  });
}

// ===== Portfolio =====
const cats = ['Graphic design', 'Video editing', 'Web development', 'AI and software'];
const tabs = document.getElementById('tabs');
const gallery = document.getElementById('gallery');
const viewer = document.getElementById('viewer');
const viewerImg = viewer.querySelector('img');
const viewerCaption = viewer.querySelector('.viewer-caption');
const viewerClose = viewer.querySelector('.viewer-close');
const make = (tag, props = {}) => Object.assign(document.createElement(tag), props);

function show(cat) {
  [...tabs.children].forEach((t) => {
    const active = t.textContent === cat;
    t.setAttribute('aria-pressed', String(active));
    t.setAttribute('aria-selected', String(active));
  });
  const list = PROJECTS.filter((p) => p.category === cat);
  gallery.replaceChildren(...list.map((p, i) => {
    const card = make('figure');
    card.style.animationDelay = i * 0.08 + 's';
    const hasMedia = Boolean(p.video || p.image);
    if (p.video) {
      card.append(make('video', { src: p.video, controls: true, preload: 'metadata' }));
    } else if (p.image) {
      const img = make('img', { src: p.image, alt: p.title, loading: 'lazy' });
      img.onclick = () => {
        viewerImg.src = p.image;
        viewerImg.alt = p.title;
        viewerCaption.textContent = p.title;
        viewer.showModal();
      };
      card.append(img);
    }
    const cap = make('figcaption', { className: hasMedia ? '' : 'no-media' });
    if (!hasMedia) cap.append(make('span', { className: 'card-kicker', textContent: p.category }));
    cap.append(make('h3', { textContent: p.title }));
    if (p.status) cap.append(make('small', { textContent: p.status }));
    if (p.desc) cap.append(make('p', { textContent: p.desc }));
    if (p.features) {
      const ul = make('ul');
      p.features.forEach((f) => ul.append(make('li', { textContent: f })));
      cap.append(ul);
    }
    if (p.link) {
      cap.append(make('a', {
        href: p.link,
        target: '_blank',
        rel: 'noreferrer',
        className: 'open',
        textContent: 'View live project ↗',
      }));
    }
    card.append(cap);
    return card;
  }));
  if (!list.length) {
    gallery.append(make('p', { className: 'gallery-empty', textContent: cat + ' projects will be added soon.' }));
  }
}

cats.forEach((c) => tabs.append(make('button', {
  textContent: c,
  type: 'button',
  role: 'tab',
  onclick: () => show(c),
})));
show(cats[0]);
viewerClose.addEventListener('click', () => viewer.close());
viewer.addEventListener('click', (e) => {
  if (e.target === viewer) viewer.close();
});

// Service rows open the matching portfolio tab
document.querySelectorAll('.service-row').forEach((row, i) => {
  const go = () => {
    show(['Web development', 'AI and software', 'Graphic design'][i]);
    document.getElementById('portfolio').scrollIntoView();
  };
  row.tabIndex = 0;
  row.setAttribute('role', 'button');
  row.addEventListener('click', go);
  row.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      go();
    }
  });
});

// Expandable 11-capability catalog
const catalogToggle = document.getElementById('catalogToggle');
const serviceCatalog = document.getElementById('serviceCatalog');
if (catalogToggle && serviceCatalog) {
  catalogToggle.addEventListener('click', () => {
    const open = serviceCatalog.hasAttribute('hidden');
    serviceCatalog.toggleAttribute('hidden', !open);
    catalogToggle.setAttribute('aria-expanded', String(open));
    catalogToggle.querySelector('span').textContent = open ? '−' : '+';
    catalogToggle.firstChild.textContent = open
      ? 'Hide detailed capabilities '
      : 'Explore all 11 specialized capabilities ';
  });
}

// ===== Case studies =====
const study = make('dialog', { className: 'study' });
document.body.append(study);
study.addEventListener('click', (e) => {
  if (e.target === study) study.close();
});

function openStudy(c) {
  const box = make('div');
  box.append(
    make('button', { type: 'button', className: 'x', textContent: '✕', ariaLabel: 'Close', onclick: () => study.close() }),
    make('h2', { textContent: c.title }),
    make('small', { textContent: c.stage }),
  );
  c.parts.forEach(([h, t]) => box.append(make('h3', { textContent: h }), make('p', { textContent: t })));
  if (c.link) {
    box.append(make('a', {
      className: 'button button-gold',
      href: c.link[1],
      target: '_blank',
      rel: 'noreferrer',
      textContent: c.link[0] + ' ↗',
    }));
  }
  study.replaceChildren(box);
  study.showModal();
  study.scrollTop = 0;
}

document.querySelectorAll('.project-card').forEach((card, i) => {
  if (!CASES[i]) return;
  card.style.cursor = 'pointer';
  card.addEventListener('click', () => openStudy(CASES[i]));
  const btn = make('button', { type: 'button', className: 'read', textContent: 'Read case study' });
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    openStudy(CASES[i]);
  });
  card.append(btn);
});

// ===== Project Enquiry Brief Builder =====
const enquiryForm = document.getElementById('enquiryForm');
const copyBriefBtn = document.getElementById('copyBriefBtn');
const formStatus = document.getElementById('formStatus');
const LINKEDIN_URL = 'https://www.linkedin.com/in/vaibhav-verma-953044344/';

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const temp = make('textarea', { value: text });
  temp.style.position = 'fixed';
  temp.style.opacity = '0';
  document.body.append(temp);
  temp.select();
  document.execCommand('copy');
  temp.remove();
}

function buildBrief() {
  const data = new FormData(enquiryForm);
  const name = String(data.get('name') || '').trim();
  const org = String(data.get('org') || '').trim();
  const division = String(data.get('division') || '').trim();
  const model = String(data.get('model') || '').trim();
  const brief = String(data.get('brief') || '').trim();

  if (!name || !brief) {
    formStatus.textContent = 'Please enter your name and a short project brief first.';
    formStatus.classList.add('error');
    return null;
  }

  formStatus.classList.remove('error');
  const lines = [
    `Project Enquiry — Verenic Studio`,
    `Name: ${name}`,
    org ? `Organization / Role: ${org}` : null,
    `Division / Focus: ${division}`,
    `Engagement Model: ${model}`,
    `Project Brief:\n${brief}`,
  ].filter(Boolean);
  return lines.join('\n');
}

enquiryForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = buildBrief();
  if (!text) return;
  try {
    await copyText(text);
    formStatus.textContent = 'Project brief copied to clipboard — opening Vaibhav Verma on LinkedIn so you can paste and send.';
    window.open(LINKEDIN_URL, '_blank', 'noopener,noreferrer');
  } catch {
    formStatus.textContent = 'Opening LinkedIn — please share your project brief there.';
    window.open(LINKEDIN_URL, '_blank', 'noopener,noreferrer');
  }
});

copyBriefBtn.addEventListener('click', async () => {
  const text = buildBrief();
  if (!text) return;
  try {
    await copyText(text);
    formStatus.textContent = 'Project brief copied to your clipboard.';
  } catch {
    formStatus.textContent = 'Could not access clipboard automatically. Please copy your brief from the form.';
    formStatus.classList.add('error');
  }
});
