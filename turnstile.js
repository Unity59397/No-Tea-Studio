/* Cloudflare Turnstile bot check for the Formspree forms.
   The widget adds a hidden "cf-turnstile-response" token to the form, and Formspree
   verifies that token server-side with the secret key saved in the Formspree dashboard.
   Only the public site key lives here. */
(function () {
    'use strict';

    // Public site key from the Cloudflare Turnstile dashboard (safe to publish).
    var SITE_KEY = 'REPLACE_WITH_TURNSTILE_SITE_KEY';

    var widgets = document.querySelectorAll('.cf-turnstile');
    if (!widgets.length) { return; }

    // Match the site's own light/dark toggle rather than the OS setting.
    var theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    widgets.forEach(function (el) {
        el.setAttribute('data-sitekey', SITE_KEY);
        el.setAttribute('data-theme', theme);
        el.setAttribute('data-size', 'flexible');
        el.setAttribute('data-appearance', 'interaction-only');
    });

    var script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);

    // Used by home.js and apply.js before and after sending.
    window.ntsCaptcha = {
        token: function (form) {
            var field = form.querySelector('[name="cf-turnstile-response"]');
            return field ? field.value : '';
        },
        reset: function (form) {
            var el = form.querySelector('.cf-turnstile');
            if (el && window.turnstile) {
                try { window.turnstile.reset(el); } catch (e) { /* widget not ready yet */ }
            }
        }
    };
})();
