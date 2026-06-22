/* ==========================================================================
   KindredPaws - Medical Gallery Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ==========================================
  // Header Mobile Menu Toggle
  // ==========================================
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  mobileToggle?.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    mobileToggle.classList.toggle('open');
    
    const isMenuOpen = navMenu.classList.contains('open');
    mobileToggle.querySelector('.menu-icon').style.display = isMenuOpen ? 'none' : 'block';
    mobileToggle.querySelector('.close-icon').style.display = isMenuOpen ? 'block' : 'none';
  });

  // ==========================================
  // Search & Filter System for Medical Registry
  // ==========================================
  const searchInput = document.getElementById('gallery-search');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card-item');

  const filterGallery = () => {
    const query = searchInput.value.toLowerCase().trim();
    const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');

    galleryCards.forEach(card => {
      const name = card.querySelector('h3').textContent.toLowerCase();
      const injury = card.querySelector('.injury-meta').textContent.toLowerCase();
      const desc = card.querySelector('.injury-desc').textContent.toLowerCase();
      const ngo = card.getAttribute('data-ngo').toLowerCase();
      const status = card.getAttribute('data-status').toLowerCase();
      const ageGroup = card.getAttribute('data-age-group').toLowerCase();

      const matchesSearch = name.includes(query) || injury.includes(query) || desc.includes(query) || ngo.includes(query);
      
      let matchesFilter = false;
      if (activeFilter === 'all') {
        matchesFilter = true;
      } else if (activeFilter === 'critical') {
        matchesFilter = status === 'critical';
      } else if (activeFilter === 'healing') {
        matchesFilter = status === 'healing';
      } else if (activeFilter === 'puppy') {
        matchesFilter = ageGroup === 'puppy' || status === 'puppy';
      }

      if (matchesSearch && matchesFilter) {
        card.style.display = 'flex';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      } else {
        card.style.display = 'none';
      }
    });
  };

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterGallery();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', filterGallery);
  }

  // ==========================================
  // Sponsorship Modal & Payment Management
  // ==========================================
  const sponsorModal = document.getElementById('sponsor-modal');
  const sponsorClose = document.getElementById('sponsor-modal-close');
  const sponsorForm = document.getElementById('sponsor-payment-form');
  const sponsorTriggers = document.querySelectorAll('.sponsor-trigger');

  const modalSponsorDogImg = document.getElementById('modal-sponsor-dog-img');
  const modalSponsorDogName = document.getElementById('modal-sponsor-dog-name');
  const modalSponsorDogNgo = document.getElementById('modal-sponsor-dog-ngo');
  const modalSponsorInputName = document.getElementById('modal-sponsor-input-name');

  const sponsorAmountInput = document.getElementById('sp-amount');
  const sponsorBtnAmount = document.getElementById('sponsor-btn-amount');

  const sponsorPhaseInput = document.getElementById('sponsor-phase-input');
  const sponsorPhaseSuccess = document.getElementById('sponsor-phase-success');
  const successSponsorDog = document.getElementById('success-sponsor-dog');
  const successSponsorAmount = document.getElementById('success-sponsor-amount');
  const successSponsorEmail = document.getElementById('success-sponsor-email');
  const successSponsorCloseBtn = document.getElementById('success-sponsor-close-btn');

  // Open Modal
  sponsorTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-animal-name');
      const img = btn.getAttribute('data-animal-img');
      const ngo = btn.getAttribute('data-ngo');

      modalSponsorDogImg.src = img;
      modalSponsorDogName.textContent = name;
      modalSponsorDogNgo.textContent = ngo;
      modalSponsorInputName.value = name;

      // Reset values
      sponsorAmountInput.value = '1000';
      sponsorBtnAmount.textContent = '₹1000';

      sponsorPhaseInput.classList.remove('hidden');
      sponsorPhaseSuccess.classList.add('hidden');

      sponsorModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  // Dynamic sponsor button amount update
  sponsorAmountInput?.addEventListener('input', (e) => {
    let val = parseInt(e.target.value, 10);
    if (isNaN(val) || val <= 0) val = 0;
    sponsorBtnAmount.textContent = `₹${val}`;
  });

  // Close Modal
  const closeSponsorModal = () => {
    sponsorModal.classList.remove('open');
    document.body.style.overflow = '';
    sponsorForm.reset();
  };

  sponsorClose?.addEventListener('click', closeSponsorModal);
  sponsorModal?.addEventListener('click', (e) => {
    if (e.target === sponsorModal) {
      closeSponsorModal();
    }
  });

  // Formatting helpers for checkout card details
  const cardInput = document.getElementById('sp-card');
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

  const expiryInput = document.getElementById('sp-expiry');
  expiryInput?.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\//g, '').replace(/[^0-9]/gi, '');
    if (value.length > 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
  });

  // Sponsor Form Submit handler
  sponsorForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const amountVal = parseInt(sponsorAmountInput.value, 10);
    if (isNaN(amountVal) || amountVal < 100) {
      showToast('Min Sponsor Amount', 'Please sponsor at least ₹100 for this street hero.', 'warning');
      return;
    }

    const processBtn = document.getElementById('sponsor-process-btn');
    const originalText = processBtn.innerHTML;

    // Simulate Processing state
    processBtn.disabled = true;
    processBtn.innerHTML = `<span>Processing Securely...</span> <i data-lucide="loader-2" class="animate-spin"></i>`;
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }

    setTimeout(() => {
      processBtn.disabled = false;
      processBtn.innerHTML = originalText;

      const email = document.getElementById('sp-email').value;
      const dogName = modalSponsorInputName.value;

      // Update success page details
      successSponsorDog.textContent = dogName;
      successSponsorAmount.textContent = `₹${amountVal.toLocaleString('en-IN')}`;
      successSponsorEmail.textContent = email;

      // Swap Phases
      sponsorPhaseInput.classList.add('hidden');
      sponsorPhaseSuccess.classList.remove('hidden');

      showToast(
        'Sponsorship Success!',
        `You have successfully sponsored ₹${amountVal.toLocaleString('en-IN')} for ${dogName}!`,
        'success'
      );
    }, 1500);
  });

  // Finish Sponsorship Success screen close
  successSponsorCloseBtn?.addEventListener('click', closeSponsorModal);

  // ==========================================
  // Newsletter Submissions
  // ==========================================
  const newsletterForm = document.getElementById('newsletter-form');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('news-email').value;
    
    showToast(
      'Subscribed!',
      `Success! ${email} has been registered for rescue drive updates.`,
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

    setTimeout(() => {
      toast.classList.add('removing');
      toast.addEventListener('animationend', () => {
        toast.remove();
      });
    }, 4500);
  };
});
