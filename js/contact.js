// JUS Packaging Solutions — Contact page interactions (Phase 4)
(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const revealEls = $$('.reveal, .reveal-left, .reveal-right');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('active'); observer.unobserve(entry.target); }
    }), { threshold: .12, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach(el => observer.observe(el));
  } else revealEls.forEach(el => el.classList.add('active'));

  const header = $('#mainHeader'), backTop = $('#backTop');
  const onScroll = () => { header?.classList.toggle('scrolled', window.scrollY > 30); backTop?.classList.toggle('show', window.scrollY > 400); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const validEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  const validPhone = value => /^[+\d][\d\s\-().]{6,}$/.test(value.trim());
  const showStatus = (el, type, message) => { if (!el) return; el.className = `form-status ${type}`; el.textContent = message; };
  const setError = (input, error, message) => { input?.classList.add('invalid'); input?.setAttribute('aria-invalid', 'true'); if (error) { error.textContent = message; error.classList.add('show'); } };
  const clearError = (input, error) => { input?.classList.remove('invalid'); input?.removeAttribute('aria-invalid'); error?.classList.remove('show'); };
  const postForm = async (form, payload, button, status, defaultButtonText) => {
    button.disabled = true; button.setAttribute('aria-busy', 'true'); button.textContent = 'Submitting…';
    showStatus(status, '', 'Sending your enquiry securely…');
    try {
      const response = await fetch('api/submit-enquiry.php', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.message || 'We could not submit your enquiry. Please try again.');
      showStatus(status, 'success', result.message || 'Thank you! Your enquiry has been received.');
      if (result.notificationSent === false) status.dataset.notification = 'pending';
      form.reset();
      status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return true;
    } catch (error) {
      showStatus(status, 'error', error.message || 'Submission failed. Please call +91 98409 73544.');
      return false;
    } finally {
      button.disabled = false; button.removeAttribute('aria-busy'); button.innerHTML = defaultButtonText;
    }
  };

  const enquiryForm = $('#enquiryForm');
  if (enquiryForm) {
    const fields = {
      name: $('#fullName'), email: $('#emailAddr'), phone: $('#phoneNum'), product: $('#productReq')
    };
    const errors = { name: $('#errFullName'), email: $('#errEmail'), phone: $('#errPhone'), product: $('#errProduct') };
    Object.keys(fields).forEach(key => fields[key]?.addEventListener('input', () => clearError(fields[key], errors[key])));
    fields.product?.addEventListener('change', () => clearError(fields.product, errors.product));
    enquiryForm.addEventListener('submit', async event => {
      event.preventDefault();
      let valid = true;
      const checks = [
        ['name', fields.name.value.trim().length >= 2, 'Please enter your full name.'],
        ['email', validEmail(fields.email.value), 'Please enter a valid email address.'],
        ['phone', validPhone(fields.phone.value), 'Please enter a valid phone number.'],
        ['product', Boolean(fields.product.value), 'Please select a product or solution.']
      ];
      checks.forEach(([key, ok, message]) => { if (!ok) { setError(fields[key], errors[key], message); valid = false; } });
      if (!valid) { showStatus($('#enquiryStatus'), 'error', 'Please fix the highlighted fields and try again.'); enquiryForm.querySelector('.invalid')?.focus(); return; }
      const data = new FormData(enquiryForm);
      const payload = Object.fromEntries(data.entries()); payload.type = 'enquiry';
      await postForm(enquiryForm, payload, $('#enquirySubmitBtn'), $('#enquiryStatus'), '<i class="fa-regular fa-paper-plane"></i> Submit Enquiry');
    });
  }

  // Quick quote modal shares the same server endpoint.
  const modal = $('#quoteModal'), quoteForm = $('#quoteForm'), modalClose = $('#modalClose');
  let lastFocused = null;
  const openModal = () => { lastFocused = document.activeElement; modal?.classList.add('open'); document.body.classList.add('no-scroll'); $('#modalStatus')?.replaceChildren(); $('#qName')?.focus(); };
  const closeModal = () => { modal?.classList.remove('open'); document.body.classList.remove('no-scroll'); lastFocused?.focus(); };
  $$('[data-open-quote]').forEach(el => el.addEventListener('click', event => { event.preventDefault(); openModal(); }));
  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal?.classList.contains('open')) closeModal(); });
  quoteForm?.addEventListener('submit', async event => {
    event.preventDefault();
    const name = $('#qName'), email = $('#qEmail'), status = $('#modalStatus'), button = $('#quoteSubmitBtn');
    clearError(name, $('#errQName')); clearError(email, $('#errQEmail'));
    let valid = true;
    if (name.value.trim().length < 2) { setError(name, $('#errQName'), 'Please enter your full name.'); valid = false; }
    if (!validEmail(email.value)) { setError(email, $('#errQEmail'), 'Please enter a valid email address.'); valid = false; }
    if (!valid) { showStatus(status, 'error', 'Please fix the highlighted fields and try again.'); quoteForm.querySelector('.invalid')?.focus(); return; }
    const payload = Object.fromEntries(new FormData(quoteForm).entries()); payload.type = 'quick-quote';
    const sent = await postForm(quoteForm, payload, button, status, 'Submit Request <i class="fa-solid fa-arrow-right"></i>');
    if (sent) setTimeout(closeModal, 1800);
  });
})();
