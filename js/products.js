// JavaScript extracted from the original page.

// Scroll reveal
        const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('active');
                else entry.target.classList.remove('active');
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach(el => revealObserver.observe(el));

        // Header & back-top
        const header = document.getElementById('mainHeader');
        const backTop = document.getElementById('backTop');
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 30);
            backTop.classList.toggle('show', window.scrollY > 400);
        });
        backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

        // Drawer
        const menuToggle = document.getElementById('menuToggle');
        const mobileDrawer = document.getElementById('mobileDrawer');
        const drawerOverlay = document.getElementById('drawerOverlay');
        const drawerClose = document.getElementById('drawerClose');

        function openDrawer() {
            mobileDrawer.classList.add('open');
            drawerOverlay.classList.add('open');
            document.body.classList.add('no-scroll');
            menuToggle.setAttribute('aria-expanded', 'true');
            drawerClose.focus();
        }
        function closeDrawer() {
            mobileDrawer.classList.remove('open');
            drawerOverlay.classList.remove('open');
            document.body.classList.remove('no-scroll');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.focus();
        }
        menuToggle.addEventListener('click', openDrawer);
        drawerClose.addEventListener('click', closeDrawer);
        drawerOverlay.addEventListener('click', closeDrawer);
        document.querySelectorAll('.drawer-link').forEach(l => l.addEventListener('click', closeDrawer));

        // Product Quick View Modal
        const productModal = document.getElementById('productModal');
        const productModalClose = document.getElementById('productModalClose');
        const qvTitle = document.getElementById('qvTitle');
        const qvDesc = document.getElementById('qvDesc');
        const qvQuoteBtn = document.getElementById('qvQuoteBtn');
        let currentProductName = '';

        document.querySelectorAll('[data-product]').forEach(btn => {
            btn.addEventListener('click', () => {
                currentProductName = btn.getAttribute('data-product');
                qvTitle.textContent = currentProductName;
                qvDesc.textContent = btn.getAttribute('data-desc');
                const cardImg = btn.closest('.product-card')?.querySelector('img');
                const qvImg = productModal.querySelector('.qv-img img');
                if (cardImg && qvImg) { qvImg.src = cardImg.src; qvImg.alt = currentProductName || 'Product Image'; }
                productModal.classList.add('open');
                document.body.classList.add('no-scroll');
                productModalClose.focus();
            });
        });

        function closeProductModal() {
            productModal.classList.remove('open');
            if (!quoteModal.classList.contains('open')) {
                document.body.classList.remove('no-scroll');
            }
        }

        productModalClose.addEventListener('click', closeProductModal);
        productModal.addEventListener('click', e => { if (e.target === productModal) closeProductModal(); });

        qvQuoteBtn.addEventListener('click', () => {
            closeProductModal();
            openModal();
            const sel = document.getElementById('qProduct');
            for (let i = 0; i < sel.options.length; i++) {
                if (sel.options[i].text === currentProductName) {
                    sel.selectedIndex = i;
                    break;
                }
            }
        });

        // Quote Modal
        const quoteModal = document.getElementById('quoteModal');
        const modalClose = document.getElementById('modalClose');
        const formStatus = document.getElementById('formStatus');
        const quoteForm = document.getElementById('quoteForm');
        const qName = document.getElementById('qName');
        const qEmail = document.getElementById('qEmail');
        const errName = document.getElementById('errName');
        const errEmail = document.getElementById('errEmail');
        let lastFocusedEl = null;

        function openModal() {
            lastFocusedEl = document.activeElement;
            quoteModal.classList.add('open');
            document.body.classList.add('no-scroll');
            formStatus.className = 'form-status';
            formStatus.textContent = '';
            setTimeout(() => qName.focus(), 80);
        }
        function closeModal() {
            quoteModal.classList.remove('open');
            if (!productModal.classList.contains('open')) {
                document.body.classList.remove('no-scroll');
            }
            if (lastFocusedEl) lastFocusedEl.focus();
        }

        document.querySelectorAll('[data-open-quote]').forEach(el => {
            el.addEventListener('click', e => { e.preventDefault(); openModal(); });
        });
        modalClose.addEventListener('click', closeModal);
        quoteModal.addEventListener('click', e => { if (e.target === quoteModal) closeModal(); });

        quoteModal.addEventListener('keydown', e => {
            if (e.key !== 'Tab') return;
            const focusables = quoteModal.querySelectorAll('button, input, select, textarea, [href]');
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                closeModal();
                closeProductModal();
                closeDrawer();
            }
        });

        function validateEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
        function showError(input, errEl) { input.classList.add('invalid'); errEl.classList.add('show'); }
        function clearError(input, errEl) { input.classList.remove('invalid'); errEl.classList.remove('show'); }
        qName.addEventListener('input', () => clearError(qName, errName));
        qEmail.addEventListener('input', () => clearError(qEmail, errEmail));

        quoteForm.addEventListener('submit', e => {
            e.preventDefault();
            let valid = true;
            if (qName.value.trim().length < 2) { showError(qName, errName); valid = false; }
            if (!validateEmail(qEmail.value.trim())) { showError(qEmail, errEmail); valid = false; }
            if (!valid) {
                formStatus.className = 'form-status error';
                formStatus.textContent = 'Please fix the highlighted fields and try again.';
                const firstInvalid = quoteForm.querySelector('.invalid');
                if (firstInvalid) firstInvalid.focus();
                return;
            }
            const btn = document.getElementById('submitBtn');
            btn.disabled = true;
            btn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';

            setTimeout(() => {
                formStatus.className = 'form-status success';
                formStatus.textContent = 'Thanks! Your request has been received. Jayasurya S or our team will contact you within 1 business day.';
                btn.disabled = false;
                btn.innerHTML = 'Submit Request <i class="fa-solid fa-arrow-right"></i>';
                quoteForm.reset();
                setTimeout(() => {
                    formStatus.className = 'form-status';
                    formStatus.textContent = '';
                    closeModal();
                }, 2200);
            }, 900);
        });

/* === Product Category Filter Pills === */
(function() {
  const pills = document.querySelectorAll('[data-catalog-filter]');
  const groups = document.querySelectorAll('.catalog-group');
  if (!pills.length || !groups.length) return;
  pills.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-catalog-filter');
      pills.forEach(p => p.classList.toggle('active', p === btn));
      groups.forEach(g => {
        const show = target === 'all' || g.id === target;
        g.classList.toggle('is-hidden', !show);
      });
      const range = document.getElementById('product-range');
      if (range && target !== 'all') {
        const shown = document.getElementById(target);
        if (shown) shown.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
