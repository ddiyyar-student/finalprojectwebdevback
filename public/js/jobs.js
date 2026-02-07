const jobsContainer = document.getElementById('jobs')

async function loadJobs() {
  const token = localStorage.getItem('token')
  const res = await fetch('/api/jobs', {
    headers: { Authorization: 'Bearer ' + token }
  })
  const jobs = await res.json()

  jobsContainer.innerHTML = ''
  jobs.forEach(job => {
    const div = document.createElement('div')
    div.className = 'job-card'
    div.innerHTML = `
      <h3>${job.title}</h3>
      <p><strong>Company:</strong> ${job.company}</p>
      <p>${job.description}</p>
    `
    jobsContainer.appendChild(div)
  })
}

loadJobs()
