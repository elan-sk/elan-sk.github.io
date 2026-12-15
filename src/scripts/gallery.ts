const dialog = document.querySelector<HTMLDialogElement>('[data-gallery]');

if (dialog) {
  const title = dialog.querySelector<HTMLElement>('[data-gallery-title]')!;
  const viewport = dialog.querySelector<HTMLElement>('[data-gallery-viewport]')!;
  const dots = dialog.querySelector<HTMLElement>('[data-gallery-dots]')!;
  const counter = dialog.querySelector<HTMLElement>('[data-gallery-counter]')!;
  const nav = dialog.querySelector<HTMLElement>('[data-gallery-nav]')!;
  const prev = dialog.querySelector<HTMLButtonElement>('[data-gallery-prev]')!;
  const next = dialog.querySelector<HTMLButtonElement>('[data-gallery-next]')!;
  const SWIPE_DISTANCE = 50;
  const CLICK_TOLERANCE = 6;

  let slides: HTMLElement[] = [];
  let current = 0;
  let opener: HTMLElement | null = null;
  let projectId = '';
  const copy = dialog.querySelector<HTMLButtonElement>('[data-gallery-copy]')!;
  const copyLabel = copy.querySelector<HTMLElement>('[data-gallery-copy-label]')!;
  const HASH_PATTERN = /^#proyecto\/([a-z0-9-]+)(?:\/(\d+))?$/;

  const syncHash = () => {
    if (!dialog.open || !projectId) return;
    const suffix = slides.length > 1 && current > 0 ? `/${current + 1}` : '';
    history.replaceState(null, '', `${location.pathname}${location.search}#proyecto/${projectId}${suffix}`);
  };
  let pointerStart: number | null = null;
  let pointerMoved = 0;

  const animationFiles = new Map<string, Promise<Blob>>();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const loadAnimation = (url: string) => {
    let file = animationFiles.get(url);
    if (!file) {
      file = fetch(url).then((response) => response.blob());
      animationFiles.set(url, file);
    }
    return file;
  };

  const stopAnimation = (image: HTMLImageElement) => {
    if (image.src.startsWith('blob:')) URL.revokeObjectURL(image.src);
    image.removeAttribute('src');
    delete image.dataset.playing;
  };

  const playAnimation = async (image: HTMLImageElement) => {
    if (reducedMotion.matches) {
      image.src = image.dataset.still!;
      return;
    }
    const turn = String(Number(image.dataset.turn ?? '0') + 1);
    image.dataset.turn = turn;
    image.dataset.playing = 'true';
    const file = await loadAnimation(image.dataset.animation!);
    if (image.dataset.turn === turn && image.dataset.playing) image.src = URL.createObjectURL(file);
  };

  const syncAnimations = () => {
    slides.forEach((slide, position) => {
      const image = slide.querySelector<HTMLImageElement>('img[data-animation]');
      if (!image) return;
      stopAnimation(image);
      if (position === current) void playAnimation(image);
    });
  };

  const zoomedMedia = () => viewport.querySelector<HTMLElement>('.gallery-slide__media[data-zoomed="true"]');

  const setOrigin = (media: HTMLElement, event: PointerEvent | MouseEvent) => {
    const box = media.getBoundingClientRect();
    const x = Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1) * 100;
    const y = Math.min(Math.max((event.clientY - box.top) / box.height, 0), 1) * 100;
    media.style.setProperty('--zoom-x', `${x}%`);
    media.style.setProperty('--zoom-y', `${y}%`);
  };

  const resetZoom = () => {
    viewport.querySelectorAll<HTMLElement>('.gallery-slide__media[data-zoomed="true"]').forEach((media) => {
      media.dataset.zoomed = 'false';
    });
  };

  const show = (index: number, direction: 'next' | 'prev' = 'next') => {
    if (index < 0 || index >= slides.length) return;
    resetZoom();
    current = index;
    const focused = document.activeElement;
    prev.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    if (focused === prev && prev.disabled) next.focus();
    if (focused === next && next.disabled) prev.focus();
    slides.forEach((slide, position) => {
      slide.hidden = position !== current;
      slide.dataset.direction = direction;
      slide.setAttribute('aria-label', `${position + 1} de ${slides.length}`);
    });
    dots.querySelectorAll('button').forEach((dot, position) => dot.setAttribute('aria-current', String(position === current)));
    counter.textContent = `${current + 1} / ${slides.length}`;
    syncAnimations();
    syncHash();
  };

  const open = (trigger: HTMLElement, startIndex = 0) => {
    const card = trigger.closest('[data-project]');
    const template = card?.querySelector<HTMLTemplateElement>('template[data-gallery-slides]');
    if (!card || !template) return;

    opener = trigger;
    projectId = card.getAttribute('data-project-id') ?? '';
    title.textContent = card.getAttribute('data-project') ?? '';
    viewport.replaceChildren(template.content.cloneNode(true));
    slides = [...viewport.querySelectorAll<HTMLElement>('.gallery-slide')];
    slides.forEach((slide) => slide.setAttribute('role', 'group'));

    const single = slides.length < 2;
    nav.hidden = single;
    prev.hidden = single;
    next.hidden = single;
    dots.replaceChildren(
      ...slides.map((_, position) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Ir a la imagen ${position + 1}`);
        dot.addEventListener('click', () => show(position, position < current ? 'prev' : 'next'));
        return dot;
      }),
    );

    dialog.showModal();
    show(Math.min(Math.max(startIndex, 0), slides.length - 1));
  };

  const openFromHash = () => {
    const match = HASH_PATTERN.exec(location.hash);
    if (!match) return;
    const card = document.querySelector<HTMLElement>(`article[data-project-id="${match[1]}"]`);
    const trigger = card?.querySelector<HTMLElement>('[data-gallery-open]');
    if (!card || !trigger) return;
    if (dialog.open) dialog.close();
    card.scrollIntoView({ block: 'center', behavior: 'instant' });
    open(trigger, Number(match[2] ?? '1') - 1);
  };

  let copyTimer: number | undefined;
  copy.addEventListener('click', async () => {
    syncHash();
    const slide = slides.length > 1 && current > 0 ? `?imagen=${current + 1}` : '';
    let copied = true;
    try {
      await navigator.clipboard.writeText(`${location.origin}/proyecto/${projectId}/${slide}`);
    } catch {
      copied = false;
    }
    copyLabel.textContent = copied ? 'Enlace copiado' : 'Copie la dirección del navegador';
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => (copyLabel.textContent = 'Copiar enlace'), 2200);
  });

  window.addEventListener('hashchange', () => {
    if (HASH_PATTERN.test(location.hash)) openFromHash();
    else if (dialog.open) dialog.close();
  });
  openFromHash();

  document.addEventListener('click', (event) => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[data-project-link]');
    if (!link) return;
    const card = document.querySelector<HTMLElement>(`article[data-project-id="${link.dataset.projectLink}"]`);
    const trigger = card?.querySelector<HTMLElement>('[data-gallery-open]');
    if (!card || !trigger) return;
    event.preventDefault();
    card.scrollIntoView({ block: 'center', behavior: 'instant' });
    open(trigger);
  });

  document.addEventListener('click', (event) => {
    const trigger = (event.target as HTMLElement).closest<HTMLElement>('[data-gallery-open]');
    if (trigger) open(trigger);
  });

  prev.addEventListener('click', () => show(current - 1, 'prev'));
  next.addEventListener('click', () => show(current + 1, 'next'));
  dialog.querySelector('[data-gallery-close]')!.addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('keydown', (event) => {
    if (slides.length < 2) return;
    if (event.key === 'ArrowRight') show(current + 1, 'next');
    if (event.key === 'ArrowLeft') show(current - 1, 'prev');
  });

  viewport.addEventListener('pointerdown', (event) => {
    pointerStart = event.clientX;
    pointerMoved = 0;
  });

  viewport.addEventListener('pointermove', (event) => {
    if (pointerStart !== null) pointerMoved = Math.max(pointerMoved, Math.abs(event.clientX - pointerStart));
    const media = zoomedMedia();
    if (media && media.contains(event.target as Node)) setOrigin(media, event);
  });

  viewport.addEventListener('click', (event) => {
    const image = (event.target as HTMLElement).closest('.gallery-slide__media img');
    const media = image?.closest<HTMLElement>('.gallery-slide__media');
    if (!media || pointerMoved > CLICK_TOLERANCE) return;
    const zoomed = media.dataset.zoomed === 'true';
    if (!zoomed) {
      setOrigin(media, event);
      const zoomWidth = `${Math.round(media.getBoundingClientRect().width * 2.2)}px`;
      media.querySelectorAll('source, img').forEach((element) => element.setAttribute('sizes', zoomWidth));
    }
    media.dataset.zoomed = String(!zoomed);
  });

  viewport.addEventListener('pointerup', (event) => {
    if (pointerStart === null || slides.length < 2 || zoomedMedia()) {
      pointerStart = null;
      return;
    }
    const distance = event.clientX - pointerStart;
    pointerStart = null;
    if (Math.abs(distance) < SWIPE_DISTANCE) return;
    if (distance < 0) show(current + 1, 'next');
    else show(current - 1, 'prev');
  });

  dialog.addEventListener('close', () => {
    if (HASH_PATTERN.test(location.hash)) history.replaceState(null, '', `${location.pathname}${location.search}`);
    projectId = '';
    viewport.querySelectorAll<HTMLImageElement>('img[data-animation]').forEach(stopAnimation);
    viewport.replaceChildren();
    opener?.focus();
  });
}
