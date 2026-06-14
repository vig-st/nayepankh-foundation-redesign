(function () {
  'use strict';

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPhone(phone) {
    return /^[\d\s+\-()]{10,15}$/.test(phone);
  }

  function showFieldError(input, message) {
    var group = input.closest('.form-group');
    if (!group) return;
    var errorEl = group.querySelector('.form-error');
    input.classList.add('error');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('visible');
    }
  }

  function clearFieldError(input) {
    var group = input.closest('.form-group');
    if (!group) return;
    var errorEl = group.querySelector('.form-error');
    input.classList.remove('error');
    if (errorEl) errorEl.classList.remove('visible');
  }

  function validateField(input) {
    var value = input.type === 'checkbox' ? (input.checked ? 'yes' : '') : input.value.trim();
    var type = input.getAttribute('data-validate') || input.type;
    var required = input.hasAttribute('required');

    if (required && !value) {
      showFieldError(input, input.type === 'checkbox' ? 'You must agree to continue.' : 'This field is required.');
      return false;
    }

    if (type === 'email' && value && !isValidEmail(value)) {
      showFieldError(input, 'Please enter a valid email address.');
      return false;
    }

    if (type === 'phone' && value && !isValidPhone(value)) {
      showFieldError(input, 'Please enter a valid phone number.');
      return false;
    }

    clearFieldError(input);
    return true;
  }

  function initFormValidation(form) {
    if (!form) return;

    form.querySelectorAll('input, select, textarea').forEach(function (input) {
      input.addEventListener('blur', function () {
        validateField(input);
      });
      input.addEventListener('input', function () {
        if (input.classList.contains('error')) validateField(input);
      });
    });
  }

  function initNewsletterForms() {
    document.querySelectorAll('[data-form="newsletter"]').forEach(function (form) {
      initFormValidation(form);
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = form.querySelector('input[type="email"]');
        var messageEl = form.parentElement.querySelector('.newsletter-message') ||
          form.querySelector('.newsletter-message');

        if (!validateField(input)) return;

        var subscribers = JSON.parse(localStorage.getItem('nayepankh_newsletter') || '[]');
        if (subscribers.includes(input.value.trim())) {
          if (messageEl) messageEl.textContent = 'You are already subscribed!';
          return;
        }
        subscribers.push(input.value.trim());
        localStorage.setItem('nayepankh_newsletter', JSON.stringify(subscribers));
        input.value = '';
        if (messageEl) messageEl.textContent = 'Thank you for subscribing!';
        if (window.NayePankh && window.NayePankh.showToast) {
          window.NayePankh.showToast('Successfully subscribed to our newsletter!');
        }
      });
    });
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    initFormValidation(form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      form.querySelectorAll('input, textarea').forEach(function (input) {
        if (!validateField(input)) valid = false;
      });
      if (!valid) return;

      var data = {
        name: form.querySelector('#contact-name').value.trim(),
        email: form.querySelector('#contact-email').value.trim(),
        subject: form.querySelector('#contact-subject').value.trim(),
        message: form.querySelector('#contact-message').value.trim(),
        date: new Date().toISOString()
      };

      var messages = JSON.parse(localStorage.getItem('nayepankh_contact') || '[]');
      messages.push(data);
      localStorage.setItem('nayepankh_contact', JSON.stringify(messages));

      form.reset();
      var success = document.getElementById('contact-success');
      if (success) success.classList.add('visible');
      if (window.NayePankh && window.NayePankh.showToast) {
        window.NayePankh.showToast('Message sent successfully!');
      }
    });
  }

  function initVolunteerForm() {
    var form = document.getElementById('volunteer-form');
    if (!form) return;

    initFormValidation(form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      form.querySelectorAll('input, select, textarea').forEach(function (input) {
        if (!validateField(input)) valid = false;
      });
      if (!valid) return;

      var skills = [];
      form.querySelectorAll('input[name="skills"]:checked').forEach(function (cb) {
        skills.push(cb.value);
      });

      var data = {
        name: form.querySelector('#vol-name').value.trim(),
        email: form.querySelector('#vol-email').value.trim(),
        phone: form.querySelector('#vol-phone').value.trim(),
        city: form.querySelector('#vol-city').value.trim(),
        skills: skills,
        availability: form.querySelector('#vol-availability').value,
        motivation: form.querySelector('#vol-motivation').value.trim(),
        date: new Date().toISOString()
      };

      var volunteers = JSON.parse(localStorage.getItem('nayepankh_volunteers') || '[]');
      volunteers.push(data);
      localStorage.setItem('nayepankh_volunteers', JSON.stringify(volunteers));

      form.reset();
      var success = document.getElementById('volunteer-success');
      if (success) success.classList.add('visible');
      if (window.NayePankh && window.NayePankh.showToast) {
        window.NayePankh.showToast('Volunteer registration submitted!');
      }
    });
  }

  function initProgramModals() {
    var modal = document.getElementById('program-modal');
    if (!modal) return;

    var overlay = modal;
    var closeBtn = modal.querySelector('.modal-close');
    var titleEl = modal.querySelector('.modal-title');
    var bodyEl = modal.querySelector('.modal-body');

    document.querySelectorAll('[data-program]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        titleEl.textContent = btn.getAttribute('data-title');
        bodyEl.textContent = btn.getAttribute('data-desc');
        overlay.classList.add('active');
      });
    });

    function closeModal() {
      overlay.classList.remove('active');
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initNewsletterForms();
    initContactForm();
    initVolunteerForm();
    initProgramModals();
  });
})();
