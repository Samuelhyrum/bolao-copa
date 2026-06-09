// ============================================================
//  BOLÃO COPA 2026 — Login & Cadastro
// ============================================================

const API_LOGIN = 'https://n8n.samwiseapp.com.br/webhook/login';
const API_NOVO_USER = 'https://n8n.samwiseapp.com.br/webhook/new_user';

function trocarFormulario(tipo) {
    document.getElementById('form-login').classList.remove('active');
    document.getElementById('form-cadastro').classList.remove('active');
    document.getElementById('form-' + tipo).classList.add('active');

    // Limpar mensagens e inputs
    limparFormularios();
}

function limparFormularios() {
    document.getElementById('login-nome').value = '';
    document.getElementById('login-senha').value = '';
    document.getElementById('cadastro-nome').value = '';
    document.getElementById('cadastro-senha').value = '';
    document.getElementById('cadastro-senha-conf').value = '';

    document.getElementById('error-login').style.display = 'none';
    document.getElementById('error-cadastro').style.display = 'none';
    document.getElementById('success-login').style.display = 'none';
    document.getElementById('success-cadastro').style.display = 'none';
}

function mostrarErro(tipo, mensagem) {
    const el = document.getElementById('error-' + tipo);
    el.textContent = mensagem;
    el.style.display = 'block';
}

function mostrarSucesso(tipo, mensagem) {
    const el = document.getElementById('success-' + tipo);
    el.textContent = mensagem;
    el.style.display = 'block';
}

function fazerLogin() {
    const nome = document.getElementById('login-nome').value.trim();
    const senha = document.getElementById('login-senha').value.trim();

    document.getElementById('error-login').style.display = 'none';

    if (!nome || !senha) {
        mostrarErro('login', 'Por favor, preencha nome e senha.');
        return;
    }

    const btnLogin = document.querySelector('#form-login .btn-login');
    const loadingLogin = document.getElementById('loading-login');

    loadingLogin.style.display = 'block';
    btnLogin.disabled = true;

    // Construir URL com query params
    const urlParams = new URLSearchParams();
    urlParams.append('nome', nome);
    urlParams.append('senha', senha);
    const urlComParams = API_LOGIN + '?' + urlParams.toString();

    fetch(urlComParams, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
        .then(res => res.json())
        .then(data => {
            loadingLogin.style.display = 'none';
            btnLogin.disabled = false;

            // Esperado ser um array
            if (Array.isArray(data) && data.length > 0) {
                const usuario = data[0];
                // Salvar usuário no localStorage
                salvar('usuario_logado', usuario);
                mostrarSucesso('login', 'Login bem-sucedido! Redirecionando...');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            } else {
                mostrarErro('login', 'Usuário ou senha incorretos.');
            }
        })
        .catch(erro => {
            loadingLogin.style.display = 'none';
            btnLogin.disabled = false;
            mostrarErro('login', 'Erro na autenticação: ' + erro.message);
        });
}

function fazerCadastro() {
    const nome = document.getElementById('cadastro-nome').value.trim();
    const senha = document.getElementById('cadastro-senha').value.trim();
    const senhaConf = document.getElementById('cadastro-senha-conf').value.trim();

    document.getElementById('error-cadastro').style.display = 'none';

    if (!nome || !senha || !senhaConf) {
        mostrarErro('cadastro', 'Por favor, preencha todos os campos.');
        return;
    }

    if (senha !== senhaConf) {
        mostrarErro('cadastro', 'As senhas não correspondem.');
        return;
    }

    if (senha.length < 4) {
        mostrarErro('cadastro', 'A senha deve ter pelo menos 4 caracteres.');
        return;
    }

    const btnCadastro = document.querySelector('#form-cadastro .btn-login');
    const loadingCadastro = document.getElementById('loading-cadastro');

    loadingCadastro.style.display = 'block';
    btnCadastro.disabled = true;

    fetch(API_NOVO_USER, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, senha })
    })
        .then(res => res.json())
        .then(data => {
            loadingCadastro.style.display = 'none';
            btnCadastro.disabled = false;

            // Retorna um array com o usuário criado
            if (Array.isArray(data) && data.length > 0 && data[0].id) {
                const usuario = data[0];
                // Salvar usuário no localStorage
                salvar('usuario_logado', usuario);
                mostrarSucesso('cadastro', 'Conta criada com sucesso! Entrando no sistema...');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            } else {
                mostrarErro('cadastro', 'Erro ao criar conta. Tente um nome diferente.');
            }
        })
        .catch(erro => {
            loadingCadastro.style.display = 'none';
            btnCadastro.disabled = false;
            mostrarErro('cadastro', 'Erro na criação da conta: ' + erro.message);
        });
}

// Verificar se já está logado
function verificarLogin() {
    const usuario = carregar('usuario_logado');
    if (usuario) {
        // Já está logado, redirecionar para início
        window.location.href = 'index.html';
    }
}

// Executar ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    verificarLogin();

    // Permitir enter nos inputs
    document.getElementById('login-nome').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') fazerLogin();
    });
    document.getElementById('login-senha').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') fazerLogin();
    });

    document.getElementById('cadastro-nome').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') document.getElementById('cadastro-senha').focus();
    });
    document.getElementById('cadastro-senha').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') document.getElementById('cadastro-senha-conf').focus();
    });
    document.getElementById('cadastro-senha-conf').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') fazerCadastro();
    });
});
