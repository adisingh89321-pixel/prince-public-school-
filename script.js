document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // STICKY HEADER & SCROLL HIGHLIGHT
  // ==========================================
  const header = document.getElementById('main-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    // Header shadow & background scroll addition
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll active indicator highlight
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });

  // ==========================================
  // MOBILE NAVIGATION DRAWER
  // ==========================================
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleMobileMenu() {
    menuToggle.classList.toggle('active');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  }

  function closeMobileMenu() {
    menuToggle.classList.remove('active');
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  }

  menuToggle.addEventListener('click', toggleMobileMenu);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close drawer if clicking outside the container
  window.addEventListener('click', (e) => {
    if (mobileNav.classList.contains('open') && 
        !mobileNav.contains(e.target) && 
        !menuToggle.contains(e.target)) {
      closeMobileMenu();
    }
  });

  // ==========================================
  // FAQ ACCORDION TOGGLES
  // ==========================================
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const item = question.parentElement;
      const answer = question.nextElementSibling;
      const isActive = item.classList.contains('active');

      // Close all other FAQ items
      document.querySelectorAll('.faq-item').forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // ==========================================
  // GALLERY IMAGE FILTERS
  // ==========================================
  const filterTabs = document.querySelectorAll('.filter-tab');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Set active tab styling
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filterVal = tab.getAttribute('data-filter');

      galleryItems.forEach(item => {
        if (filterVal === 'all') {
          item.classList.remove('hidden');
        } else {
          if (item.classList.contains(filterVal)) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        }
      });
    });
  });

  // ==========================================
  // ADMISSION MODAL & DYNAMIC TITLE UPDATE
  // ==========================================
  const modal = document.getElementById('admissions-modal');
  const closeModalBtn = document.getElementById('close-modal');
  const openModalBtns = document.querySelectorAll('.open-modal-btn');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalSubmitText = document.getElementById('modal-submit-text');
  const modalTypeInput = document.getElementById('modal-type');
  const modalForm = document.getElementById('modal-admissions-form');

  const ADMISSIONS_WHATSAPP = '918826813336';

  function openModal(type = 'admission') {
    modalTypeInput.value = type;

    // Set dynamic text depending on which CTA was clicked
    if (type === 'tour') {
      modalTitle.textContent = 'Book a Campus Tour & Counseling';
      modalSubtitle.textContent = 'Enter details below to schedule your personalized guided tour of our Rohini campus. Confirm visit date on WhatsApp.';
      modalSubmitText.textContent = 'Confirm Tour Booking via WhatsApp';
    } else {
      modalTitle.textContent = 'Apply for Admission 2026–27';
      modalSubtitle.textContent = 'Fill out details below to submit a registration inquiry for the 2026–27 academic session and speak with our admissions officer.';
      modalSubmitText.textContent = 'Submit Registration via WhatsApp';
    }

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    if (!mobileNav.classList.contains('open')) {
      document.body.style.overflow = '';
    }
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      closeMobileMenu();
      const type = btn.getAttribute('data-modal-type') || 'admission';
      openModal(type);
    });
  });

  closeModalBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // ==========================================
  // FORM VALIDATIONS & WHATSAPP REDIRECTS
  // ==========================================

  // Helper validation for 10-digit phone numbers
  function validatePhone(phone) {
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    return cleanPhone.length >= 10;
  }

  // 1. Hero Lead Capture Form
  const heroForm = document.getElementById('hero-lead-form');
  heroForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const parentName = document.getElementById('hero-parent-name').value.trim();
    const phone = document.getElementById('hero-parent-phone').value.trim();
    const childClass = document.getElementById('hero-child-class').value;
    const email = document.getElementById('hero-parent-email').value.trim();

    if (!validatePhone(phone)) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }

    let text = `🏫 *Prince Public School, Rohini*\n`;
    text += `*New Admissions Inquiry (2026-27)*\n\n`;
    text += `👤 *Parent Name:* ${parentName}\n`;
    text += `📞 *Phone Number:* ${phone}\n`;
    text += `🎓 *Seeking Class:* ${childClass}\n`;
    text += `✉️ *Email Address:* ${email}\n\n`;
    text += `Please contact me to confirm the admissions process. Thank you!`;

    const whatsappUrl = `https://api.whatsapp.com/send?phone=${ADMISSIONS_WHATSAPP}&text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
    heroForm.reset();
  });

  // 2. Contact Us Inquiry Form
  const contactForm = document.getElementById('contact-inquiry-form');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const parentName = document.getElementById('contact-parent-name').value.trim();
    const phone = document.getElementById('contact-phone').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const childClass = document.getElementById('contact-class').value;
    const message = document.getElementById('contact-message').value.trim();

    if (!validatePhone(phone)) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }

    let text = `🏫 *Prince Public School, Rohini*\n`;
    text += `*Admissions & Info Query*\n\n`;
    text += `👤 *Parent Name:* ${parentName}\n`;
    text += `📞 *Phone Number:* ${phone}\n`;
    text += `🎓 *Seeking Class:* ${childClass}\n`;
    text += `✉️ *Email Address:* ${email}\n`;
    if (message) {
      text += `💬 *Message:* ${message}\n`;
    }
    text += `\nPlease guide me on the registration process.`;

    const whatsappUrl = `https://api.whatsapp.com/send?phone=${ADMISSIONS_WHATSAPP}&text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
    contactForm.reset();
  });

  // 3. Modal Popup Form
  modalForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const parentName = document.getElementById('modal-parent-name').value.trim();
    const phone = document.getElementById('modal-phone').value.trim();
    const email = document.getElementById('modal-email').value.trim();
    const childClass = document.getElementById('modal-class').value;
    const notes = document.getElementById('modal-notes').value.trim();
    const type = modalTypeInput.value;

    if (!validatePhone(phone)) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }

    const typeLabel = type === 'tour' ? 'Campus Visit / Tour Request' : 'Online Registration Request';

    let text = `🏫 *Prince Public School, Rohini*\n`;
    text += `*${typeLabel} (2026-27)*\n\n`;
    text += `👤 *Parent Name:* ${parentName}\n`;
    text += `📞 *Phone:* ${phone}\n`;
    text += `🎓 *Seeking Class:* ${childClass}\n`;
    text += `✉️ *Email:* ${email}\n`;
    if (notes) {
      text += `💬 *Additional Notes:* ${notes}\n`;
    }
    text += `\nPlease connect with me on WhatsApp to finalize our registration/tour schedule.`;

    const whatsappUrl = `https://api.whatsapp.com/send?phone=${ADMISSIONS_WHATSAPP}&text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
    
    closeModal();
    modalForm.reset();
  });
});
