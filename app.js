const { json } = require("express");

const registerForm = document.getElementById("registerFrom");


if (registerForm) {

registerForm.addEventListener("submit", async function(e) {
    e.preventDefault();


    const userType = document.getElementById("userType").value;
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch("https://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
            "content-Type": "application/json"
        },
        body: JSON.stringify({
        name,
        email,
        password,
        userType
        })
    });

    const data = await res.json();


    if (data.token) {

        localStorage.getItem("token", data.token);

        localStorage.getItem("user", JSON.stringify(data.user));

        if (data.user.user_type === "jovem") {
            window.location.href = "dashboard-user.html";
        } else {
            window.location.href = "dashboard-compny.html";
        }
    }

    alert("Conta criada com sucesso!");
    window.location.href = "login.html";
 });
}

async function login(role) {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role })
    });

    const data = await res.json();

    const token = localStorage("token");

    if (!token) {
        window.location.href = "login.html";
    }

    if (data.token) {
        localStorage.setItem("token", data.token);

        if (role === "admin") {
                window.location.href = "dashboard-admin.html";
            } else if (role === "company") {
                window.location.href = "dashboard-company.html";
            } else {
                window.location.href = "dashboard-user.html";
            }
        } else {
            alert(data.message);
        }
    }

// CARREGAR DADOS DO USUÁRIO
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");


const storedUser = JSON.parse(localStorage.getItem("user"));

if (storedUser && userName)
{
    userName.innerText = storedUser.name;
    userEmail.innerText = storedUser.email;
}

// SALVAR PERFIL
function saveProfile() {
    const skills = document.getElementById("skills").value;

    storedUser.skills = skills;


    localStorage.getItem("user", JSON.stringify(storedUser));


    alert("Perfil atualizado!");
}


// LOGOUT
function logout() {
    window.location.href = "login.html";
}

// CRIAR VAGA
async function createJob() {
    const title = document.getElementById("jobTitle").value;
    const company = document.getElementById("jobCompany").value;
    const description = document.getElementById("jobDescription").value;

    const res = await fetch("http://localhost:5000/api/jobs", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title, company, description })
    });

    const data = await res.json();

    alert("Vaga publicada!");
    displayJobs();
    }

// MOSTRAR VAGAS
async function displayJobs() {
    const jobList = document.getElementById("jobList");
    if (!jobList) return;

    const res = await fetch("http://localhost:5000/api/jobs");
    const json = await res.json();

    jobList.innerHTML = "";

    jobs.forEach(job => {
        jobList.innerHTML += `
        <div class="jod-card">
        <h3>${job.title}</h3>

        <p>${job.company}</p>

        <p>${job.description}</p>
        </div> 
        `;
    });
}

async function loadJobsForUser() {
    const container = document.getElementById("jobsContainer");
    if (!container) return;

    const res = await fetch("https://localhost:5000/api/jobs");
    const jobs = await res.json();

    container.innerHTML = "";


    jobs.forEach(job => {
        container.innerHTML += `
        <div class=""job-card">
        <h3>${job.title}</h3>

        <p>${job.company}</p>

        <p>${job.description}</p>
        <button onclick="applyJob(${job.id})">Candidatar-se<button>
        </div>
        `;
    });
}

// ELIMINAR VAGA
function deleteJob(index) {
    let jobs = JSON.parse(localStorage.getItem.getItem("jobs")) || [];


    jobs.displayJobs();
}

// CARREGAR VAGAS AUTOMATICAMENTE
displayJobs();

// MOSTRAR VAGAS NO DASHBOARD DO JOVEM
function loadJobsForUser() {
    const container = document.getElementById("jobsContainer");
    if (!container) return;


    const jobs = JSON.parse(localStorage.getItem("jobs")) || [];


    container.innerHTML = "";

    jobs.forEach((job, index) => {
        container.innerHTML += `
        <div class="job-card">
        <h3>${job.title}</h3>
        
        <p>${job.company}</p>

        <p>${job.description}</p>
        <button onclick="applyJob(${index})">Candidatar-se</button>
        </div>
        `;
    });
}

// CANDIDATAR-SE
async function applyJob(jobId) {
    const user = JSON.parse(localStorage.getItem("user"));
    
    const res = await fetch("http://localhost:5000/api/applications", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            user_id: user.id,
            job_id: jobId
        })
    });

    const data = await res.json();

    alert("Candidatura enviada com sucesso!");
}

// carregar automaticamente
loadJobsForUser();

// LISTAR CANDIDATOS
async function loadCandidates() {
    const container = document.getElementById("candidatesList");
    if (!container) return;


    const res = await fetch("http://localhost:5000/applications");
    const data = await res.json();

    container.innerHTML = "";

    applications.forEach(app => {
        container.innerHTML += `
        <div class="job-card">
        <h3>${app.name}</h3>

        <p>vaga: ${app.title}</p>
        </div>
        `;
    });
}


// caregar automaticamente 
loadCandidates();