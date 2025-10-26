// Runtime flip card enhancer — wraps existing .boxed content so we don't edit JSX files.
// Behaviour:
// - For every element with `.boxed`, the script wraps its children into a `.flip-inner` container
//   with `.flip-front` and appends a `.flip-back` which shows a GIF.
// - The GIF can be provided via a `data-gif` attribute on the `.boxed` element. If missing,
//   a default placeholder GIF is used.
// - Clicking a `.boxed` toggles the `.flipped` class.

const DEFAULT_GIF = 'https://media.giphy.com/media/3oEjI6SIIHBdRxXI40/giphy.gif';

function enhanceFlipBoxes() {
  const boxes = Array.from(document.querySelectorAll('.boxed'));
  if (!boxes.length) return;

  boxes.forEach(box => {
    // avoid double-wrapping
    if (box.querySelector('.flip-inner') || box.classList.contains('flip-enhanced')) return;
  // ...existing code continues

    // move existing children into front
    const front = document.createElement('div');
    front.className = 'flip-front';
    while (box.firstChild) {
      front.appendChild(box.firstChild);
    }

    const inner = document.createElement('div');
    inner.className = 'flip-inner';
    inner.appendChild(front);

    // back face with gif — allow per-box override via data-gif attribute
    const back = document.createElement('div');
    back.className = 'flip-back';
    const gifUrl = box.getAttribute('data-gif') || DEFAULT_GIF;
    const img = document.createElement('img');
    img.src = gifUrl;
    img.alt = 'animation';
  // Allow optional per-card scale so the back GIF can appear larger than the front
  const backScaleAttr = box.getAttribute('data-back-scale');
  const backScale = backScaleAttr ? parseFloat(backScaleAttr) || 1 : 1;

  // Position the back image centered and scaled so it can appear larger than the card
  img.style.position = 'absolute';
  img.style.left = '50%';
  img.style.top = '50%';
  img.style.transform = `translate(-50%, -50%) scale(${backScale})`;
  img.style.objectFit = 'cover';
  img.style.width = '60%';
  img.style.height = 'auto';
  img.style.borderRadius = 'inherit';
  img.style.pointerEvents = 'none';

  back.appendChild(img);

    inner.appendChild(back);

    // rely on CSS for sizing (avoid forcing runtime heights)

    // append the new structure into the box
    box.appendChild(inner);
    box.classList.add('flip-enhanced');

  // make it clear the card is interactive
  box.style.cursor = 'pointer';

    // click toggles flipped state
    box.addEventListener('click', (e) => {
      // allow links or buttons inside to work as usual
      const tag = e.target.tagName.toLowerCase();
      if (tag === 'a' || tag === 'button' || e.target.closest('a') || e.target.closest('button')) return;
      box.classList.toggle('flipped');
      // quick visual debug when toggling
      // console.log('card flipped:', box.classList.contains('flipped'));
    });
  });
}

// Re-run on DOMContentLoaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', enhanceFlipBoxes);
} else {
  enhanceFlipBoxes();
}

// Also export for manual invocation (useful in dev/hot-reload)
export default enhanceFlipBoxes;

// If elements are added later (React mount/hot-reload), re-run enhancer.
// Use a MutationObserver with debounce to avoid excessive calls.
let _debounceTimer = null;
const observer = new MutationObserver((mutationsList) => {
  // if there's any un-enhanced .boxed, run the enhancer (debounced)
  const needsEnhance = document.querySelectorAll('.boxed:not(.flip-enhanced)').length > 0;
  if (!needsEnhance) return;
  if (_debounceTimer) clearTimeout(_debounceTimer);
  _debounceTimer = setTimeout(() => {
    try {
      enhanceFlipBoxes();
    } catch (err) {
      // swallow errors to avoid breaking app
      console.error('flipCards enhancer error:', err);
    }
  }, 120);
});

// Start observing body for new nodes so we can detect React-rendered .boxed elements
if (typeof document !== 'undefined' && document.body) {
  observer.observe(document.body, { childList: true, subtree: true });
}
