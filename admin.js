const API = "http://localhost:5000/api";

async function loadStats() {
    const res = await fetch("/api/admin/stats");
    const data = await res.json();


    document.querySelector(".grid").innerHTML = `
    <div class="card">Users: ${data.users.count}</div>
    <div class="card">Companies: ${data.companies.count}</div>
    <div class="card">Jobs: ${data.jobs.count}</div>
    <div class="card">Payments: ${data.payments.count}</div>
    `;
}

async function loadUsers() {
    const res = await fetch(`${API}/users`);
    const data = await res.json();

    let html = "<h2>Users</h2>";

    data.forEach(u => {
        html += `<p>${u.name} - ${u.email}</p>`;
    });


    document.getElementById("content").innerHTML = html;
}

async function loadCompanies() {
    const res = await fetch(`${API}/companies`);
    const data = await res.json();

    let html = "<h2>Empresas</h2>";

    data.forEach(c => {
        html += `<p>${c.name} - ${c.email}</p>`;
    });

     document.getElementById("content").innerHTML = html;
}

async function loadJobs() {
    const res = await fetch(`${API}/jobs`);
    const data = await res.json();

    let html = "<h2>Vagas</h2>";

    data.forEach(j => {
        html += `<p>${j.title} - ${j.location}</p>`;
    });

     document.getElementById("content").innerHTML = html;
}

async function loadPayments() {
    const res = await fetch(`${API}/payments`);
    const data = await res.json();

    let html = "<h2>Pagamentos</h2>";

    data.forEach(p => {
        html += `<p>Empresa ${p.company_id} - ${p.amount} - ${p.status}</p>`;
    });

     document.getElementById("content").innerHTML = html;
}