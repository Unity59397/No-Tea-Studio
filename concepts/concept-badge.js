// Adds the "Concept by No-Tea Studio" pill. Kept in one file so every concept site stays in step.
(function () {
    if (/[?&]shot\b/.test(location.search)) { return; } // clean screenshots for the portfolio thumbnails
    var a = document.createElement('a');
    a.className = 'nts-badge';
    a.href = '/projects/';
    a.innerHTML = '<svg viewBox="20 44 150 94" aria-hidden="true"><ellipse cx="80" cy="132" rx="62" ry="10" fill="#ff8fab"/><path d="M128 70c26-4 26 34-2 34" stroke="#fff6f6" stroke-width="12" fill="none"/><path d="M28 56h104v16c0 30-22 52-52 52s-52-22-52-52z" fill="#fff6f6"/><ellipse cx="80" cy="56" rx="52" ry="9" fill="#c2255c"/></svg>'
        + '<span>Concept by No-Tea Studio <small>&middot; fictional business</small></span>';
    document.body.appendChild(a);
})();
