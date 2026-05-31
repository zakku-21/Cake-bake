// Product Filter Functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const productItems = document.querySelectorAll('.product-item');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Remove active class from all buttons
    filterButtons.forEach(btn => btn.classList.remove('active'));
    // Add active class to clicked button
    button.classList.add('active');

    const filterValue = button.getAttribute('data-filter');

    productItems.forEach(item => {
      const categories = item.getAttribute('data-category');
      
      if (filterValue === 'all' || categories.includes(filterValue)) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// Add to Order Button Functionality
const addToOrderButtons = document.querySelectorAll('.btn-small');

addToOrderButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    const productItem = e.target.closest('.product-item');
    const productName = productItem.querySelector('h4').textContent;
    
    // Visual feedback
    button.textContent = 'Added ✓';
    button.style.background = 'linear-gradient(135deg, #2ed573, #26de81)';
    
    // Reset button after 2 seconds
    setTimeout(() => {
      button.textContent = 'Add to Order';
      button.style.background = '';
    }, 2000);

    // Optional: Add to WhatsApp message
    console.log(`Added to order: ${productName}`);
  });
});

// Order Form Functionality
const orderForm = document.getElementById("orderForm");
const formMessage = document.getElementById("formMessage");

if (orderForm) {
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const eventType = document.getElementById("eventType").value;
    const details = document.getElementById("details").value.trim();

    if (!name || !phone || !eventType) {
      formMessage.textContent = "Please fill in your name, phone number, and event type.";
      formMessage.className = "form-message error";
      return;
    }

    formMessage.textContent =
      `Thanks ${name}! Your ${eventType} cake request has been received. We will contact you at ${phone}` +
      (details ? " to confirm your custom cake details." : " shortly with cake options.");

    formMessage.className = "form-message success";
    orderForm.reset();
  });
}
