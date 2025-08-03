const galleryItems = document.querySelectorAll('.gallery-item');
const modal = document.getElementById('modal');
const modalImage = document.getElementById('modal-image');
const modalCaption = document.getElementById('modal-caption');
const closeBtn = document.querySelector('.close');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
let currentIndex = 0;
let lastFocusedElement = null;

// Open modal with selected image
galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => openModal(index));
});

// Close modal
closeBtn.addEventListener('click', closeModal);

closeBtn.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    closeModal();
  }
});

// Close modal when clicking outside the image
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// Navigate to previous image
prevBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  showPrev();
});

// Navigate to next image
nextBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  showNext();
});

function showNext() {
  currentIndex = (currentIndex + 1) % galleryItems.length;
  updateModal();
}

// Navigate to previous image
function showPrev() {
  currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
  updateModal();
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (modal.classList.contains('show')) {
    if (e.key === 'ArrowLeft') {
      showPrev();
    } else if (e.key === 'ArrowRight') {
      showNext();
    } else if (e.key === 'Escape') {
      closeModal();
    }
  }
});

// Update modal content
function updateModal() {
  const img = galleryItems[currentIndex].querySelector('img');
  modalImage.src = img.src;
  modalImage.alt = img.alt;
  modalCaption.textContent = galleryItems[currentIndex].querySelector('.caption').textContent;
}

function openModal(index) {
  currentIndex = index;
  updateModal();
  modal.classList.add('show');
  lastFocusedElement = document.activeElement;
  closeBtn.focus();
  document.body.style.overflow = 'hidden'; // Prevent background scroll
}

function closeModal() {
  modal.classList.remove('show');
  if (lastFocusedElement) lastFocusedElement.focus();
  document.body.style.overflow = ''; // Restore scroll
}

// Touch navigation for mobile
let touchStartX = 0;
modal.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
});

modal.addEventListener('touchend', (e) => {
  const touchEndX = e.changedTouches[0].clientX;
  const swipeDistance = touchEndX - touchStartX;
  if (swipeDistance > 50) {
    // Swipe right (previous)
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    updateModal();
  } else if (swipeDistance < -50) {
    // Swipe left (next)
    currentIndex = (currentIndex + 1) % galleryItems.length;
    updateModal();
  }
});