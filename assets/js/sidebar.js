document.addEventListener('DOMContentLoaded', () => {
  const layout = document.querySelector('.content-layout.has-sidebar');
  if (!layout) return;

  const sidebar = layout.querySelector('.sidebar');
  const openButton = layout.querySelector('.sidebar-open-button');
  const closeButton = layout.querySelector('.sidebar-close-button');
  const backdrop = layout.querySelector('.sidebar-backdrop');
  const narrowWindow = window.matchMedia('(max-width: 768px)');
  const dragThreshold = 6;
  let drag = null;
  let dragged = false;
  let buttonPosition = null;

  const positionOpenButton = () => {
    if (!narrowWindow.matches || layout.classList.contains('sidebar-mobile-open')) return;

    // Zoom and wide content can make the layout wider than the visible area.
    const viewport = window.visualViewport;
    const left = viewport?.offsetLeft ?? 0;
    const top = viewport?.offsetTop ?? 0;
    const viewportWidth = viewport?.width ?? document.documentElement.clientWidth;
    const viewportHeight = viewport?.height ?? document.documentElement.clientHeight;
    // At high zoom, leave room to move the button instead of wrapping the label.
    openButton.classList.toggle('sidebar-icon-only', viewportWidth < 200);
    openButton.style.setProperty('--sidebar-button-max-width', `${viewportWidth}px`);

    const { width, height } = openButton.getBoundingClientRect();
    const maxX = left + viewportWidth - width;
    const maxY = top + viewportHeight - height;
    const x = Math.max(left, Math.min(buttonPosition?.x ?? left + 16, maxX));
    const y = Math.max(top, Math.min(buttonPosition?.y ?? maxY - 16, maxY));

    openButton.style.setProperty('--sidebar-button-inset', `${y}px auto auto ${x}px`);
  };

  openButton.addEventListener('pointerdown', (event) => {
    if (!narrowWindow.matches || !event.isPrimary || event.button !== 0) return;

    const { left, top } = openButton.getBoundingClientRect();
    drag = { id: event.pointerId, startX: event.clientX, startY: event.clientY, left, top };
    dragged = false;
    openButton.setPointerCapture(event.pointerId);
  });

  openButton.addEventListener('pointermove', (event) => {
    if (drag?.id !== event.pointerId) return;

    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!dragged && Math.hypot(dx, dy) < dragThreshold) return;

    dragged = true;
    buttonPosition = { x: drag.left + dx, y: drag.top + dy };
    positionOpenButton();
  });

  // Keep a fast drag from starting a fling that consumes the next tap.
  openButton.addEventListener('touchmove', (event) => {
    if (drag && dragged && event.cancelable) event.preventDefault();
  }, { passive: false });

  // Pointer capture ends on release or cancellation, even outside the button.
  openButton.addEventListener('lostpointercapture', (event) => {
    if (drag?.id === event.pointerId) drag = null;
  });

  window.addEventListener('resize', positionOpenButton);
  window.visualViewport?.addEventListener('resize', positionOpenButton);
  window.visualViewport?.addEventListener('scroll', positionOpenButton);

  const setSidebarOpen = (isOpen, shouldMoveFocus = true) => {
    const isNarrow = narrowWindow.matches;

    layout.classList.toggle('sidebar-collapsed', !isNarrow && !isOpen);
    layout.classList.toggle('sidebar-mobile-open', isNarrow && isOpen);
    document.body.classList.toggle('sidebar-scroll-locked', isNarrow && isOpen);

    openButton.setAttribute('aria-expanded', String(isOpen));
    closeButton.setAttribute('aria-expanded', String(isOpen));
    sidebar.setAttribute('aria-hidden', String(!isOpen));

    if (isNarrow && !isOpen) positionOpenButton();

    if (shouldMoveFocus && isOpen) {
      closeButton.focus();
    } else if (shouldMoveFocus && !isOpen) {
      openButton.focus();
    }
  };

  openButton.addEventListener('click', (event) => {
    // A drag can generate a click on release. Keyboard clicks have detail 0.
    if (narrowWindow.matches && dragged && event.detail > 0) return;
    setSidebarOpen(true);
  });
  closeButton.addEventListener('click', () => setSidebarOpen(false));
  backdrop.addEventListener('click', () => setSidebarOpen(false));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && layout.classList.contains('sidebar-mobile-open')) {
      setSidebarOpen(false);
    }
  });

  narrowWindow.addEventListener('change', (event) => {
    drag = null;
    dragged = false;
    setSidebarOpen(!event.matches, false);
  });

  // Wide windows start expanded; narrow windows start closed.
  setSidebarOpen(!narrowWindow.matches, false);
});
