document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
  // Global DOM helper for header scroll state
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Feature 1: Responsive Navigation Menu
  const menuBtn = document.querySelector('.menu-btn');
  const navMenu = document.querySelector('.nav-menu');
  
  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('open');
      navMenu.classList.toggle('open');
      
      // Prevent body scrolling when mobile menu is active
      if (navMenu.classList.contains('open')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });

    // Close menu when clicking nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuBtn.classList.remove('open');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // Feature 2: Dark Mode Theme Toggle
  const themeToggle = document.querySelector('.theme-toggle');
  const savedTheme = localStorage.getItem('theme') || 'light';
  
  // Set initial theme
  document.documentElement.setAttribute('data-theme', savedTheme);
  
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  // Feature 3: Hero Typing Animation
  const typingElement = document.querySelector('.typing-text');
  if (typingElement) {
    const words = JSON.parse(typingElement.getAttribute('data-words') || '[]');
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
      const currentWord = words[wordIndex];
      
      if (isDeleting) {
        typingElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50; // faster deletion
      } else {
        typingElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 150; // typing speed
      }

      if (!isDeleting && charIndex === currentWord.length) {
        // Pause at the end of the word
        typingSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typingSpeed = 500; // pause before next word
      }

      setTimeout(type, typingSpeed);
    }

    if (words.length > 0) {
      setTimeout(type, 1000);
    }
  }

  // Feature 4: Animated Stats Counters (Intersection Observer)
  const counterElements = document.querySelectorAll('.stat-number');
  if (counterElements.length > 0) {
    const runCounter = (el) => {
      const target = parseInt(el.getAttribute('data-target') || '0', 10);
      const suffix = el.getAttribute('data-suffix') || '';
      let count = 0;
      const duration = 1800; // ms
      const stepTime = Math.max(Math.floor(duration / target), 15);
      
      const timer = setInterval(() => {
        count += Math.ceil(target / (duration / stepTime));
        if (count >= target) {
          el.innerHTML = target + `<span class="stat-suffix">${suffix}</span>`;
          clearInterval(timer);
        } else {
          el.innerHTML = count + `<span class="stat-suffix">${suffix}</span>`;
        }
      }, stepTime);
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          observer.unobserve(entry.target); // run once
        }
      });
    }, { threshold: 0.5 });

    counterElements.forEach(el => counterObserver.observe(el));
  }

  // Feature 5: FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    
    if (questionBtn && answer) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all other FAQ items first
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            otherItem.querySelector('.faq-answer').style.maxHeight = null;
          }
        });
        
        // Toggle current item
        if (isActive) {
          item.classList.remove('active');
          answer.style.maxHeight = null;
        } else {
          item.classList.add('active');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    }
  });

  // Feature 6: Portfolio Categorized Filtering & Project Slider Carousel
  
  // 6a: Portfolio Filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  
  if (filterButtons.length > 0 && portfolioItems.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active class
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const category = btn.getAttribute('data-filter');
        
        portfolioItems.forEach(item => {
          const itemCat = item.getAttribute('data-category');
          
          if (category === 'all' || itemCat === category) {
            item.classList.remove('hide');
            // Quick entrance fade animation
            item.style.opacity = '0';
            setTimeout(() => {
              item.style.opacity = '1';
            }, 50);
          } else {
            item.classList.add('hide');
          }
        });
      });
    });
  }

  // 6b: Project Slider Carousel
  const sliderContainer = document.querySelector('.slider-container');
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.slider-btn.prev');
  const nextBtn = document.querySelector('.slider-btn.next');
  const dotsContainer = document.querySelector('.slider-dots');
  
  if (sliderContainer && slides.length > 0) {
    let currentSlide = 0;
    
    // Generate slider navigation dots
    slides.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.classList.add('slider-dot');
      if (idx === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });
    
    const dots = document.querySelectorAll('.slider-dot');
    
    const updateSlider = () => {
      sliderContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
      // Update active dots
      dots.forEach((dot, idx) => {
        if (idx === currentSlide) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    };
    
    const goToSlide = (index) => {
      currentSlide = index;
      updateSlider();
    };
    
    const nextSlide = () => {
      currentSlide = (currentSlide + 1) % slides.length;
      updateSlider();
    };
    
    const prevSlide = () => {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      updateSlider();
    };
    
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    
    // Auto-scroll slider every 6 seconds
    let autoPlay = setInterval(nextSlide, 6000);
    
    // Reset timer on manual slider navigation
    const resetAutoplay = () => {
      clearInterval(autoPlay);
      autoPlay = setInterval(nextSlide, 6000);
    };
    
    if (nextBtn) nextBtn.addEventListener('click', resetAutoplay);
    if (prevBtn) prevBtn.addEventListener('click', resetAutoplay);
    dots.forEach(dot => dot.addEventListener('click', resetAutoplay));
  }

  // Feature 7: Scroll-to-Top Button
  const scrollTopBtn = document.querySelector('.scroll-top-btn');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Feature 8: Real-time Form Validation (Contact Page)
  const contactForm = document.querySelector('.contact-form');
  const successModal = document.querySelector('.success-modal');
  const modalClose = document.querySelector('.btn-modal-close');
  
  if (contactForm) {
    const inputs = contactForm.querySelectorAll('input[required], textarea[required], select[required]');
    
    const validateField = (input) => {
      const parent = input.closest('.form-group');
      const errorMessage = parent.querySelector('.error-message');
      let isValid = true;
      let errorText = '';
      
      if (!input.value.trim()) {
        isValid = false;
        errorText = 'This field is required.';
      } else if (input.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value.trim())) {
          isValid = false;
          errorText = 'Please enter a valid email address.';
        }
      } else if (input.tagName.toLowerCase() === 'textarea' && input.value.trim().length < 10) {
        isValid = false;
        errorText = 'Message must be at least 10 characters long.';
      }
      
      if (isValid) {
        parent.classList.remove('error');
        if (errorMessage) errorMessage.textContent = '';
      } else {
        parent.classList.add('error');
        if (errorMessage) errorMessage.textContent = errorText;
      }
      
      return isValid;
    };
    
    // Add real-time blur and input listeners
    inputs.forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.closest('.form-group').classList.contains('error')) {
          validateField(input);
        }
      });
    });
    
    // Submit Validation
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let formValid = true;
      
      inputs.forEach(input => {
        const isFieldValid = validateField(input);
        if (!isFieldValid) {
          formValid = false;
        }
      });
      
      if (formValid) {
        // Show success modal
        if (successModal) {
          successModal.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
        contactForm.reset();
      }
    });
  }
  
  // Close Success Modal
  if (successModal && modalClose) {
    modalClose.addEventListener('click', () => {
      successModal.classList.remove('active');
      document.body.style.overflow = '';
    });
    
    // Close on click outside content
    successModal.addEventListener('click', (e) => {
      if (e.target === successModal) {
        successModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // Gallery Feature: Search Filter & Lightbox Modal
  const gallerySearchInput = document.getElementById('gallery-search');
  const galleryGridItems = document.querySelectorAll('.gallery-grid-item');
  const noResultsMsg = document.getElementById('no-results-message');

  // 1. Search Filtering
  if (gallerySearchInput && galleryGridItems.length > 0) {
    gallerySearchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      let visibleCount = 0;

      galleryGridItems.forEach(item => {
        const keywords = item.getAttribute('data-keywords').toLowerCase();
        const title = item.querySelector('h3').textContent.toLowerCase();
        const description = item.querySelector('p').textContent.toLowerCase();

        if (keywords.includes(query) || title.includes(query) || description.includes(query)) {
          item.classList.remove('hide');
          item.style.opacity = '1';
          visibleCount++;
        } else {
          item.classList.add('hide');
          item.style.opacity = '0';
        }
      });

      if (visibleCount === 0) {
        if (noResultsMsg) noResultsMsg.style.display = 'block';
      } else {
        if (noResultsMsg) noResultsMsg.style.display = 'none';
      }
    });
  }

  // 2. Lightbox Modal
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  if (lightboxModal && galleryGridItems.length > 0) {
    let currentGalleryIndex = 0;
    
    // Filter visible items in gallery to navigate them
    const getVisibleGalleryItems = () => {
      return Array.from(galleryGridItems).filter(item => !item.classList.contains('hide'));
    };

    const updateLightboxImage = (items, index) => {
      const targetItem = items[index];
      const imgUrl = targetItem.querySelector('img').getAttribute('src');
      const title = targetItem.querySelector('h3').textContent;
      const desc = targetItem.querySelector('p').textContent;

      lightboxImg.setAttribute('src', imgUrl);
      lightboxCaption.innerHTML = `<h4>${title}</h4><p>${desc}</p>`;
    };

    galleryGridItems.forEach(item => {
      const imgContainer = item.querySelector('.gallery-img-wrap');
      if (imgContainer) {
        imgContainer.style.cursor = 'zoom-in';
        imgContainer.addEventListener('click', () => {
          const visibleItems = getVisibleGalleryItems();
          currentGalleryIndex = visibleItems.indexOf(item);
          
          updateLightboxImage(visibleItems, currentGalleryIndex);
          lightboxModal.classList.add('active');
          document.body.style.overflow = 'hidden';
        });
      }
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', () => {
        const visibleItems = getVisibleGalleryItems();
        if (visibleItems.length > 0) {
          currentGalleryIndex = (currentGalleryIndex - 1 + visibleItems.length) % visibleItems.length;
          updateLightboxImage(visibleItems, currentGalleryIndex);
        }
      });
    }

    if (lightboxNext) {
      lightboxNext.addEventListener('click', () => {
        const visibleItems = getVisibleGalleryItems();
        if (visibleItems.length > 0) {
          currentGalleryIndex = (currentGalleryIndex + 1) % visibleItems.length;
          updateLightboxImage(visibleItems, currentGalleryIndex);
        }
      });
    }

    // Close lightbox on click outside the image
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal || e.target.classList.contains('lightbox-content-wrap')) {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });

    // Keyboard navigation (Escape, Left, Right)
    document.addEventListener('keydown', (e) => {
      if (!lightboxModal.classList.contains('active')) return;
      
      const visibleItems = getVisibleGalleryItems();
      if (e.key === 'Escape') {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = '';
      } else if (e.key === 'ArrowLeft' && visibleItems.length > 0) {
        currentGalleryIndex = (currentGalleryIndex - 1 + visibleItems.length) % visibleItems.length;
        updateLightboxImage(visibleItems, currentGalleryIndex);
      } else if (e.key === 'ArrowRight' && visibleItems.length > 0) {
        currentGalleryIndex = (currentGalleryIndex + 1) % visibleItems.length;
        updateLightboxImage(visibleItems, currentGalleryIndex);
      }
    });
  }
});
