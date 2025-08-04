// Animate intro text and show nav on scroll
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const intro = document.querySelector('#intro-screen .company-name');
    const navbar = document.getElementById('navbar');
  
    // Slide and fade intro text upward as you scroll
    if (intro) {
      intro.style.transform = `translateY(-${scrollY * 0.5}px)`;
      intro.style.opacity = `${1 - scrollY / 400}`;
    }
  
    // Show navbar after scrolling down 50px
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  
    // Highlight active nav link based on scroll position
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');
    const currentPos = scrollY + window.innerHeight / 2;
  
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
  
      if (currentPos >= top && currentPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });
  
  // Hamburger menu toggle for mobile
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });
  
  // Close mobile menu when clicking a link
  document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
    });
  });
  