// 1. DEFINIÇÃO DAS INTERFACES (espelhando as colunas do PostgreSQL)
interface Unidade {
    id_unidade: number;
    sigla: string;
    nome_unidade: string;
    cidade: string;
    uf: string;
    orcamento_anual: number;
}

interface Servidor {
    id_servidor: number;
    matricula: string;
    nome: string;
    cargo: string;
    unidade: string;
    salario: number;
    gratificacao: number | null;
    status: 'ATIVO' | 'LICENCA' | 'INATIVO';
}

interface Projeto {
    id_projeto: number;
    codigo_proj: string;
    nome_projeto: string;
    status: 'PLANEJADO' | 'EM_ANDAMENTO' | 'CONCLUIDO' | 'CANCELADO';
    verba: number;
    unidade: string;
}

interface Contrato {
    id_contrato: number;
    num_contrato: string;
    fornecedor: string;
    objeto: string;
    valor_total: number;
    situacao: 'VIGENTE' | 'ENCERRADO' | 'RESCINDIDO';
}

type NomeTabela = 'servidores' | 'projetos' | 'contratos' | 'unidades';

// 2. DADOS DO BANCO (extraídos do seu script SQL)
const unidades: Unidade[] = [
    { id_unidade: 10, sigla: 'DTI', nome_unidade: 'Diretoria de Tecnologia da Informacao', cidade: 'Goiania', uf: 'GO', orcamento_anual: 4500000 },
    { id_unidade: 20, sigla: 'DAUD', nome_unidade: 'Diretoria de Auditoria Externa', cidade: 'Goiania', uf: 'GO', orcamento_anual: 3200000 },
    { id_unidade: 30, sigla: 'DGP', nome_unidade: 'Diretoria de Gestao de Pessoas', cidade: 'Goiania', uf: 'GO', orcamento_anual: 1800000 },
    { id_unidade: 40, sigla: 'SELIC', nome_unidade: 'Secretaria de Licitacoes e Contratos', cidade: 'Brasilia', uf: 'DF', orcamento_anual: 2500000 },
    { id_unidade: 50, sigla: 'SEGINFO', nome_unidade: 'Nucleo de Seguranca da Informacao', cidade: 'Teresina', uf: 'PI', orcamento_anual: 1950000 },
    { id_unidade: 60, sigla: 'OUVID', nome_unidade: 'Ouvidoria Geral', cidade: 'Maceio', uf: 'AL', orcamento_anual: 600000 }
];

const servidores: Servidor[] = [
    { id_servidor: 101, matricula: 'MAT-2015-001', nome: 'Carlos Eduardo Mendes', cargo: 'Diretor de Area', unidade: 'DTI', salario: 24500, gratificacao: 3500, status: 'ATIVO' },
    { id_servidor: 102, matricula: 'MAT-2014-002', nome: 'Fernanda Oliveira Costa', cargo: 'Diretor de Area', unidade: 'DAUD', salario: 25000, gratificacao: 3500, status: 'ATIVO' },
    { id_servidor: 103, matricula: 'MAT-2016-003', nome: 'Roberto Alves Nogueira', cargo: 'Diretor de Area', unidade: 'SELIC', salario: 21000, gratificacao: 2800, status: 'ATIVO' },
    { id_servidor: 104, matricula: 'MAT-2017-004', nome: 'Mariana Silva Tavares', cargo: 'Analista de TI - Dados', unidade: 'DTI', salario: 17500, gratificacao: 1800, status: 'ATIVO' },
    { id_servidor: 105, matricula: 'MAT-2018-005', nome: 'Lucas Pereira Rocha', cargo: 'Analista de TI - Infra', unidade: 'SEGINFO', salario: 16800, gratificacao: 1500, status: 'ATIVO' },
    { id_servidor: 106, matricula: 'MAT-2016-006', nome: 'Patricia Gomes Lima', cargo: 'Auditor de Controle Externo', unidade: 'DAUD', salario: 19200, gratificacao: 2000, status: 'ATIVO' },
    { id_servidor: 107, matricula: 'MAT-2019-007', nome: 'Andre Luiz Batista', cargo: 'Analista Administrativo', unidade: 'DGP', salario: 13500, gratificacao: 1200, status: 'ATIVO' },
    { id_servidor: 108, matricula: 'MAT-2018-008', nome: 'Juliana Martins Prado', cargo: 'Analista Administrativo', unidade: 'SELIC', salario: 14200, gratificacao: null, status: 'ATIVO' },
    { id_servidor: 109, matricula: 'MAT-2020-009', nome: 'Rafael Souza Ferreira', cargo: 'Analista de TI - Dados', unidade: 'DTI', salario: 14500, gratificacao: null, status: 'ATIVO' },
    { id_servidor: 110, matricula: 'MAT-2021-010', nome: 'Camila Ribeiro Duarte', cargo: 'Analista de TI - Sistemas', unidade: 'DTI', salario: 13800, gratificacao: 900, status: 'ATIVO' },
    { id_servidor: 111, matricula: 'MAT-2022-011', nome: 'Thiago Barbosa Moura', cargo: 'Analista de TI - Sistemas', unidade: 'DTI', salario: 12900, gratificacao: null, status: 'ATIVO' },
    { id_servidor: 112, matricula: 'MAT-2021-012', nome: 'Beatriz Cardoso Pinto', cargo: 'Analista de TI - Infra', unidade: 'SEGINFO', salario: 15200, gratificacao: 1000, status: 'ATIVO' },
    { id_servidor: 113, matricula: 'MAT-2023-013', nome: 'Bruno Henrique Farias', cargo: 'Tecnico em Informatica', unidade: 'SEGINFO', salario: 8200, gratificacao: null, status: 'ATIVO' },
    { id_servidor: 114, matricula: 'MAT-2019-014', nome: 'Larissa Monteiro Dias', cargo: 'Auditor de Controle Externo', unidade: 'DAUD', salario: 16500, gratificacao: null, status: 'LICENCA' },
    { id_servidor: 115, matricula: 'MAT-2020-015', nome: 'Diego Santana Correia', cargo: 'Auditor de Controle Externo', unidade: 'DAUD', salario: 15800, gratificacao: 800, status: 'ATIVO' },
    { id_servidor: 116, matricula: 'MAT-2022-016', nome: 'Amanda Teixeira Freitas', cargo: 'Tecnico Administrativo', unidade: 'DGP', salario: 7400, gratificacao: null, status: 'ATIVO' },
    { id_servidor: 117, matricula: 'MAT-2023-017', nome: 'Vinicius Araujo Cunha', cargo: 'Tecnico em Informatica', unidade: 'DTI', salario: 7800, gratificacao: 500, status: 'ATIVO' },
    { id_servidor: 118, matricula: 'MAT-2024-018', nome: 'Gabriela Nunes Soares', cargo: 'Tecnico Administrativo', unidade: 'SELIC', salario: 6900, gratificacao: null, status: 'ATIVO' },
    { id_servidor: 119, matricula: 'MAT-2017-019', nome: 'Rodrigo Castro Peixoto', cargo: 'Analista Administrativo', unidade: 'OUVID', salario: 11200, gratificacao: null, status: 'INATIVO' },
    { id_servidor: 120, matricula: 'MAT-2025-020', nome: 'Helena Vasconcelos Melo', cargo: 'Tecnico Administrativo', unidade: 'OUVID', salario: 6500, gratificacao: null, status: 'ATIVO' }
];

const projetos: Projeto[] = [
    { id_projeto: 1001, codigo_proj: 'PRJ-DW-2024', nome_projeto: 'Data Warehouse Corporativo', status: 'EM_ANDAMENTO', verba: 1200000, unidade: 'DTI' },
    { id_projeto: 1002, codigo_proj: 'PRJ-SEC-2024', nome_projeto: 'Implantacao Zero Trust e SIEM', status: 'EM_ANDAMENTO', verba: 850000, unidade: 'SEGINFO' },
    { id_projeto: 1003, codigo_proj: 'PRJ-AUD-2023', nome_projeto: 'Auditoria Automatizada de Obras', status: 'CONCLUIDO', verba: 640000, unidade: 'DAUD' },
    { id_projeto: 1004, codigo_proj: 'PRJ-PORT-2025', nome_projeto: 'Novo Portal da Transparencia', status: 'EM_ANDAMENTO', verba: 480000, unidade: 'DTI' },
    { id_projeto: 1005, codigo_proj: 'PRJ-LIC-2024', nome_projeto: 'Sistema Eletronico de Licitacoes', status: 'CONCLUIDO', verba: 920000, unidade: 'SELIC' },
    { id_projeto: 1006, codigo_proj: 'PRJ-RH-2025', nome_projeto: 'Digitalizacao de Prontuarios', status: 'PLANEJADO', verba: 210000, unidade: 'DGP' },
    { id_projeto: 1007, codigo_proj: 'PRJ-IA-2025', nome_projeto: 'Triagem de Denuncias com IA', status: 'EM_ANDAMENTO', verba: 530000, unidade: 'DTI' },
    { id_projeto: 1008, codigo_proj: 'PRJ-LEG-2022', nome_projeto: 'Migracao de Mainframe Legado', status: 'CANCELADO', verba: 1500000, unidade: 'DTI' },
    { id_projeto: 1009, codigo_proj: 'PRJ-LGPD-24', nome_projeto: 'Adequacao Integral a LGPD', status: 'CONCLUIDO', verba: 370000, unidade: 'SEGINFO' },
    { id_projeto: 1010, codigo_proj: 'PRJ-OUV-2026', nome_projeto: 'Chatbot da Ouvidoria Cidada', status: 'PLANEJADO', verba: 180000, unidade: 'OUVID' }
];

const contratos: Contrato[] = [
    { id_contrato: 5001, num_contrato: 'CT-001/2024', fornecedor: 'Nuvem Cerrado Tecnologia LTDA', objeto: 'Hospedagem em Nuvem Hibrida e Backup', valor_total: 960000, situacao: 'VIGENTE' },
    { id_contrato: 5002, num_contrato: 'CT-002/2024', fornecedor: 'CyberGuard Seguranca Digital SA', objeto: 'Licenciamento SIEM e SOC 24x7', valor_total: 720000, situacao: 'VIGENTE' },
    { id_contrato: 5003, num_contrato: 'CT-003/2023', fornecedor: 'DataBridge Consultoria em BI LTDA', objeto: 'Consultoria Especializada em Oracle e ETL', valor_total: 450000, situacao: 'ENCERRADO' },
    { id_contrato: 5004, num_contrato: 'CT-004/2024', fornecedor: 'Planalto Softwares Publicos SA', objeto: 'Sustentacao do Sistema de Licitacoes', valor_total: 600000, situacao: 'VIGENTE' },
    { id_contrato: 5005, num_contrato: 'CT-005/2024', fornecedor: 'Nordeste Infra e Redes LTDA', objeto: 'Cabeamento Estruturado e Switches Core', valor_total: 380000, situacao: 'ENCERRADO' },
    { id_contrato: 5006, num_contrato: 'CT-006/2025', fornecedor: 'Alfa Hardware e Servidores SA', objeto: 'Aquisicao de Servidores Rack e Storage NVMe', valor_total: 1100000, situacao: 'VIGENTE' },
    { id_contrato: 5007, num_contrato: 'CT-007/2022', fornecedor: 'Omega Solucoes Legadas LTDA', objeto: 'Manutencao de Sistema Mainframe Legado', valor_total: 500000, situacao: 'RESCINDIDO' },
    { id_contrato: 5008, num_contrato: 'CT-008/2024', fornecedor: 'DataBridge Consultoria em BI LTDA', objeto: 'Paineis Analiticos de Auditoria de Contas', valor_total: 320000, situacao: 'VIGENTE' },
    { id_contrato: 5009, num_contrato: 'CT-009/2025', fornecedor: 'Alagoas Servicos de TI LTDA', objeto: 'Suporte Tecnico Local e Service Desk', valor_total: 190000, situacao: 'VIGENTE' },
    { id_contrato: 5010, num_contrato: 'CT-010/2025', fornecedor: 'CyberGuard Seguranca Digital SA', objeto: 'Testes de Invasao (Pentest) Anual', valor_total: 240000, situacao: 'VIGENTE' },
    { id_contrato: 5011, num_contrato: 'CT-011/2026', fornecedor: 'Nuvem Cerrado Tecnologia LTDA', objeto: 'Armazenamento em Nuvem para Prontuarios RH', valor_total: 150000, situacao: 'VIGENTE' },
    { id_contrato: 5012, num_contrato: 'CT-012/2026', fornecedor: 'Planalto Softwares Publicos SA', objeto: 'Modulo de Integracao com Tribunais', valor_total: 410000, situacao: 'VIGENTE' }
];

// 3. FUNÇÕES AUXILIARES E RENDERIZAÇÃO NO DOM
let tabelaAtual: NomeTabela = 'servidores';

const thead = document.getElementById('cabecalho-tabela') as HTMLTableSectionElement;
const tbody = document.getElementById('corpo-tabela') as HTMLTableSectionElement;
const inputBusca = document.getElementById('campo-busca') as HTMLInputElement;
const contador = document.getElementById('contador-registros') as HTMLSpanElement;

function formatarMoeda(valor: number): string {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function gerarBadge(status: string): string {
    if (status === 'ATIVO' || status === 'VIGENTE' || status === 'CONCLUIDO') {
        return `<span class="badge verde">${status}</span>`;
    }
    if (status === 'LICENCA' || status === 'EM_ANDAMENTO' || status === 'PLANEJADO') {
        return `<span class="badge amarelo">${status}</span>`;
    }
    return `<span class="badge vermelho">${status}</span>`;
}

function renderizarTabela(): void {
    const termo = inputBusca.value.toLowerCase();
    thead.innerHTML = '';
    tbody.innerHTML = '';

    if (tabelaAtual === 'servidores') {
        thead.innerHTML = `<tr><th>Matrícula</th><th>Nome</th><th>Cargo</th><th>Unidade</th><th>Salário Base</th><th>Gratificação</th><th>Status</th></tr>`;
        const filtrados = servidores.filter(s =>
            s.nome.toLowerCase().includes(termo) ||
            s.matricula.toLowerCase().includes(termo) ||
            s.unidade.toLowerCase().includes(termo) ||
            s.cargo.toLowerCase().includes(termo)
        );
        filtrados.forEach(s => {
            const grat = s.gratificacao !== null ? formatarMoeda(s.gratificacao) : '<em>NULL</em>';
            tbody.innerHTML += `<tr>
                <td>${s.matricula}</td>
                <td><strong>${s.nome}</strong></td>
                <td>${s.cargo}</td>
                <td><span class="badge azul">${s.unidade}</span></td>
                <td>${formatarMoeda(s.salario)}</td>
                <td>${grat}</td>
                <td>${gerarBadge(s.status)}</td>
            </tr>`;
        });
        contador.textContent = `Exibindo ${filtrados.length} de ${servidores.length} servidores`;
    }

    if (tabelaAtual === 'projetos') {
        thead.innerHTML = `<tr><th>Código</th><th>Projeto</th><th>Unidade</th><th>Verba</th><th>Status</th></tr>`;
        const filtrados = projetos.filter(p =>
            p.nome_projeto.toLowerCase().includes(termo) ||
            p.codigo_proj.toLowerCase().includes(termo) ||
            p.unidade.toLowerCase().includes(termo)
        );
        filtrados.forEach(p => {
            tbody.innerHTML += `<tr>
                <td>${p.codigo_proj}</td>
                <td><strong>${p.nome_projeto}</strong></td>
                <td><span class="badge azul">${p.unidade}</span></td>
                <td>${formatarMoeda(p.verba)}</td>
                <td>${gerarBadge(p.status)}</td>
            </tr>`;
        });
        contador.textContent = `Exibindo ${filtrados.length} de ${projetos.length} projetos`;
    }

    if (tabelaAtual === 'contratos') {
        thead.innerHTML = `<tr><th>Contrato</th><th>Fornecedor</th><th>Objeto</th><th>Valor Total</th><th>Situação</th></tr>`;
        const filtrados = contratos.filter(c =>
            c.num_contrato.toLowerCase().includes(termo) ||
            c.fornecedor.toLowerCase().includes(termo) ||
            c.objeto.toLowerCase().includes(termo)
        );
        filtrados.forEach(c => {
            tbody.innerHTML += `<tr>
                <td>${c.num_contrato}</td>
                <td><strong>${c.fornecedor}</strong></td>
                <td>${c.objeto}</td>
                <td>${formatarMoeda(c.valor_total)}</td>
                <td>${gerarBadge(c.situacao)}</td>
            </tr>`;
        });
        contador.textContent = `Exibindo ${filtrados.length} de ${contratos.length} contratos`;
    }

    if (tabelaAtual === 'unidades') {
        thead.innerHTML = `<tr><th>ID</th><th>Sigla</th><th>Nome da Unidade</th><th>Cidade/UF</th><th>Orçamento Anual</th></tr>`;
        const filtrados = unidades.filter(u =>
            u.sigla.toLowerCase().includes(termo) ||
            u.nome_unidade.toLowerCase().includes(termo) ||
            u.cidade.toLowerCase().includes(termo)
        );
        filtrados.forEach(u => {
            tbody.innerHTML += `<tr>
                <td>${u.id_unidade}</td>
                <td><span class="badge azul">${u.sigla}</span></td>
                <td><strong>${u.nome_unidade}</strong></td>
                <td>${u.cidade}/${u.uf}</td>
                <td>${formatarMoeda(u.orcamento_anual)}</td>
            </tr>`;
        });
        contador.textContent = `Exibindo ${filtrados.length} de ${unidades.length} unidades`;
    }
}

// 4. EVENTOS DE CLIQUE NAS ABAS E BUSCA
document.querySelectorAll('.btn-aba').forEach(botao => {
    botao.addEventListener('click', () => {
        document.querySelectorAll('.btn-aba').forEach(b => b.classList.remove('ativo'));
        botao.classList.add('ativo');
        tabelaAtual = botao.getAttribute('data-tabela') as NomeTabela;
        inputBusca.value = '';
        renderizarTabela();
    });
});

inputBusca.addEventListener('input', renderizarTabela);

// Renderização inicial
renderizarTabela();