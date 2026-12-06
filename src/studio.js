import { animate, inView } from 'motion';

const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menu'}));const modal=document.querySelector('dialog');document.querySelector('#game-details').addEventListener('click',()=>modal.showModal());modal.querySelector('.close').addEventListener('click',()=>modal.close());modal.addEventListener('click',e=>{const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()});document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});let count=0;document.querySelectorAll('.reel').forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.type!==button.dataset.filter;if(!card.hidden)count++});document.querySelector('#filter-status').textContent=`Showing ${count} ${button.dataset.filter==='all'?'studio':button.dataset.filter==='experiments'?'experiment':button.dataset.filter} update${count===1?'':'s'}.`}));document.querySelector('#year').textContent=new Date().getFullYear();
const projectDialog=document.querySelector('#project-dialog');const defaultDesc='A game created by VYRA Games. For gameplay, download availability and installation details, get in touch with the studio on Instagram.';document.querySelectorAll('.more-game').forEach(b=>b.addEventListener('click',()=>{document.querySelector('#project-eyebrow').textContent=b.dataset.eyebrow||'From the VYRA catalogue';document.querySelector('#project-title').textContent=b.dataset.title;document.querySelector('#project-description').textContent=b.dataset.description||defaultDesc;const img=document.querySelector('#project-image');img.src=b.dataset.image;img.alt=b.dataset.title+' game cover';const secondaryCta=document.querySelector('#project-secondary-cta');if(b.dataset.ctaUrl){secondaryCta.href=b.dataset.ctaUrl;secondaryCta.textContent=b.dataset.ctaLabel||'See it in action';secondaryCta.hidden=false}else{secondaryCta.hidden=true}projectDialog.showModal()}));projectDialog.querySelector('.close').addEventListener('click',()=>projectDialog.close());projectDialog.addEventListener('click',e=>{const r=projectDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)projectDialog.close()});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReducedMotion) {
  const studioEase = [0.22, 1, 0.36, 1];
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    animate(heroContent, { opacity: [0, 1], y: [14, 0] }, { duration: 0.65, ease: studioEase });
  }

  document.querySelectorAll('main > section, footer').forEach((section) => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(24px)';
    inView(
      section,
      () => {
        if (section.dataset.revealed) return;
        section.dataset.revealed = '1';
        animate(
          section,
          { opacity: [0, 1], y: [24, 0] },
          { duration: 0.65, ease: studioEase }
        );
      },
      { amount: 'some', margin: '0px 0px -60px 0px' }
    );
  });
}

const leoNotifyForm = document.querySelector('#leo-notify-form');
if (leoNotifyForm) {
  const emailInput = document.querySelector('#leo-notify-email');
  const statusEl = document.querySelector('#leo-notify-status');
  const submitBtn = leoNotifyForm.querySelector('button[type="submit"]');

  leoNotifyForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      statusEl.textContent = 'Please enter a valid email address.';
      statusEl.className = 'notify-status err';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Saving...';
    statusEl.textContent = '';
    statusEl.className = 'notify-status';

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          game: 'LEO: The Game',
          platformPreference: 'Android',
          consentAccepted: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to sign up right now. Please try again.');
      }
      statusEl.textContent = data.message || "You're on the list for LEO: The Game launch updates!";
      statusEl.className = 'notify-status ok';
      emailInput.value = '';
    } catch (err) {
      statusEl.textContent = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      statusEl.className = 'notify-status err';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Notify Me';
    }
  });
}

const leoMilestones = {
  concept: {
    name: 'Concept',
    status: 'Completed',
    desc: 'Café setting, visual tone, character silhouettes, and Tamil cinema-inspired action direction finalized.',
  },
  prototype: {
    name: 'Prototype',
    status: 'Completed',
    desc: 'Core top-down movement, café brawling loop, and early playable gameplay previews built and shared.',
  },
  alpha: {
    name: 'Alpha',
    status: 'In Progress',
    desc: 'Expanding combat encounters, enemy AI, visual polish, and responsive mobile touch controls.',
  },
  beta: {
    name: 'Beta',
    status: 'Upcoming',
    desc: 'Community playtesting, Android performance tuning, and final release preparation ahead of launch.',
  },
};

const milestoneButtons = document.querySelectorAll('.milestone-btn');
if (milestoneButtons.length) {
  const nameEl = document.querySelector('#leo-milestone-name');
  const statusEl = document.querySelector('#leo-milestone-status');
  const descEl = document.querySelector('#leo-milestone-desc');

  milestoneButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = leoMilestones[btn.dataset.milestone];
      if (!data) return;
      milestoneButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('selected', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (nameEl) nameEl.textContent = data.name;
      if (statusEl) statusEl.textContent = data.status;
      if (descEl) descEl.textContent = data.desc;
    });
  });
}


