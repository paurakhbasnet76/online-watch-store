/* 
  PRODUCT PREVIEW MODAL FUNCTIONS
  Handles showing/hiding product details in popup modal
*/

// Opens the product preview modal with specific product details
function openPreview(imgSrc, title, price, originalPrice, rating, desc) {
    // Get the modal element from the page
    const modal = document.getElementById('previewModal');
    
    // Update modal content with product details:
    document.getElementById('previewImg').src = imgSrc;          // Product image
    document.getElementById('previewTitle').innerText = title;   // Product name
    document.getElementById('previewPrice').innerText = price;   // Current price
    document.getElementById('previewOriginal').innerText = originalPrice; // Original price
    document.getElementById('previewRating').innerText = rating; // Star rating
    document.getElementById('previewDesc').innerText = desc;     // Description
    
    // Make the modal visible
    modal.style.display = 'block';
}

// Closes the product preview modal
function closePreview() {
    // Get the modal and hide it
    const modal = document.getElementById('previewModal');
    modal.style.display = 'none';
}

// Close modal when clicking outside the content
const previewModal = document.getElementById('previewModal');
if (previewModal) {
    window.addEventListener('click', function(event) {
        // If clicked directly on the modal background (not content)
        if (event.target == previewModal) {
            closePreview(); // Close the modal
        }
    });
}

/* 
  FORM VALIDATION FUNCTIONS
  Ensures user input is correct before submission
*/

// Validates the email subscription form
function validateSubscriptionForm(event) {
    event.preventDefault(); // Stop form from submitting normally
    
    // Get form values
    const email = document.getElementById('email').value;
    const emailError = document.getElementById('email-error');
    
    // Regular expression to check email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Check if email is invalid
    if (!emailRegex.test(email)) {
        emailError.style.display = 'block'; // Show error message
        return false; // Prevent form submission
    } else {
        emailError.style.display = 'none'; // Hide error if it was shown
        alert('Thank you for subscribing!'); // Success message
        document.getElementById('subscribe-form').reset(); // Clear form
        return true; // Allow form submission
    }
}

// Validates the contact form
function validateContactForm() {
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Check if required fields are empty
    if (name.trim() === '' || email.trim() === '') {
        alert('Name and Email fields cannot be empty.');
        return false; // Prevent form submission
    }

    // Check if email format is invalid
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return false; // Prevent form submission
    }

    // If all validations pass:
    alert('Thank you for your message! We will get back to you soon.');
    return true; // Allow form submission
}