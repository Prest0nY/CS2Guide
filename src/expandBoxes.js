// Lightweight expand-on-click for .dust2-page .boxed elements.
// Behavior:
// - Clicking a .dust2-page .boxed will expand it into a centered overlay-sized panel.
// - If the .boxed has a data-video attribute (URL), a <video> or <iframe> will be shown inside.
// - Clicking outside the expanded box or pressing Escape closes it and restores state.

function setupExpandBoxes() {
  if (!document.body) return;

  let overlay = null;
  let expanded = null;

  function closeExpanded() {
    if (!expanded) return;
    expanded.classList.remove('expanded');
    // remove overlay if present
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    overlay = null;
    expanded = null;
    document.removeEventListener('keydown', onKey);
  }

  function onKey(e) {
    if (e.key === 'Escape') closeExpanded();
  }

  document.addEventListener('click', (e) => {
    // find a .boxed inside a .dust2-page
    const box = e.target.closest('.dust2-page .boxed');
    if (!box) {
      // click outside - close if something is expanded
      if (expanded && !e.target.closest('.expanded')) closeExpanded();
      return;
    }

    // If clicking the already-expanded box, ignore (or toggle close)
    if (box === expanded) {
      closeExpanded();
      return;
    }

    // open this box
    closeExpanded();
    expanded = box;

    // create overlay
    overlay = document.createElement('div');
    overlay.className = 'dust2-overlay';
    document.body.appendChild(overlay);

    // mark box expanded — CSS positions it fixed
    box.classList.add('expanded');

    // If there's a data-video attribute, try to insert a video element
    const videoUrl = box.getAttribute('data-video');
    if (videoUrl) {
      // create video or iframe depending on source
      if (videoUrl.includes('youtube') || videoUrl.includes('vimeo')) {
        const iframe = document.createElement('iframe');
        iframe.src = videoUrl;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        box.appendChild(iframe);
      } else {
        const vid = document.createElement('video');
        vid.src = videoUrl;
        vid.controls = true;
        vid.autoplay = true;
        vid.style.background = 'black';
        box.appendChild(vid);
      }
    }

    // close on ESC
    document.addEventListener('keydown', onKey);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupExpandBoxes);
} else {
  setupExpandBoxes();
}

export default setupExpandBoxes;
