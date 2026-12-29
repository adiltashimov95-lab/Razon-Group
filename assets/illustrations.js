// WebKit can send pointermove as the page scrolls under a stationary mouse.
// Its movementX/Y can also be zero on real moves. Compare viewport coordinates
// once, before either native or React card handlers run. No layout reads.
let lastX, lastY, moved;
window.addEventListener("pointermove", event => {
  moved = event.clientX !== lastX || event.clientY !== lastY;
  lastX = event.clientX;
  lastY = event.clientY;
}, {capture: true, passive: true});

export function isHoverMove(event) {
  return moved && !event.buttons && event.pointerType !== "touch";
}

// A single interaction can fire pointer, focus and click events. Keep one
// illustration playing, without restarting CSS by forcing a layout read.
let stopCurrent;

export function bindIllustration(target, artwork, activeClass) {
  let inside = false;
  let timer;
  const visibility = window.IntersectionObserver && new IntersectionObserver(entries => {
    if (!entries[entries.length - 1].isIntersecting) stop();
  });

  function stop() {
    clearTimeout(timer);
    visibility?.disconnect();
    artwork.classList.remove(activeClass);
    if (stopCurrent === stop) stopCurrent = null;
  }

  function play() {
    if (stopCurrent === stop) return;
    stopCurrent?.();
    stopCurrent = stop;
    artwork.classList.add(activeClass);
    visibility?.observe(target);
    timer = setTimeout(stop, 3200);
  }

  // Scrolling a card under a stationary pointer also fires pointerenter.
  // Wait for the first real move inside it, and ignore touch scrolling.
  function move(event) {
    if (inside || !isHoverMove(event)) return;
    inside = true;
    play();
  }
  function leave() { inside = false; }
  function focus(event) {
    if (event.target.matches(":focus-visible")) play();
  }
  function click() {
    if (stopCurrent !== stop) return play();
    // The explicit replay button also works on a second tap.
    if (target === artwork && artwork.getAnimations) {
      for (const animation of artwork.getAnimations({subtree: true})) {
        if (animation.animationName) animation.currentTime = 0;
      }
      clearTimeout(timer);
      timer = setTimeout(stop, 3200);
    }
  }

  const events = { pointermove: move, pointerleave: leave, focusin: focus, click };
  for (const [type, handler] of Object.entries(events)) target.addEventListener(type, handler);
  return () => {
    stop();
    for (const [type, handler] of Object.entries(events)) target.removeEventListener(type, handler);
  };
}
