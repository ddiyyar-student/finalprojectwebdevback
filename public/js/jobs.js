const container = document.getElementById('jobs')

async function loadJobs() {
  const token = localStorage.getItem('token')
  const res = await fetch('/api/jobs', {
    headers: { Authorization: 'Bearer ' + token }
  })
  const data = await res.json()

  data.forEach(j => {
    container.innerHTML += `<div>${j.title}</div>`
  })
}

loadJobs()
