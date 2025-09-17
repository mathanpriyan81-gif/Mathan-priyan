document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  if(email && message) {
    document.getElementById('response').innerText = `Thank you for your message! We'll get back to you at ${email}.`;
    this.reset();
  } else {
    document.getElementById('response').innerText = "Please fill in all fields.";
  }
});