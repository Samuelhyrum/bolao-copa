// ============================================================
//  BOLÃO COPA 2026 — Auth Helper
// ============================================================

function verificarAutenticacao() {
    const usuario = carregar('usuario_logado');
    if (!usuario) {
        window.location.href = 'login.html';
        return null;
    }
    return usuario;
}

function obterUsuarioLogado() {
    return carregar('usuario_logado');
}

function usuarioEhAdmin(usuario = obterUsuarioLogado()) {
    if (!usuario) return false;

    const grupo = String(usuario.Grupo || usuario.grupo || '').toLowerCase();

    return usuario.admin === true
        || usuario.isAdmin === true
        || grupo === 'adm'
        || grupo === 'admin'
        || grupo === 'administrador';
}

function fazerLogout() {
    if (confirm('Tem certeza que deseja sair?')) {
        localStorage.removeItem('bolao_usuario_logado');
        window.location.href = 'login.html';
    }
}

function renderNavbarComUsuario() {
    const usuario = obterUsuarioLogado();
    if (!usuario) return;

    const navUserEl = document.getElementById('nav-user');
    if (navUserEl) {
        navUserEl.innerHTML = `
      👤 ${usuario.nome}
      ${usuarioEhAdmin(usuario) ? '<strong style="margin-left: 6px;">Admin</strong>' : ''}
      <button onclick="fazerLogout()" style="margin-left: 12px; padding: 6px 12px; background: rgba(255,255,255,0.2); border: none; color: white; border-radius: 4px; cursor: pointer; font-weight: 600; font-size: 0.9rem;">Sair</button>
    `;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const usuario = obterUsuarioLogado();

    const acoesAdmin = document.getElementById('acoes-admin');
    if (acoesAdmin) {
        acoesAdmin.hidden = true;
    }

    if (usuario) {
        renderNavbarComUsuario();

        if (usuarioEhAdmin(usuario) && acoesAdmin) {
            acoesAdmin.hidden = false;
        }
    }
});

