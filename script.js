/*
  script.js — Employeer Landing Page
  Author: Ajmain Hossain
  Last updated: July 2026

  Features:
  1. Mobile nav toggle (hamburger menu open/close)
  2. Close mobile nav when a link is clicked
  3. Close mobile nav when clicking outside it
  4. Contact form validation with inline error messages
*/


/* =====================================================
   1. MOBILE NAV TOGGLE
   Adds/removes .nav-open on <header> — CSS handles
   the actual show/hide transition (see style.css).
===================================================== */

const header    = document.getElementById('site-header');
const navToggle = document.getElementById('nav-toggle');
const navLinks  = document.getElementById('nav-links');

// Guard — if any element is missing, stop silently
if (header && navToggle && navLinks) {

  // Open or close the menu when the hamburger is clicked
  navToggle.addEventListener('click', function () {
    const isOpen = header.classList.toggle('nav-open');

    // Keep aria-expanded in sync so screen readers know the state
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close the menu when any nav link is clicked
  // (user tapped a section link — no point keeping menu open)
  navLinks.addEventListener('click', function (event) {
    if (event.target.classList.contains('nav-link')) {
      closeNav();
    }
  });

  // Close the menu if the user clicks anywhere outside the header
  document.addEventListener('click', function (event) {
    if (!header.contains(event.target)) {
      closeNav();
    }
  });

  function closeNav() {
    header.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

}


/* =====================================================
   2. CONTACT FORM VALIDATION
   Inline errors — no alert() dialogs.
   Each field gets its own error message below it.
===================================================== */

const form          = document.getElementById('contact-form');
const successBanner = document.getElementById('form-success');

if (form) {

  form.addEventListener('submit', function (event) {
    // Always prevent the default browser submission first
    event.preventDefault();

    // Clear any previous error state before re-validating
    clearAllErrors();

    const nameField    = document.getElementById('input-name');
    const emailField   = document.getElementById('input-email');
    const messageField = document.getElementById('input-message');

    let isValid = true;

    // --- Validate Name ---
    if (nameField.value.trim() === '') {
      showError('group-name', 'error-name', 'Please enter your full name.');
      isValid = false;
    }

    // --- Validate Email ---
    const emailValue = emailField.value.trim();
    if (emailValue === '') {
      showError('group-email', 'error-email', 'Please enter your email address.');
      isValid = false;
    } else if (!isValidEmail(emailValue)) {
      // Basic format check — catches obvious mistakes like missing @
      showError('group-email', 'error-email', 'Please enter a valid email address.');
      isValid = false;
    }

    // --- Validate Message ---
    if (messageField.value.trim() === '') {
      showError('group-message', 'error-message', 'Please write a message before sending.');
      isValid = false;
    }

    // --- If everything checks out ---
    if (isValid) {
      // Show the success banner
      successBanner.removeAttribute('hidden');

      // Reset the form fields
      form.reset();

      // Scroll the success message into view smoothly
      successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      // Hide the success banner after 5 seconds — feels cleaner
      setTimeout(function () {
        successBanner.setAttribute('hidden', '');
      }, 5000);
    }

  });

}


/* =====================================================
   HELPERS
===================================================== */

// Mark a field group as having an error and show the message
function showError(groupId, errorId, message) {
  const group = document.getElementById(groupId);
  const error = document.getElementById(errorId);

  if (group) group.classList.add('is-error');
  if (error) error.textContent = message;
}

// Remove all error states and messages from every field
function clearAllErrors() {
  const errorGroups = form.querySelectorAll('.form-group.is-error');
  errorGroups.forEach(function (group) {
    group.classList.remove('is-error');
  });

  const errorMessages = form.querySelectorAll('.form-error');
  errorMessages.forEach(function (span) {
    span.textContent = '';
  });

  // Also hide the success banner if it was showing from before
  if (successBanner) {
    successBanner.setAttribute('hidden', '');
  }
}

// Simple email format check — not bulletproof but catches obvious typos
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
