// samkoja-landing main.js

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initSplitHero();
  initRecentOrdersTicker();
  initOrderForm();
  initSmoothScroll();
});

/**
 * Sticky Glassmorphic Navbar & Mobile Menu
 */
function initNavbar() {
  const header = document.getElementById('main-header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('bg-brand-dark/90', 'border-b', 'border-white/10', 'py-3');
      header.classList.remove('bg-transparent', 'py-5');
    } else {
      header.classList.remove('bg-brand-dark/90', 'border-b', 'border-white/10', 'py-3');
      header.classList.add('bg-transparent', 'py-5');
    }

    // Update active nav link based on scroll position
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('text-brand-gold', 'font-medium');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('text-brand-gold', 'font-medium');
      }
    });
  });

  // Mobile menu toggle
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      const icon = mobileMenuBtn.querySelector('i');
      if (icon) {
        if (mobileMenu.classList.contains('hidden')) {
          icon.className = 'fas fa-bars text-xl';
        } else {
          icon.className = 'fas fa-times text-xl';
        }
      }
    });

    // Close menu when clicking link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) icon.className = 'fas fa-bars text-xl';
      });
    });
  }
}

/**
 * Interactive Dual Split Hero Section
 */
function initSplitHero() {
  const premiumSide = document.getElementById('hero-premium-side');
  const pickleballSide = document.getElementById('hero-pickleball-side');
  const heroContainer = document.getElementById('hero-container');

  if (premiumSide && pickleballSide && heroContainer) {
    // Left side hover
    premiumSide.addEventListener('mouseenter', () => {
      heroContainer.style.backgroundImage = 'radial-gradient(circle at 25% 50%, rgba(138, 21, 27, 0.25) 0%, transparent 60%)';
    });

    // Right side hover
    pickleballSide.addEventListener('mouseenter', () => {
      heroContainer.style.backgroundImage = 'radial-gradient(circle at 75% 50%, rgba(223, 255, 0, 0.15) 0%, transparent 60%)';
    });

    // Reset on leave
    heroContainer.addEventListener('mouseleave', () => {
      heroContainer.style.backgroundImage = '';
    });
  }
}

/**
 * Social Proof - Real-time Recent Orders Notification Ticker (FOMO)
 */
function initRecentOrdersTicker() {
  const ticker = document.getElementById('recent-orders-ticker');
  if (!ticker) return;

  const names = ['Anh Minh', 'Chị Thủy', 'Anh Hoàng', 'Chị Lan', 'Anh Tuấn', 'Chị Mai', 'Anh Đức', 'Chị Hạnh', 'Anh Khánh', 'Chị Vy'];
  const locations = ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ', 'Bình Dương', 'Đồng Nai', 'Quảng Ninh', 'Vinh', 'Nha Trang'];
  const products = [
    '1 Hộp Hồng Sâm Jung Kian Premium (20 gói)',
    '1 Hộp Hồng Sâm Jung Kian Premium (60 gói)',
    '1 Hộp Hồng Sâm Pickleball Jung Kian (30 gói)',
    'Combo 1 Premium + 1 Pickleball',
    '2 Hộp Hồng Sâm Pickleball Jung Kian'
  ];
  const times = ['vừa xong', '1 phút trước', '3 phút trước', '5 phút trước', '7 phút trước'];

  function showNotification() {
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomLoc = locations[Math.floor(Math.random() * locations.length)];
    const randomProduct = products[Math.floor(Math.random() * products.length)];
    const randomTime = times[Math.floor(Math.random() * times.length)];

    // Update content
    ticker.querySelector('.ticker-user').textContent = `${randomName} (${randomLoc})`;
    ticker.querySelector('.ticker-product').textContent = randomProduct;
    ticker.querySelector('.ticker-time').textContent = randomTime;

    // Show ticker
    ticker.classList.remove('translate-y-48', 'opacity-0');
    ticker.classList.add('translate-y-0', 'opacity-100');

    // Hide after 6 seconds
    setTimeout(() => {
      ticker.classList.remove('translate-y-0', 'opacity-100');
      ticker.classList.add('translate-y-48', 'opacity-0');
    }, 6000);
  }

  // Initial delay, then display every 20-30 seconds
  setTimeout(showNotification, 5000);
  setInterval(() => {
    showNotification();
  }, 25000);

  // Close button
  const closeBtn = ticker.querySelector('.ticker-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      ticker.classList.remove('translate-y-0', 'opacity-100');
      ticker.classList.add('translate-y-48', 'opacity-0');
    });
  }
}

/**
 * Lead capture Form logic & Tab switches
 */
function initOrderForm() {
  const form = document.getElementById('consult-order-form');
  const productSelect = document.getElementById('form-product-select');
  const formCard = document.getElementById('form-card');
  const submitBtn = document.getElementById('form-submit-btn');
  const successModal = document.getElementById('success-modal');
  const successModalClose = document.getElementById('success-modal-close');
  const successDetails = document.getElementById('success-details');
  const successZaloLink = document.getElementById('success-zalo-link');

  // Handle Zalo button auto-copy
  if (successZaloLink) {
    successZaloLink.addEventListener('click', () => {
      const copyText = successZaloLink.getAttribute('data-copy-text');
      if (copyText) {
        navigator.clipboard.writeText(copyText)
          .then(() => {
            alert('Đã tự động sao chép thông tin đơn hàng! Bạn chỉ cần Dán (Ctrl+V hoặc nhấn giữ chọn Dán) vào khung chat Zalo để gửi.');
          })
          .catch(err => {
            console.error('Không thể tự động sao chép:', err);
          });
      }
    });
  }

  // Quick select buttons from product cards
  const selectPremium20Btn = document.getElementById('select-premium-20');
  const selectPremium60Btn = document.getElementById('select-premium-60');
  const selectPickleballBtn = document.getElementById('select-pickleball');

  function updateFormTheme(productValue) {
    // Remove both custom active themes
    formCard.classList.remove('border-brand-gold/30', 'border-brand-lime/30');
    submitBtn.classList.remove('active-tab-gold', 'active-tab-lime');
    submitBtn.classList.add('bg-white', 'text-brand-dark');

    if (productValue.includes('premium')) {
      formCard.classList.add('border-brand-gold/30');
      submitBtn.classList.remove('bg-white', 'text-brand-dark');
      submitBtn.classList.add('active-tab-gold');
    } else if (productValue.includes('pickleball')) {
      formCard.classList.add('border-brand-lime/30');
      submitBtn.classList.remove('bg-white', 'text-brand-dark');
      submitBtn.classList.add('active-tab-lime');
    }
  }

  if (productSelect) {
    productSelect.addEventListener('change', (e) => {
      updateFormTheme(e.target.value);
    });
    // Trigger initial theme style
    updateFormTheme(productSelect.value);
  }

  // Pre-fill form from product section buttons and scroll to form
  function bindQuickSelect(btn, value) {
    if (btn) {
      btn.addEventListener('click', () => {
        if (productSelect) {
          productSelect.value = value;
          updateFormTheme(value);
        }
        document.getElementById('dang-ky').scrollIntoView({ behavior: 'smooth' });
      });
    }
  }

  bindQuickSelect(selectPremium20Btn, 'premium-20');
  bindQuickSelect(selectPremium60Btn, 'premium-60');
  bindQuickSelect(selectPickleballBtn, 'pickleball-30');

  // Form submission handler
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name').value.trim();
      const phone = document.getElementById('form-phone').value.trim();
      const address = document.getElementById('form-address').value.trim();
      const product = productSelect ? productSelect.options[productSelect.selectedIndex].text : '';
      const notes = document.getElementById('form-notes').value.trim();

      // Form validation
      if (!name || !phone) {
        alert('Vui lòng điền đầy đủ Họ tên và Số điện thoại liên hệ!');
        return;
      }

      const phoneRegex = /^(0|84)(3|5|7|8|9)[0-9]{8}$/;
      if (!phoneRegex.test(phone.replace(/\s+/g, ''))) {
        alert('Số điện thoại không hợp lệ! Vui lòng nhập số điện thoại Việt Nam gồm 10 chữ số.');
        return;
      }

      // Prepare Telegram message details
      const botToken = '8491108915:AAG_xabe5_G0yH9o8Gve1gk_GJZuuOElOFE';
      const chatId = '868856009';
      
      const messageText = `<b>🔔 ĐƠN HÀNG MỚI - SAMKOJA.SHOP</b>\n` +
                          `----------------------------------\n` +
                          `👤 <b>Khách hàng:</b> ${name}\n` +
                          `📞 <b>Số điện thoại:</b> ${phone}\n` +
                          `📦 <b>Sản phẩm:</b> ${product}\n` +
                          `📍 <b>Địa chỉ:</b> ${address || 'Không ghi rõ (gọi điện xác nhận)'}\n` +
                          `💬 <b>Ghi chú:</b> ${notes || 'Không có'}\n` +
                          `----------------------------------\n` +
                          `📅 <i>Thời gian: ${new Date().toLocaleString('vi-VN')}</i>`;

      // Send to Telegram in background
      fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: messageText,
          parse_mode: 'HTML'
        })
      })
      .then(response => {
        if (!response.ok) {
          console.error('Telegram API error:', response.statusText);
        }
      })
      .catch(error => {
        console.error('Telegram fetch error:', error);
      });

      // Show sending state
      submitBtn.disabled = true;
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner animate-spin mr-2"></i> Đang gửi yêu cầu...';

      // Store lead in localStorage
      const leadData = {
        name,
        phone,
        address,
        product,
        notes,
        timestamp: new Date().toISOString()
      };

      const existingLeads = JSON.parse(localStorage.getItem('samkoja_leads') || '[]');
      existingLeads.push(leadData);
      localStorage.setItem('samkoja_leads', JSON.stringify(existingLeads));

      // Simulate a small delay for transitions and show success modal
      setTimeout(() => {
        const zaloPhone = '0935579989'; // Hot line admin phone number to chat
        const copyText = `Chào SamKoja! Tôi muốn đặt hàng:\n` +
                         `- Họ tên: ${name}\n` +
                         `- Số điện thoại: ${phone}\n` +
                         `- Sản phẩm: ${product}\n` +
                         `- Địa chỉ: ${address || 'Không ghi rõ'}\n` +
                         `- Ghi chú: ${notes || 'Không có'}`;

        // Update modal content
        if (successDetails) {
          successDetails.innerHTML = `
            <div class="space-y-2 text-left text-sm bg-white/5 p-4 rounded-lg border border-white/10">
              <p><strong>Khách hàng:</strong> ${name}</p>
              <p><strong>Số điện thoại:</strong> ${phone}</p>
              <p><strong>Sản phẩm chọn:</strong> ${product}</p>
              <p><strong>Địa chỉ nhận hàng:</strong> ${address || 'Nhân viên sẽ gọi điện xác nhận'}</p>
            </div>
          `;
        }

        if (successZaloLink) {
          successZaloLink.href = `https://zalo.me/${zaloPhone}`;
          successZaloLink.setAttribute('data-copy-text', copyText);
        }

        // Show Success Modal
        if (successModal) {
          successModal.classList.remove('hidden');
          successModal.classList.add('flex');
        }

        // Reset form
        form.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }, 1000);
    });
  }

  // Close Success Modal
  if (successModalClose && successModal) {
    successModalClose.addEventListener('click', () => {
      successModal.classList.add('hidden');
      successModal.classList.remove('flex');
    });
  }
}

/**
 * Smooth scroll helper
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });
}
