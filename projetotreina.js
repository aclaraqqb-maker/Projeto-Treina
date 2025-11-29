const dados = {
    dashboard: {
        ranking: 12,
        abertas: 26,
        atrasadas: 13,
        entregues: 124
    },
    tarefas: [
        { id: 1, titulo: "Organizar lanche", descricao: "-", responsavel: "João", criacao: "06/12/2025", status: "FAZENDO", classe: "bg-fazendo" },
        { id: 4, titulo: "Fazer lista de compras", descricao: "-", responsavel: "Larissa", criacao: "14/06/2025", status: "PENDENTE", classe: "bg-pendente" },
        { id: 7, titulo: "Levar as crianças na escola", descricao: "-", responsavel: "Marcilio", criacao: "11/05/2025", status: "PENDENTE", classe: "bg-pendente" }
    ],
    projetos: [
        { id: 1, nome: "Almoço coletivo", descricao: "Realização do almoço da turma de forma organizada e coletiva .", responsavel: "Livia", status: "ATIVO" },
        { id: 2, nome: "Fazendo CRUD", descricao: "Realizar um CRUD conforme as solicitações.", responsavel: "Jaime", status: "ATIVO" }
    ],
    usuarios: [
        { id: 1, nome: "Lucas", cpf: "123.456.789-10", email: "lucas@hotmail.com", idade: 33, status: "ATIVO" },
        { id: 2, nome: "Jõao", cpf: "400.289.221-11", email: "joão@yahoo.com.br", idade: 91, status: "ATIVO" },
        { id: 4, nome: "Rodrigo", cpf: "454.212.989-22", email: "rodrigo@outlook.com", idade: 40, status: "ATIVO" }
    ]
};

function carregarSidebar(pageActive) {
    const sidebar = `
    <div class="sidebar">
        <div class="brand-section">
            <div class="logo-text"><i class="bi bi-stack"></i> sistema</div>
            <span class="logo-sub">GESTÃO DE PROJETOS</span>
        </div>
        <nav class="nav flex-column mt-3">
            <a class="nav-link ${pageActive === 'dashboard' ? 'active' : ''}" href="dashboard.html"><i class="bi bi-grid-1x2-fill"></i> Dashboard</a>
            <a class="nav-link ${pageActive === 'tarefas' ? 'active' : ''}" href="tarefas.html"><i class="bi bi-list-task"></i> Tarefas</a>
            <a class="nav-link ${pageActive === 'projetos' ? 'active' : ''}" href="projetos.html"><i class="bi bi-folder-fill"></i> Projetos</a>
            <a class="nav-link ${pageActive === 'usuarios' ? 'active' : ''}" href="usuarios.html"><i class="bi bi-people-fill"></i> Usuários</a>
        </nav>
        <div style="position: absolute; bottom: 20px; width: 100%; padding: 0 20px;">
            <button onclick="logout()" class="btn btn-outline-danger w-100">Logout</button>
        </div>
    </div>`;
    document.getElementById('sidebar-container').innerHTML = sidebar;
}

function renderDashboard() {
    document.getElementById('ranking-val').innerText = dados.dashboard.ranking;
    document.getElementById('abertas-val').innerText = dados.dashboard.abertas;
    document.getElementById('atrasadas-val').innerText = dados.dashboard.atrasadas;
    document.getElementById('entregues-val').innerText = dados.dashboard.entregues;
}

function renderTarefas() {
    const tbody = document.getElementById('lista-tarefas');
    tbody.innerHTML = dados.tarefas.map(t => `
        <tr>
            <td>${t.id}</td>
            <td><strong>${t.titulo}</strong></td>
            <td>${t.descricao}</td>
            <td>${t.responsavel}</td>
            <td>${t.criacao}</td>
            <td><span class="badge-custom ${t.classe}">${t.status}</span></td>
            <td>
                <button class="btn btn-sm btn-outline-primary">Editar</button>
                <button class="btn btn-sm btn-outline-danger">Excluir</button>
            </td>
        </tr>
    `).join('');
}

function renderProjetos() {
    const container = document.getElementById('lista-projetos');
    container.innerHTML = dados.projetos.map(p => `
        <div class="card mb-3 shadow-sm">
            <div class="card-header bg-white d-flex justify-content-between align-items-center">
                <h5 class="text-primary m-0" style="font-weight:bold;">${p.nome}</h5>
                <div>
                    <button class="btn btn-sm btn-success">+ Nova Tarefa</button>
                    <button class="btn btn-sm btn-outline-secondary">Exportar PDF</button>
                </div>
            </div>
            <div class="card-body">
                <p><strong>Descrição:</strong> ${p.descricao}</p>
                <p><strong>Responsável:</strong> ${p.responsavel}</p>
                
                <table class="table table-sm mt-3 border">
                    <thead class="table-light"><tr><th>ID</th><th>Título</th><th>Status</th></tr></thead>
                    <tbody>
                        <tr><td>#</td><td>Exemplo de tarefa vinculada...</td><td><span class="badge bg-secondary">PENDENTE</span></td></tr>
                    </tbody>
                </table>
                <div class="d-flex gap-2 justify-content-end">
                    <button class="btn btn-outline-primary btn-sm">Editar Projeto</button>
                    <button class="btn btn-outline-danger btn-sm">Excluir Projeto</button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderUsuarios() {
    const tbody = document.getElementById('lista-usuarios');
    tbody.innerHTML = dados.usuarios.map(u => `
        <tr>
            <td>${u.id}</td>
            <td>${u.nome}</td>
            <td>${u.cpf}</td>
            <td>${u.email}</td>
            <td>${u.idade} anos</td>
            <td><span class="badge-custom bg-ativo">${u.status}</span></td>
            <td>
                <button class="btn btn-sm btn-outline-primary">Editar</button>
                <button class="btn btn-sm btn-outline-danger">Excluir</button>
            </td>
        </tr>
    `).join('');
}

function login(e) {
    e.preventDefault();
    window.location.href = 'dashboard.html';
}

function logout() {
    window.location.href = 'index.html';
}