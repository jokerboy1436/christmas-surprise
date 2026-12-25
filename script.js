
const params = new URLSearchParams(location.search);
const recipient = document.body.dataset.recipient || params.get('to') || 'Teacher';

document.getElementById('recipient').textContent = recipient;

document.getElementById('intro').textContent =
  `Dear ${recipient}, a little Christmas surprise has been prepared just for you.`;

document.getElementById('openGift').addEventListener('click', () => {
  document.getElementById('introPanel').classList.add('hidden');
  document.getElementById('greeting').classList.remove('hidden');
  document.getElementById('greeting').scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });
});
