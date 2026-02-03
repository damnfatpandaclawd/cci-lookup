async function lookup() {
  const address = document.getElementById('address').value.trim();
  const result = document.getElementById('result');
  if (!address) { alert('Please enter an address'); return; }
  result.classList.add('show');
  result.innerHTML = '<p>Looking up ' + address.slice(0,20) + '...</p><p>Demo mode - real lookups coming soon!</p>';
}
document.getElementById('address').addEventListener('keypress', e => { if (e.key === 'Enter') lookup(); });