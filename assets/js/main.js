/*
	Strata by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function($) {

	var $window = $(window),
		$body = $('body'),
		$header = $('#header'),
		$footer = $('#footer'),
		$main = $('#main'),
		settings = {

			// Parallax background effect?
				parallax: true,

			// Parallax factor (lower = more intense, higher = less intense).
				parallaxFactor: 20

		};

	// Breakpoints.
		breakpoints({
			xlarge:  [ '1281px',  '1800px' ],
			large:   [ '981px',   '1280px' ],
			medium:  [ '737px',   '980px'  ],
			small:   [ '481px',   '736px'  ],
			xsmall:  [ null,      '480px'  ],
		});

	// Play initial animations on page load.
		$window.on('load', function() {
			window.setTimeout(function() {
				$body.removeClass('is-preload');
			}, 100);
		});

	// Touch?
		if (browser.mobile) {

			// Turn on touch mode.
				$body.addClass('is-touch');

			// Height fix (mostly for iOS).
				window.setTimeout(function() {
					$window.scrollTop($window.scrollTop() + 1);
				}, 0);

		}

	// Footer.
		breakpoints.on('<=medium', function() {
			$footer.insertAfter($main);
		});

		breakpoints.on('>medium', function() {
			$footer.appendTo($header);
		});

	// Header.

		// Parallax background.

			// Disable parallax on IE (smooth scrolling is jerky), and on mobile platforms (= better performance).
				if (browser.name == 'ie'
				||	browser.mobile)
					settings.parallax = false;

			if (settings.parallax) {

				breakpoints.on('<=medium', function() {

					$window.off('scroll.strata_parallax');
					$header.css('background-position', '');

				});

				breakpoints.on('>medium', function() {

					$header.css('background-position', 'left 0px');

					$window.on('scroll.strata_parallax', function() {
						$header.css('background-position', 'left ' + (-1 * (parseInt($window.scrollTop()) / settings.parallaxFactor)) + 'px');
					});

				});

				$window.on('load', function() {
					$window.triggerHandler('scroll');
				});

			}

	// Main Sections: Two.

		// Lightbox gallery.
			$window.on('load', function() {

				$('#three').poptrox({
					caption: function($a) { return $a.next('h3').text(); },
					overlayColor: '#2c2c2c',
					overlayOpacity: 0.85,
					popupCloserText: '',
					popupLoaderText: '',
					selector: '.work-item a.image',
					usePopupCaption: true,
					usePopupDefaultStyling: false,
					usePopupEasyClose: false,
					usePopupNav: true,
					windowMargin: (breakpoints.active('<=small') ? 0 : 50)
				});

			});

	// Intro: fullscreen modal, opened from the hero link or the #intro hash.
		$(function() {

			var dlg = document.getElementById('intro-modal');

			if (!dlg || typeof dlg.showModal !== 'function') return;

			var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

			function show() {
				if (dlg.open) return;
				dlg.showModal();
				try { sessionStorage.setItem('introSeen', '1'); } catch (e) {}
			}

			function hide() {
				if (!dlg.open || dlg.classList.contains('is-closing')) return;
				if (reduce.matches) { dlg.close(); return; }
				dlg.classList.add('is-closing');
				window.setTimeout(function() {
					dlg.close();
					dlg.classList.remove('is-closing');
				}, 300);
			}

			dlg.addEventListener('cancel', function(e) { e.preventDefault(); hide(); });

			document.querySelectorAll('.intro-open').forEach(function(a) {
				a.addEventListener('click', function(e) {
					e.preventDefault();
					history.replaceState(null, '', '#intro');
					show();
				});
			});

			dlg.querySelectorAll('.intro-close, .intro-enter').forEach(function(b) {
				b.addEventListener('click', hide);
			});

			dlg.addEventListener('close', function() {
				if (location.hash === '#intro')
					history.replaceState(null, '', location.pathname + location.search);
			});

			window.addEventListener('hashchange', function() {
				if (location.hash === '#intro') show();
				else hide();
			});

			// Open on arrival, once per browser tab session, unless the visitor came for a specific section.
			var seen = false;
			try { seen = sessionStorage.getItem('introSeen') === '1'; } catch (e) {}

			if (location.hash === '#intro' || (!location.hash && !seen)) show();

		});

	// Contact form: send with fetch so the visitor stays on the page.
	// While the Formspree ID is still the placeholder, fall back to the visitor's email app.
		$(function() {

			var form = document.querySelector('#six form'),
				status = document.getElementById('form-status'),
				email = 'rizqiansyah52@gmail.com';

			if (!form || !status) return;

			form.addEventListener('submit', function(e) {

				e.preventDefault();

				if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
					var data = new FormData(form);
					location.href = 'mailto:' + email
						+ '?subject=' + encodeURIComponent('Message from ' + data.get('name'))
						+ '&body=' + encodeURIComponent(data.get('message') + '\n\n' + data.get('name') + ' <' + data.get('email') + '>');
					status.textContent = 'Opening your email app…';
					return;
				}

				status.textContent = 'Sending…';

				fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
					.then(function(res) {
						if (!res.ok) throw new Error(res.status);
						form.reset();
						status.textContent = 'Message sent. I usually reply within 2 days.';
					})
					.catch(function() {
						status.textContent = 'Message not sent. Email me at ' + email + ' instead.';
					});

			});

		});

})(jQuery);