/**
 * Plugin for native app behavior
 * Prevents web behaviors that are not desired in native apps
 *
 * IMPORTANT: Use passive: true whenever possible for better performance
 * Only use passive: false when absolutely necessary to prevent default behavior
 */

export default defineNuxtPlugin(() => {
  if (typeof window === 'undefined') return;

  // Prevent context menu (long press menu)
  document.addEventListener('contextmenu', (e) => {
    const target = e.target as HTMLElement;
    if (
      target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.isContentEditable
    ) {
      return;
    }
    e.preventDefault();
  }, { passive: false });

  // Prevent pinch-to-zoom gesture (iOS Safari only)
  document.addEventListener('gesturestart', (e) => {
    e.preventDefault();
  }, { passive: false });

  document.addEventListener('gesturechange', (e) => {
    e.preventDefault();
  }, { passive: false });

  document.addEventListener('gestureend', (e) => {
    e.preventDefault();
  }, { passive: false });

  // Prevent text selection while dragging
  document.addEventListener('selectstart', (e) => {
    const target = e.target as HTMLElement;
    if (
      target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.isContentEditable ||
      target.classList.contains('selectable')
    ) {
      return;
    }
    e.preventDefault();
  });

  // Prevent element dragging
  document.addEventListener('dragstart', (e) => {
    const target = e.target as HTMLElement;
    if (!target.hasAttribute('draggable') || target.getAttribute('draggable') !== 'true') {
      e.preventDefault();
    }
  });

  // Disable image callout on iOS via CSS
  const style = document.createElement('style');
  style.textContent = `
    img, a, button {
      -webkit-touch-callout: none;
    }
  `;
  document.head.appendChild(style);

  console.log('Native behavior plugin initialized');
});
