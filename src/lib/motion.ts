let revealObserver: IntersectionObserver | undefined;

/** Rechecks content after an expandable case study becomes visible. */
export function refreshMotion() {
  if (!revealObserver) return;
  document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)').forEach((element) => revealObserver?.observe(element));
}

/** Applies a restrained opacity reveal. Layout and content never depend on animation support. */
export function initMotion(root: HTMLElement, reduced: boolean): () => void {
  const progress = root.querySelector<HTMLElement>('.reading-progress > span');
  const updateProgress = () => {
    if (!progress) return;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`;
  };
  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  if (reduced || !('IntersectionObserver' in window)) {
    root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => element.classList.add('is-in'));
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }

  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -5% 0px', threshold: 0.08 });

  root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => revealObserver?.observe(element));

  const magnets = [...root.querySelectorAll<HTMLElement>('[data-magnetic]')];
  const tilts = [...root.querySelectorAll<HTMLElement>('[data-tilt]')];
  const hero = root.querySelector<HTMLElement>('.hero');
  const moveSpotlight = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    hero?.style.setProperty('--pointer-x', `${event.clientX - box.left}px`);
    hero?.style.setProperty('--pointer-y', `${event.clientY - box.top}px`);
  };
  hero?.addEventListener('pointermove', moveSpotlight);
  const moveMagnet = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    const target = (event.currentTarget as HTMLElement);
    const box = target.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    target.style.setProperty('--mx', `${x * 7}px`);
    target.style.setProperty('--my', `${y * 7}px`);
    target.classList.add('is-magnetic');
  };
  const resetMagnet = (event: PointerEvent) => {
    const target = event.currentTarget as HTMLElement;
    target.style.setProperty('--mx', '0px');
    target.style.setProperty('--my', '0px');
    target.classList.remove('is-magnetic');
  };
  const moveTilt = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    const target = event.currentTarget as HTMLElement;
    const box = target.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    target.style.setProperty('--rx', `${-y * 5}deg`);
    target.style.setProperty('--ry', `${x * 5}deg`);
    target.classList.add('is-tilting');
  };
  const resetTilt = (event: PointerEvent) => {
    const target = event.currentTarget as HTMLElement;
    target.style.setProperty('--rx', '0deg');
    target.style.setProperty('--ry', '0deg');
    target.classList.remove('is-tilting');
  };
  magnets.forEach((el) => { el.addEventListener('pointermove', moveMagnet); el.addEventListener('pointerleave', resetMagnet); });
  tilts.forEach((el) => { el.addEventListener('pointermove', moveTilt); el.addEventListener('pointerleave', resetTilt); });

  return () => {
    magnets.forEach((el) => { el.removeEventListener('pointermove', moveMagnet); el.removeEventListener('pointerleave', resetMagnet); });
    tilts.forEach((el) => { el.removeEventListener('pointermove', moveTilt); el.removeEventListener('pointerleave', resetTilt); });
    window.removeEventListener('scroll', updateProgress);
    window.removeEventListener('resize', updateProgress);
    revealObserver?.disconnect();
    revealObserver = undefined;
    hero?.removeEventListener('pointermove', moveSpotlight);
  };
}
