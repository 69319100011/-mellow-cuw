document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id], footer[id]');
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  // 1. เปิด/ปิดเมนูบนหน้าจอมือถือ
  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // ปิดเมนูมือถืออัตโนมัติเมื่อคลิกลิงก์
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // 2. เปลี่ยนสถานะ Active เมนูตามตำแหน่งการเลื่อนหน้าจอ + ปุ่มกลับขึ้นบน
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // เงาใต้ Header
    if (scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // ปุ่ม Scroll to top
    if (scrollY > 350) {
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.remove('show');
    }

    // ไฮไลต์เมนูปัจจุบัน
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 3. ปุ่มคัดลอกโค้ดโปรโมชั่น
  const copyPromoBtn = document.getElementById('copyPromoBtn');
  const promoCode = document.getElementById('promoCode');
  const copyFeedback = document.getElementById('copyFeedback');

  copyPromoBtn.addEventListener('click', async () => {
    const codeText = promoCode.textContent.trim();
    try {
      await navigator.clipboard.writeText(codeText);
      copyFeedback.textContent = `คัดลอกโค้ด "${codeText}" เรียบร้อยแล้ว! แจ้งพนักงานที่หน้าร้านเพื่อรับสิทธิ์ได้เลย`;
    } catch (err) {
      copyFeedback.textContent = `รหัสโปรโมชั่นของคุณคือ "${codeText}" (ซื้อเครื่องดื่ม 1 แก้ว รับส่วนลดครัวซองต์ 15 บาท เมื่อซื้อคู่กัน)`;
    }
  });

  // 4. ระบบกดปุ่มสั่งซื้อสินค้า (Modal แสดงรายละเอียด)
  const orderButtons = document.querySelectorAll('.order-btn');
  const orderModal = document.getElementById('orderModal');
  const modalMessage = document.getElementById('modalMessage');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const confirmOrderBtn = document.getElementById('confirmOrderBtn');

  const closeModal = () => {
    orderModal.classList.remove('open');
    orderModal.setAttribute('aria-hidden', 'true');
  };

  orderButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const productName = btn.getAttribute('data-product');
      const productPrice = btn.getAttribute('data-price');
      modalMessage.innerHTML = `คุณได้เลือกเมนู <strong>${productName}</strong> ราคา <strong>${productPrice} บาท</strong><br>สามารถสั่งซื้อได้ที่หน้าร้าน MELLOW CUP ทุกสาขา`;
      orderModal.classList.add('open');
      orderModal.setAttribute('aria-hidden', 'false');
    });
  });

  closeModalBtn.addEventListener('click', closeModal);
  confirmOrderBtn.addEventListener('click', closeModal);

  orderModal.addEventListener('click', (e) => {
    if (e.target === orderModal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && orderModal.classList.contains('open')) {
      closeModal();
    }
  });
});