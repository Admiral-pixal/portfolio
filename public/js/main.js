gsap.registerPlugin(ScrollTrigger, TextPlugin);

const introScreen = document.getElementById('intro-screen');
const introBar = document.getElementById('intro-bar');
const introPercent = document.getElementById('intro-percent');
const introCircle = document.getElementById('intro-circle');

const introTL = gsap.timeline();

introTL
  .to('.intro-tag', { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', delay: 0.2 })
  .from('.intro-word', { y: '100%', duration: 0.7, stagger: 0.15, ease: 'power4.out' }, '-=0.2')
  .to('.intro-sub', { opacity: 1, duration: 0.4, ease: 'power3.out' }, '-=0.2')
  .to('.intro-bar-label', { opacity: 1, duration: 0.3 }, '-=0.1')
  .to(introBar, {
    width: '100%',
    duration: 1.8,
    ease: 'power1.inOut',
    onUpdate: function() {
      const pct = Math.round(this.progress() * 100);
      introPercent.textContent = pct;
    }
  }, '-=0.1')
  .to(introCircle, {
    clipPath: 'circle(150% at 50% 50%)',
    duration: 0.9,
    ease: 'power4.in',
    onStart: () => {
      gsap.to('.intro-inner', { opacity: 0, scale: 0.95, duration: 0.3, ease: 'power2.in' });
    },
    onComplete: () => {
      introScreen.style.display = 'none';
      document.body.classList.add('intro-done');
      startPortfolio();
    }
  });

function startPortfolio() {

const cursor = document.getElementById('cursor');
const trail = document.getElementById('cursor-trail');
let mouseX = 0, mouseY = 0, trailX = 0, trailY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  gsap.set(cursor, { x: mouseX, y: mouseY });
});

(function animateTrail() {
  trailX += (mouseX - trailX) * 0.1;
  trailY += (mouseY - trailY) * 0.1;
  gsap.set(trail, { x: trailX, y: trailY });
  requestAnimationFrame(animateTrail);
})();

const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = Array.from({ length: 55 }, () => ({
  x: Math.random() * canvas.width, y: Math.random() * canvas.height,
  vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
  size: Math.random() * 1.1 + 0.3, opacity: Math.random() * 0.3 + 0.05,
}));

(function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(127,255,178,${p.opacity})`; ctx.fill();
  });
  particles.forEach((p, i) => {
    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j], d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < 100) {
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = `rgba(127,255,178,${0.045 * (1 - d / 100)})`; ctx.lineWidth = 0.4; ctx.stroke();
      }
    }
  });
  requestAnimationFrame(drawParticles);
})();

window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });
window.addEventListener('scroll', () => document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50));

const photoVersions = {
  hero: {
    filter: 'grayscale(100%) contrast(1.15) brightness(0.82)',
    overlay: 'linear-gradient(135deg, rgba(127,255,178,0.06) 0%, transparent 60%)',
    frameColor: '#7fffb2',
    hudColor: '#7fffb2',
    tag: '// HERO MODE',
    sub: 'Full Stack Developer',
    version: 'v1.0',
    hudStatus: 'STATUS: ACTIVE',
    transform: 'scale(1)',
  },
  about: {
    filter: 'grayscale(100%) contrast(1.2) brightness(0.75) sepia(0.3)',
    overlay: 'linear-gradient(135deg, rgba(0,201,255,0.12) 0%, transparent 60%)',
    frameColor: '#00c9ff',
    hudColor: '#00c9ff',
    tag: '// ABOUT MODE',
    sub: 'Systems Builder',
    version: 'v2.0',
    hudStatus: 'MODE: BUILDER',
    transform: 'scale(1.04)',
  },
  projects: {
    filter: 'grayscale(100%) contrast(1.35) brightness(0.7) invert(0.08)',
    overlay: 'linear-gradient(135deg, rgba(255,95,255,0.08) 0%, transparent 60%)',
    frameColor: '#ff5fff',
    hudColor: '#ff5fff',
    tag: '// PROJECT MODE',
    sub: 'Shipping Products',
    version: 'v3.0',
    hudStatus: 'MODE: SHIPPING',
    transform: 'scale(1.06) translateY(-10px)',
  },
  contact: {
    filter: 'grayscale(60%) contrast(1.1) brightness(0.88)',
    overlay: 'linear-gradient(135deg, rgba(255,204,0,0.07) 0%, transparent 60%)',
    frameColor: '#ffcc00',
    hudColor: '#ffcc00',
    tag: '// CONTACT MODE',
    sub: 'Let\'s Work Together',
    version: 'v4.0',
    hudStatus: 'MODE: OPEN',
    transform: 'scale(1.02)',
  },
};

function applyPhotoVersion(key) {
  const v = photoVersions[key];
  const photo = document.getElementById('hero-photo');
  const overlay = document.getElementById('photo-overlay');
  const frames = document.querySelectorAll('.photo-frame');
  const huds = document.querySelectorAll('.hud-line');
  const labelTag = document.getElementById('label-tag');
  const labelSub = document.getElementById('label-sub');
  const version = document.getElementById('photo-version');
  const hudStatus = document.getElementById('hud-status');

  gsap.to(photo, { filter: v.filter, duration: 0.9, ease: 'power2.inOut' });
  gsap.to(photo, { css: { transform: v.transform }, duration: 0.9, ease: 'power2.inOut' });

  overlay.style.background = v.overlay;

  frames.forEach(f => { f.style.borderColor = v.frameColor; });
  huds.forEach(h => { h.style.color = v.hudColor; });

  gsap.to([labelTag, labelSub, version], { opacity: 0, y: -8, duration: 0.3, onComplete: () => {
    labelTag.textContent = v.tag;
    labelTag.style.color = v.frameColor;
    labelSub.textContent = v.sub;
    version.textContent = v.version;
    version.style.color = v.frameColor;
    hudStatus.textContent = v.hudStatus;
    gsap.to([labelTag, labelSub, version], { opacity: 1, y: 0, duration: 0.4 });
  }});
}

const sections = ['hero', 'about', 'projects', 'contact'];
sections.forEach(id => {
  ScrollTrigger.create({
    trigger: `#${id}`,
    start: 'top 55%',
    end: 'bottom 45%',
    onEnter: () => applyPhotoVersion(id),
    onEnterBack: () => applyPhotoVersion(id),
  });
});

const roles = ['Full Stack Developer', 'Startup Founder', 'Systems Builder', 'Fintech Engineer', 'Language Designer'];
let roleIndex = 0, charIndex = 0, deleting = false;
const typedEl = document.getElementById('typed-role');

function typeRole() {
  const current = roles[roleIndex];
  if (!deleting) {
    typedEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) { deleting = true; setTimeout(typeRole, 2000); return; }
  } else {
    typedEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
  }
  setTimeout(typeRole, deleting ? 38 : 75);
}

gsap.from('.photo-wrap', { x: -80, opacity: 0, duration: 1.2, delay: 0.2, ease: 'power3.out' });
gsap.from('.photo-frame', { scale: 0, opacity: 0, duration: 0.5, stagger: 0.1, delay: 0.9, ease: 'back.out(2)' });
gsap.from('.hud-line', { opacity: 0, x: -10, duration: 0.4, stagger: 0.12, delay: 1.2, ease: 'power2.out' });

gsap.timeline()
  .to('.hero-tag', { opacity: 1, duration: 0.6, delay: 0.4, ease: 'power3.out' })
  .from('.hero-title .line', { y: 55, opacity: 0, duration: 0.8, stagger: 0.2, ease: 'power4.out' }, '-=0.2')
  .to('.hero-role', { opacity: 1, duration: 0.5, ease: 'power3.out', onComplete: () => setTimeout(typeRole, 300) }, '-=0.2')
  .to('.hero-sub', { opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.2')
  .to('.hero-cta', { opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.2')
  .to('.hero-stats-row', { opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.2')
  .to('.scroll-indicator', { opacity: 1, duration: 0.4 }, '-=0.1');

gsap.from('#about .section-tag, #about .section-title, #about .about-text, #about .about-stats', {
  scrollTrigger: { trigger: '#about', start: 'top 70%' },
  y: 40, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out'
});

gsap.from('.terminal-card', {
  scrollTrigger: { trigger: '.terminal-card', start: 'top 85%' },
  y: 30, opacity: 0, duration: 0.7, ease: 'power3.out'
});

gsap.from('.skill-card', {
  scrollTrigger: { trigger: '.skills-3d-container', start: 'top 88%' },
  y: 20, opacity: 0, duration: 0.45, stagger: 0.06, ease: 'power3.out'
});

document.querySelectorAll('.stat-num').forEach(el => {
  ScrollTrigger.create({
    trigger: el, start: 'top 88%',
    onEnter: () => gsap.to({ val: 0 }, {
      val: parseInt(el.dataset.target), duration: 1.5, ease: 'power2.out',
      onUpdate: function() { el.textContent = Math.floor(this.targets()[0].val); }
    })
  });
});

gsap.from('#projects .section-tag, #projects .section-title, .filter-tabs', {
  scrollTrigger: { trigger: '#projects', start: 'top 70%' },
  y: 30, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out'
});

gsap.from('#contact .section-tag, #contact .section-title, #contact .contact-sub, #contact .contact-info', {
  scrollTrigger: { trigger: '#contact', start: 'top 70%' },
  y: 35, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out'
});

gsap.from('.contact-form-card', {
  scrollTrigger: { trigger: '.contact-form-card', start: 'top 85%' },
  y: 30, opacity: 0, duration: 0.7, ease: 'power3.out'
});

async function loadProjects() {
  try {
    const res = await fetch('/api/projects');
    const projects = await res.json();
    renderProjects(projects, 'all');
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProjects(projects, btn.dataset.filter);
      });
    });
  } catch {
    document.getElementById('projects-grid').innerHTML = '<p style="color:var(--muted);font-size:0.82rem">Could not load projects.</p>';
  }
}

function renderProjects(projects, filter) {
  const grid = document.getElementById('projects-grid');
  const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter);
  grid.innerHTML = '';
  filtered.forEach((p, i) => {
    const techs = p.tech.split(',').map(t => `<span class="tech-tag">${t.trim()}</span>`).join('');
    const links = [
      p.live_url ? `<a href="${p.live_url}" class="project-link" target="_blank">↗ Live</a>` : '',
      p.github_url ? `<a href="${p.github_url}" class="project-link" target="_blank">⌥ GitHub</a>` : ''
    ].filter(Boolean).join('');

    const card = document.createElement('div');
    card.className = `project-card${p.featured ? ' featured' : ''}`;
    card.innerHTML = `
      <div class="project-meta">
        <span class="project-category">${p.category}</span>
        ${p.featured ? '<span class="project-featured-badge">Featured</span>' : ''}
      </div>
      <h3 class="project-title">${p.title}</h3>
      <p class="project-desc">${p.description}</p>
      <div class="project-tech">${techs}</div>
      ${links ? `<div class="project-links">${links}</div>` : ''}
      <div class="project-num">0${i + 1}</div>
    `;
    grid.appendChild(card);

    gsap.from(card, { y: 35, opacity: 0, duration: 0.5, delay: i * 0.07, ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 92%' }
    });

    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, { x: x * 6, rotateY: x * 5, rotateX: -y * 5, duration: 0.4, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { x: 0, rotateY: 0, rotateX: 0, duration: 0.6, ease: 'elastic.out(1,0.5)' });
    });
  });
}

loadProjects();

document.getElementById('send-btn').addEventListener('click', async () => {
  const name = document.getElementById('f-name').value.trim();
  const email = document.getElementById('f-email').value.trim();
  const subject = document.getElementById('f-subject').value.trim();
  const message = document.getElementById('f-message').value.trim();
  const status = document.getElementById('form-status');
  const btn = document.getElementById('send-btn');

  if (!name || !email || !subject || !message) {
    status.textContent = 'Please fill in all fields.';
    status.className = 'form-status error';
    return;
  }

  btn.textContent = 'Sending...'; btn.disabled = true;
  try {
    const res = await fetch('/api/contact', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, subject, message })
    });
    const data = await res.json();
    if (data.success) {
      status.textContent = "Message sent! I'll get back to you soon.";
      status.className = 'form-status success';
      ['f-name','f-email','f-subject','f-message'].forEach(id => document.getElementById(id).value = '');
    } else throw new Error();
  } catch {
    status.textContent = 'Something went wrong. Please try again.';
    status.className = 'form-status error';
  }
  btn.textContent = 'Send Message'; btn.disabled = false;
});
}
