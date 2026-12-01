document.querySelectorAll('.toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
    document.getElementById(button.getAttribute('aria-controls')).hidden = open;
  });
});
const gate = document.getElementById('member-gate');
if (gate) {
  setTimeout(() => { gate.hidden = false; }, 400);
  document.getElementById('member-yes').addEventListener('click', () => { gate.remove(); });
}
