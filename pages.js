/* No-Tea Studio - small extras for the inner pages.
   Highlights the current section in the side rail (About and Privacy) as you scroll.
   Everything else (menu, palette, dark mode, forms, lightbox) lives in home.js.
   The pages work fine without this file. */
(function () {
    'use strict';

    var links = Array.prototype.slice.call(document.querySelectorAll('.rail a[href^="#"]'));
    if (!links.length || !('IntersectionObserver' in window)) { return; }

    var targets = links.map(function (link) {
        return document.getElementById(link.getAttribute('href').slice(1));
    });

    function setActive(id) {
        links.forEach(function (link) {
            var on = link.getAttribute('href') === '#' + id;
            link.classList.toggle('is-active', on);
            if (on) { link.setAttribute('aria-current', 'location'); } else { link.removeAttribute('aria-current'); }
            // keep the active chip visible when the rail scrolls sideways on phones
            if (on && link.scrollIntoView && link.parentNode.parentNode.scrollWidth > link.parentNode.parentNode.clientWidth) {
                var list = link.parentNode.parentNode;
                list.scrollLeft = link.offsetLeft - list.clientWidth / 2 + link.clientWidth / 2;
            }
        });
    }

    var visible = {};
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { visible[entry.target.id] = entry.isIntersecting; });
        for (var i = 0; i < targets.length; i++) {
            if (targets[i] && visible[targets[i].id]) { setActive(targets[i].id); return; }
        }
    }, { rootMargin: '-18% 0px -62% 0px' });

    targets.forEach(function (target) { if (target) { observer.observe(target); } });
    if (targets[0]) { setActive(targets[0].id); }
})();

/* Start a project page (/bookings/): switch between "business website" and "personal portfolio".
   Without JS both panels simply show one after the other. Opens on the portfolio panel when the
   link was /bookings/#templates or ?type=portfolio (the old /templates/ page redirects here). */
(function () {
    'use strict';

    var switcher = document.querySelector('.path-switch');
    if (!switcher) { return; }
    var buttons = Array.prototype.slice.call(switcher.querySelectorAll('[data-path]'));
    var panels = Array.prototype.slice.call(document.querySelectorAll('[data-path-panel]'));

    function show(path) {
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-path') === path)); });
        panels.forEach(function (p) { p.hidden = p.getAttribute('data-path-panel') !== path; });
    }

    var params = new URLSearchParams(location.search);
    var start = params.get('type') === 'portfolio' || location.hash === '#templates' ? 'portfolio' : 'business';
    switcher.hidden = false;
    document.documentElement.classList.add('has-path-switch');
    show(start);

    buttons.forEach(function (b) {
        b.addEventListener('click', function () { show(b.getAttribute('data-path')); });
    });

    // "Change" link in the form and any in-page #templates link should open the portfolio panel.
    window.addEventListener('hashchange', function () {
        if (location.hash === '#templates') { show('portfolio'); }
    });
})();
