async function register() {
  await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: username.value,
      email: email.value,
      password: password.value
    })
  })
  alert('Registered successfully')
  window.location.href = 'login.html'
}

async function login() {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: email.value,
      password: password.value
    })
  })
  const data = await res.json()
  if (!data.token) { alert('Login failed'); return; }
  localStorage.setItem('token', data.token)
  window.location.href = 'index.html'
}

document.getElementById('logoutLink')?.addEventListener('click', () => {
  localStorage.removeItem('token')
  window.location.href = 'login.html'
})
