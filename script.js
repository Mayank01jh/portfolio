/**
 * Enhanced Portfolio JavaScript
 * Features: Dark/Light theme toggle, smooth scrolling, mobile menu, fade-in animations, back-to-top
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const themeToggle = document.getElementById('theme-toggle');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-menu a, .btn[href^=\"#"]');
  const fadeElements = document.querySelectorAll('.fade-in');
  const backToTop = document.getElementById('back-to-top');

  // Theme Toggle
  const currentTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  if (themeToggle) {
    themeToggle.querySelector('i').className = currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }

  themeToggle?.addEventListener('click', () => {
    const newTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeToggle.querySelector('i').className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  });

  // Smooth Scrolling
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          // Close mobile menu
          navMenu?.classList.remove('active');
        }
      }
    });
  });

  // Mobile Menu Toggle
  hamburger?.addEventListener('click', () => {
    navMenu?.classList.toggle('active');
  });

  // Close mobile menu on outside click
  document.addEventListener('click', (e) => {
    if (!navMenu?.contains(e.target) && !hamburger?.contains(e.target)) {
      navMenu?.classList.remove('active');
    }
  });

  // Fade-in on Scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  fadeElements.forEach(el => observer.observe(el));

  // Back to Top
  backToTop?.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Show/hide back-to-top on scroll
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    if (scrollTop > 300) {
      backToTop.style.opacity = '1';
      backToTop.style.visibility = 'visible';
    } else {
      backToTop.style.opacity = '0';
      backToTop.style.visibility = 'hidden';
    }
    lastScroll = scrollTop;
  });

  // Set initial back-to-top hidden
  backToTop.style.opacity = '0';
  backToTop.style.visibility = 'hidden';
  backToTop.style.transition = 'opacity 0.3s, visibility 0.3s';

  // Navbar background on scroll
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
      nav.style.background = 'rgba(255,255,255,0.98)';
      nav.style.backdropFilter = 'blur(20px)';
    } else {
      nav.style.background = 'rgba(255,255,255,0.95)';
      nav.style.backdropFilter = 'blur(10px)';
    }
  });
});
