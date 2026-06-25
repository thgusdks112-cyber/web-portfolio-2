document.addEventListener('DOMContentLoaded', () => {
  initScrollHeader();
  initCategoryFilter();
  initSubmitForm();
  initScrollReveal();
});

/**
 * 1. Header scroll effect
 * Adds shadow and changes background opacity when scrolling down
 */
function initScrollHeader() {
  const header = document.querySelector('.global-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once initially
}

/**
 * 2. Category filtering on index.html
 * Shows/hides portfolio cards in the Latest Works section based on selected category
 */
function initCategoryFilter() {
  const chips = document.querySelectorAll('.category-chip-interactive');
  const cards = document.querySelectorAll('.grid-section .portfolio-card');
  
  if (!chips.length || !cards.length) return;

  chips.forEach(chip => {
    chip.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Remove active class from all chips and add to the clicked one
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const filterValue = chip.textContent.trim().toLowerCase();

      cards.forEach(card => {
        const cardCategory = card.querySelector('.category-chip').textContent.trim().toLowerCase();
        
        // Show all or filter matching
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px) scale(0.98)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300); // Wait for transition to finish
        }
      });
    });
  });
}

/**
 * 3. File upload and submit form interactions in submit.html
 */
function initSubmitForm() {
  const dragDropArea = document.querySelector('.drag-drop-area');
  const fileInput = document.querySelector('#thumbnail-file');
  const form = document.querySelector('.portfolio-form');

  if (dragDropArea && fileInput) {
    const hintText = dragDropArea.querySelector('.upload-hint');

    // Drag-over styling
    dragDropArea.addEventListener('dragover', (e) => {
      e.preventDefault();
      dragDropArea.style.borderColor = 'var(--accent-blue)';
      dragDropArea.style.backgroundColor = 'rgba(79, 156, 249, 0.08)';
    });

    dragDropArea.addEventListener('dragleave', () => {
      dragDropArea.style.borderColor = 'var(--border-color)';
      dragDropArea.style.backgroundColor = 'rgba(245, 248, 252, 0.5)';
    });

    dragDropArea.addEventListener('drop', (e) => {
      e.preventDefault();
      dragDropArea.style.borderColor = 'var(--border-color)';
      dragDropArea.style.backgroundColor = 'rgba(245, 248, 252, 0.5)';
      
      if (e.dataTransfer.files.length) {
        fileInput.files = e.dataTransfer.files;
        updateFileNameFeedback(e.dataTransfer.files[0].name);
      }
    });

    fileInput.addEventListener('change', () => {
      if (fileInput.files.length) {
        updateFileNameFeedback(fileInput.files[0].name);
      }
    });

    function updateFileNameFeedback(name) {
      if (hintText) {
        hintText.innerHTML = `선택된 파일: <strong style="color: var(--accent-blue);">${name}</strong>`;
      }
    }
  }

  // Handle Form Submission Success Alert
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Premium Modal popup simulation instead of simple alert
      const designerName = document.querySelector('#designer-name').value;
      
      // Create Modal Container
      const modal = document.createElement('div');
      modal.className = 'custom-modal-overlay';
      modal.innerHTML = `
        <div class="custom-modal">
          <div class="modal-success-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
          </div>
          <h2>제출 완료!</h2>
          <p>안녕하세요, <strong>${designerName}</strong>님.<br>제출해주신 작품은 디자인 심사를 거친 후 24시간 내에 아카이브에 게시됩니다.</p>
          <button class="btn btn-primary modal-close-btn">확인</button>
        </div>
      `;
      document.body.appendChild(modal);

      // Animation in
      setTimeout(() => {
        modal.classList.add('show');
      }, 10);

      // Close modal and redirect back to gallery
      modal.querySelector('.modal-close-btn').addEventListener('click', () => {
        modal.classList.remove('show');
        setTimeout(() => {
          modal.remove();
          window.location.href = 'index.html';
        }, 300);
      });
    });
  }
}

/**
 * 4. Micro scroll animation (Reveal elements on scroll)
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.portfolio-card, .section-title, .section-subtitle, .tip-card');
  
  if (!revealElements.length) return;

  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Reveal only once
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    // Add initial hidden style classes
    el.classList.add('reveal-init');
    observer.observe(el);
  });
}
