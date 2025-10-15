document.addEventListener('DOMContentLoaded', function () {
     const contactForm = document.getElementById('contactForm');

     if (contactForm) {
          contactForm.addEventListener('submit', function (e) {
               e.preventDefault();

               // Get form field values
               const name = document.getElementById('name').value.trim();
               const email = document.getElementById('email').value.trim();
               const message = document.getElementById('message').value.trim();

               // Validate form fields
               if (!name || !email || !message) {
                    showAlert('Please fill out all fields.', 'danger');
                    return;
               }

               if (!validateEmail(email)) {
                    showAlert('Please enter a valid email address.', 'danger');
                    return;
               }

               // Success message
               showAlert(`Thank you, ${name}! Your message has been received.`, 'success');

               // Reset the form
               contactForm.reset();
          });
     }

     // Function to validate email format
     function validateEmail(email) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return emailRegex.test(email);
     }

     // Function to show alert messages
     function showAlert(message, type) {
          const alertDiv = document.createElement('div');
          alertDiv.className = `alert alert-${type}`;
          alertDiv.textContent = message;

          // Insert alert into the DOM
          const formContainer = document.getElementById('contact');
          formContainer.insertBefore(alertDiv, contactForm);

          // Remove alert after 3 seconds
          setTimeout(() => {
               alertDiv.remove();
          }, 3000);
     }
});