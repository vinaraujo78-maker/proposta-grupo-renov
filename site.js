const opening = document.querySelectorAll('.after-scroll');
const motionAllowed = !matchMedia('(prefers-reduced-motion: reduce)').matches;

function revealOpening() {
  if (scrollY > 36 || location.hash === '#portal') {
    for (const element of opening) element.classList.remove('pending');
    removeEventListener('scroll', revealOpening);
  }
}

if ('IntersectionObserver' in window && motionAllowed) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove('pending');
        observer.unobserve(entry.target);
      }
    }
  });

  for (const block of document.querySelectorAll('.reveal')) {
    if (block.classList.contains('after-scroll')) {
      block.classList.add('pending');
      continue;
    }

    const parts = block.querySelectorAll(
      ':scope > h2, :scope > h3, :scope > h4, :scope > p, :scope > li, ' +
      ':scope > img, :scope > figcaption, :scope > .service-icon, :scope > .tech-labels, ' +
      ':scope > ol > li, :scope > .audit-grid > li, :scope > div > h3, ' +
      ':scope > div > h4, :scope > div > p, :scope > div > ol > li'
    );
    for (const part of parts.length ? parts : [block]) {
      part.classList.add('reveal-piece');
      if (part.getBoundingClientRect().top >= innerHeight) {
        part.classList.add('pending');
        observer.observe(part);
      }
    }
  }

  addEventListener('scroll', revealOpening, { passive: true });
  revealOpening();
}
