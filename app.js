/* ==========================================================================
   KindredPaws - Interactive Application Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ==========================================
  // Navigation & Header
  // ==========================================
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky Navbar on Scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    mobileToggle.classList.toggle('open');
    
    // Toggle menu/close icons
    const isMenuOpen = navMenu.classList.contains('open');
    mobileToggle.querySelector('.menu-icon').style.display = isMenuOpen ? 'none' : 'block';
    mobileToggle.querySelector('.close-icon').style.display = isMenuOpen ? 'block' : 'none';
  });

  // Close Mobile Menu on Link Click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      mobileToggle.classList.remove('open');
      mobileToggle.querySelector('.menu-icon').style.display = 'block';
      mobileToggle.querySelector('.close-icon').style.display = 'none';
    });
  });

  // Scroll Spy for Navigation Active Link
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let scrollY = window.pageYOffset;
    
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.add('active');
      } else {
        document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.remove('active');
      }
    });
  });

  // ==========================================
  // Stats Counter Animation
  // ==========================================
  const stats = document.querySelectorAll('.stat-number');
  const statsSection = document.querySelector('.stats-banner');
  let animated = false;

  const animateStats = () => {
    stats.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      const duration = 1500; // ms
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        // Ease out quad
        const easeProgress = progress * (2 - progress);
        const count = Math.floor(easeProgress * target);
        
        stat.textContent = count + (target >= 1000 ? '+' : '');
        
        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          stat.textContent = target + '+';
        }
      };

      requestAnimationFrame(updateCount);
    });
  };

  const observerOptions = {
    root: null,
    threshold: 0.1
  };

  const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animateStats();
        animated = true;
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  // ==========================================
  // Adoption Filter & Search System
  // ==========================================
  const searchInput = document.getElementById('dog-search');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const dogCards = document.querySelectorAll('.dog-card');

  const filterDogs = () => {
    const query = searchInput.value.toLowerCase().trim();
    const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');

    dogCards.forEach(card => {
      const name = card.querySelector('.dog-name').textContent.toLowerCase();
      const breed = card.querySelector('.dog-age-breed').textContent.toLowerCase();
      const desc = card.querySelector('.dog-brief').textContent.toLowerCase();
      const tags = card.getAttribute('data-tags').toLowerCase();
      const ageGroup = card.getAttribute('data-age-group');

      const matchesSearch = name.includes(query) || breed.includes(query) || desc.includes(query) || tags.includes(query);
      const matchesFilter = activeFilter === 'all' || ageGroup === activeFilter || (activeFilter === 'special' && tags.includes('special'));

      if (matchesSearch && matchesFilter) {
        card.style.display = 'flex';
        // Add subtle fade in animation
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      } else {
        card.style.display = 'none';
      }
    });
  };

  // Filter Buttons Click
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterDogs();
    });
  });

  // Search Input Keyup
  if (searchInput) {
    searchInput.addEventListener('input', filterDogs);
  }

  // ==========================================
  // Custom Modal Manager (Adoption Inquiry)
  // ==========================================
  const adoptModal = document.getElementById('adopt-modal');
  const adoptClose = document.getElementById('adopt-modal-close');
  const adoptForm = document.getElementById('adopt-application-form');
  const adoptTriggers = document.querySelectorAll('.adopt-trigger');
  
  const modalDogImg = document.getElementById('modal-dog-img');
  const modalDogName = document.getElementById('modal-dog-name');
  const modalDogNgo = document.getElementById('modal-dog-ngo');
  const modalDogInputName = document.getElementById('modal-dog-input-name');

  // Open Modal
  adoptTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-dog-name');
      const img = btn.getAttribute('data-dog-img');
      const ngo = btn.getAttribute('data-ngo');

      modalDogImg.src = img;
      modalDogName.textContent = name;
      modalDogNgo.textContent = ngo;
      modalDogInputName.value = name;

      adoptModal.classList.add('open');
      document.body.style.overflow = 'hidden'; // Lock background scroll
    });
  });

  // Close Modal
  const closeAdoptModal = () => {
    adoptModal.classList.remove('open');
    document.body.style.overflow = '';
    adoptForm.reset();
  };

  adoptClose?.addEventListener('click', closeAdoptModal);
  
  // Close Modal when clicking outside the card
  adoptModal?.addEventListener('click', (e) => {
    if (e.target === adoptModal) {
      closeAdoptModal();
    }
  });

  // Adoption Form Submit
  adoptForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const dogName = modalDogInputName.value;
    
    // Simulate API Request
    showToast(
      'Application Submitted!',
      `Thank you for applying to adopt ${dogName}. The NGO will reach out within 48 hours.`,
      'success'
    );
    
    closeAdoptModal();
  });

  // ==========================================
  // Donation Calculator & Payment Modal
  // ==========================================
  const freqButtons = document.querySelectorAll('.freq-btn');
  const presetButtons = document.querySelectorAll('.preset-btn');
  const customInput = document.getElementById('custom-donation-input');
  const impactAmountTitle = document.getElementById('impact-amount-title');
  const impactDescription = document.getElementById('impact-description');
  const donateSubmitBtn = document.getElementById('donate-submit-btn');

  // Donation State
  let currentAmount = 1000;
  let currentFrequency = 'one-time';

  // Impact Data Configurations
  const getImpactMessage = (amount, frequency) => {
    const isMonthly = frequency === 'monthly';
    const prefix = isMonthly ? 'Every month, this funds: ' : 'Your donation provides: ';
    
    if (amount < 500) {
      return {
        title: `A ₹${amount} donation helps:`,
        desc: `${prefix}Essential medical supplies, sterile bandages, and antiseptics for street rescue cases.`
      };
    } else if (amount >= 500 && amount < 1000) {
      return {
        title: `A ₹${amount} donation provides:`,
        desc: `${prefix}One week of nutritious meals, fresh water, and basic de-worming for a street dog.`
      };
    } else if (amount >= 1000 && amount < 2500) {
      return {
        title: `A ₹${amount} donation provides:`,
        desc: `${prefix}Complete primary vaccinations (anti-rabies and 7-in-1) and full de-worming for one stray.`
      };
    } else if (amount >= 2500 && amount < 5000) {
      return {
        title: `A ₹${amount} donation provides:`,
        desc: `${prefix}Full sterilization spay/neuter surgery, vaccinations, and recovery boarding.`
      };
    } else {
      return {
        title: `A ₹${amount} donation provides:`,
        desc: `${prefix}Sponsorship for a critical emergency surgery (e.g. fracture repair) and 1 month of recovery shelter.`
      };
    }
  };

  const updateDonationImpact = () => {
    const message = getImpactMessage(currentAmount, currentFrequency);
    impactAmountTitle.textContent = message.title;
    impactDescription.textContent = message.desc;
  };

  // Frequency Toggle
  freqButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      freqButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFrequency = btn.getAttribute('data-freq');
      updateDonationImpact();
    });
  });

  // Preset Amount Select
  presetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      presetButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const val = parseInt(btn.getAttribute('data-amount'), 10);
      currentAmount = val;
      customInput.value = val;
      
      updateDonationImpact();
    });
  });

  // Custom Amount Input
  customInput?.addEventListener('input', (e) => {
    let val = parseInt(e.target.value, 10);
    if (isNaN(val) || val <= 0) val = 0;
    
    currentAmount = val;
    
    // Check if matches preset
    presetButtons.forEach(btn => {
      const amt = parseInt(btn.getAttribute('data-amount'), 10);
      if (amt === val) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
    
    updateDonationImpact();
  });

  // Open Payment Modal
  const paymentModal = document.getElementById('payment-modal');
  const paymentClose = document.getElementById('payment-modal-close');
  const paymentAmountDisplay = document.getElementById('payment-amount-display');
  const paymentBtnAmount = document.getElementById('payment-btn-amount');
  
  const paymentForm = document.getElementById('payment-details-form');
  const paymentPhaseInput = document.getElementById('payment-phase-input');
  const paymentPhaseSuccess = document.getElementById('payment-phase-success');
  const successAmountDisplay = document.getElementById('success-amount-display');
  const successEmailDisplay = document.getElementById('success-email-display');
  const successCloseBtn = document.getElementById('success-close-btn');

  donateSubmitBtn?.addEventListener('click', () => {
    if (currentAmount < 100) {
      showToast('Min Donation Amount', 'Please donate at least ₹100 to support the NGO.', 'warning');
      return;
    }
    
    // Set up modal variables
    const freqSuffix = currentFrequency === 'monthly' ? '/month' : '';
    paymentAmountDisplay.textContent = `₹${currentAmount}${freqSuffix}`;
    paymentBtnAmount.textContent = `₹${currentAmount}${freqSuffix}`;
    
    paymentPhaseInput.classList.remove('hidden');
    paymentPhaseSuccess.classList.add('hidden');
    
    paymentModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  // Close Payment Modal
  const closePaymentModal = () => {
    paymentModal.classList.remove('open');
    document.body.style.overflow = '';
    paymentForm.reset();
  };

  paymentClose?.addEventListener('click', closePaymentModal);
  paymentModal?.addEventListener('click', (e) => {
    if (e.target === paymentModal) {
      closePaymentModal();
    }
  });

  // Credit Card Formatting Helper
  const cardInput = document.getElementById('p-card');
  cardInput?.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let formattedValue = '';
    for (let i = 0; i < value.length; i++) {
      if (i > 0 && i % 4 === 0) {
        formattedValue += ' ';
      }
      formattedValue += value[i];
    }
    e.target.value = formattedValue;
  });

  // Expiry Date Formatting Helper (MM/YY)
  const expiryInput = document.getElementById('p-expiry');
  expiryInput?.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\//g, '').replace(/[^0-9]/gi, '');
    if (value.length > 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
  });

  // Payment Form Process simulation
  paymentForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const submitBtn = document.getElementById('payment-process-btn');
    const originalText = submitBtn.innerHTML;
    
    // Simulate Loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Processing Securely...</span> <i data-lucide="loader-2" class="animate-spin"></i>`;
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }

    setTimeout(() => {
      // Re-enable and reset
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      // Extract details
      const email = document.getElementById('p-email').value;
      const freqSuffix = currentFrequency === 'monthly' ? '/month' : '';
      
      // Update success details
      successAmountDisplay.textContent = `₹${currentAmount}${freqSuffix}`;
      successEmailDisplay.textContent = email;

      // Swap Phases
      paymentPhaseInput.classList.add('hidden');
      paymentPhaseSuccess.classList.remove('hidden');
      
      showToast('Donation Successful', 'Thank you for your generous contribution!', 'success');
    }, 1500);
  });

  // Finish Success flow
  successCloseBtn?.addEventListener('click', closePaymentModal);

  // ==========================================
  // Care Accordion Interaction
  // ==========================================
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');
      
      // Close all accordion items
      document.querySelectorAll('.accordion-item').forEach(i => {
        i.classList.remove('active');
      });
      
      // Toggle current
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // Download Guide Button click
  const downloadBtn = document.getElementById('download-guide-btn');
  downloadBtn?.addEventListener('click', () => {
    showToast('Download Started', 'Your Stray Dog Care PDF is now downloading.', 'success');
  });

  // ==========================================
  // Volunteer and Newsletter Submissions
  // ==========================================
  const volunteerForm = document.getElementById('volunteer-form');
  volunteerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('v-name').value;
    
    showToast(
      'Application Received!',
      `Thank you, ${name}. Our volunteer coordinator will email you shortly.`,
      'success'
    );
    volunteerForm.reset();
  });

  const newsletterForm = document.getElementById('newsletter-form');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('news-email').value;
    
    showToast(
      'Subscribed!',
      `Success! ${email} has been added to our weekly updates.`,
      'success'
    );
    newsletterForm.reset();
  });

  // ==========================================
  // Custom Toast Alerts System
  // ==========================================
  const toastContainer = document.getElementById('toast-container');

  const showToast = (title, message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let iconName = 'check-circle';
    if (type === 'warning') iconName = 'alert-triangle';
    if (type === 'error') iconName = 'x-circle';

    toast.innerHTML = `
      <div class="toast-icon">
        <i data-lucide="${iconName}"></i>
      </div>
      <div class="toast-content">
        <h5>${title}</h5>
        <p>${message}</p>
      </div>
    `;

    toastContainer.appendChild(toast);
    
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }

    // Auto-remove toast after 4.5 seconds
    setTimeout(() => {
      toast.classList.add('removing');
      toast.addEventListener('animationend', () => {
        toast.remove();
      });
    }, 4500);
  };
});
