
document.addEventListener('DOMContentLoaded', function(){
  // Payment form handling
  var paymentForm = document.getElementById('paymentForm');
  if(paymentForm){
    paymentForm.addEventListener('submit', function(e){
      e.preventDefault();
      var myModal = new bootstrap.Modal(document.getElementById('paymentSuccessModal'));
      myModal.show();
      paymentForm.reset();
    });
  }
  // Contact form demo (prevent actual submit)
  var contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      alert('Mesajınız alındı, teşekkürler!');
      contactForm.reset();
    });
  }
});
