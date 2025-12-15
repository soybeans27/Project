// Simple form handler
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Para hindi mag-refresh agad

  alert("Thank you for reaching out! Your message has been sent.");
  
  // Optional: reset form
  this.reset();
});
