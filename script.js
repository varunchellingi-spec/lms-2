const appointmentDate = document.getElementById('appointment-date');
const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);
appointmentDate.min = localDate;

const appointmentForm = document.getElementById('appointment-form');
const formMessage = document.getElementById('form-message');

appointmentForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!appointmentForm.reportValidity()) return;

  formMessage.textContent = 'Your appointment request is ready. This demo does not send or save your information.';
});
