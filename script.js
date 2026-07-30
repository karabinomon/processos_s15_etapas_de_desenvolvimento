// Lista Oficial de Etapas do Ciclo de Vida em Ordem Correta (Gabarito)
const originalStages = [
    { id: 'stg-1', name: 'Levantamento e Análise de Requisitos' },
    { id: 'stg-2', name: 'Design de Interface (UI/UX) e Arquitetura do Sistema' },
    { id: 'stg-3', name: 'Desenvolvimento e Codificação (Sprints de Código)' },
    { id: 'stg-4', name: 'Testes de Software e Garantia de Qualidade (QA)' },
    { id: 'stg-5', name: 'Implantação, Publicação e Deploy' },
    { id: 'stg-6', name: 'Monitoramento, Feedback e Manutenção Contínua' }
];

let stages = JSON.parse(JSON.stringify(originalStages));

// Lista de Requisitos Inicial / Cadastrados pelo Usuário
let requirements = [
    { id: 1, text: 'O sistema deve permitir cadastro e autenticação de usuários.', type: 'Funcional' },
    { id: 2, text: 'A interface deve ser totalmente responsiva em dispositivos móveis.', type: 'Não-Funcional' },
    { id: 3, text: 'O aplicativo deve processar transações e pagamentos com segurança SSL.', type: 'Não-Funcional' }
];

let currentStep = 1;

document.addEventListener('DOMContentLoaded', () => {
    shuffleStages(); // Embaralhar aleatoriamente no início
    initThemeSelection();
    renderStages();
    renderRequirements();
    initCharCounter();
});

// Algoritmo para embaralhar a lista de etapas
function shuffleStages() {
    let isSorted = true;
    while (isSorted) {
        for (let i = stages.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [stages[i], stages[j]] = [stages[j], stages[i]];
        }
        isSorted = stages.every((stg, idx) => stg.id === `stg-${idx + 1}`);
    }
}

// Navegação do Stepper
function goToStep(step) {
    if (step > currentStep && !validateCurrentStep()) {
        return;
    }

    currentStep = step;

    // Atualizar visual das seções
    document.querySelectorAll('.card-section').forEach((sec, idx) => {
        if (idx + 1 === step) {
            sec.classList.add('active-section');
        } else {
            sec.classList.remove('active-section');
        }
    });

    // Atualizar visual do Stepper
    document.querySelectorAll('.step-item').forEach((item) => {
        const itemStep = parseInt(item.getAttribute('data-step'));
        item.classList.remove('active', 'completed');
        if (itemStep === step) {
            item.classList.add('active');
        } else if (itemStep < step) {
            item.classList.add('completed');
        }
    });

    if (step === 5) {
        renderIncrementsRequirements();
    }

    window.scrollTo({ top: 100, behavior: 'smooth' });
}

// Validação dos Campos e das Etapas
function validateCurrentStep() {
    if (currentStep === 1) {
        const name = document.getElementById('studentName').value.trim();
        const selectedTheme = document.querySelector('input[name="projectTheme"]:checked');
        
        if (!name) {
            alert('Por favor, informe seu nome completo antes de prosseguir.');
            document.getElementById('studentName').focus();
            return false;
        }
        if (!selectedTheme) {
            alert('Por favor, selecione um dos temas propostos para o seu aplicativo.');
            return false;
        }
        if (selectedTheme.value === 'Custom') {
            const customVal = document.getElementById('customThemeInput').value.trim();
            if (!customVal) {
                alert('Por favor, digite a sua ideia de tema personalizado.');
                document.getElementById('customThemeInput').focus();
                return false;
            }
        }
    } else if (currentStep === 2) {
        const desc = document.getElementById('appDescription').value.trim();
        const audience = document.getElementById('appTargetAudience').value.trim();
        const platform = document.getElementById('appPlatform').value;
        const motivation = document.getElementById('appMotivation').value.trim();

        if (!desc) {
            alert('Por favor, informe a Descrição do seu Aplicativo.');
            document.getElementById('appDescription').focus();
            return false;
        }
        if (!audience) {
            alert('Por favor, informe o Público-Alvo do seu Aplicativo.');
            document.getElementById('appTargetAudience').focus();
            return false;
        }
        if (!platform) {
            alert('Por favor, selecione a Plataforma/Meio do seu Aplicativo.');
            document.getElementById('appPlatform').focus();
            return false;
        }
        if (!motivation) {
            alert('Por favor, informe o Objetivo e Motivação do projeto.');
            document.getElementById('appMotivation').focus();
            return false;
        }
    } else if (currentStep === 3) {
        const isOrderCorrect = stages.every((stg, idx) => stg.id === `stg-${idx + 1}`);
        const statusBox = document.getElementById('stageValidationStatus');

        if (!isOrderCorrect) {
            statusBox.style.display = 'block';
            statusBox.className = 'validation-error-box';
            statusBox.innerHTML = `
                <i class="fa-solid fa-triangle-exclamation"></i>
                <div>
                    <strong>A ordem cronológica ainda não está correta!</strong><br>
                    Revise as etapas do ciclo de vida de desenvolvimento e ajuste a sequência para poder avançar.
                </div>
            `;
            return false;
        } else {
            statusBox.style.display = 'block';
            statusBox.className = 'validation-success-box';
            statusBox.innerHTML = `
                <i class="fa-solid fa-circle-check"></i>
                <div>
                    <strong>Parabéns! A ordem das etapas do ciclo está 100% correta!</strong>
                </div>
            `;
        }
    } else if (currentStep === 4) {
        if (requirements.length === 0) {
            alert('Cadastre pelo menos 1 requisito para o seu aplicativo.');
            return false;
        }
    } else if (currentStep === 6) {
        const text = document.getElementById('agileVsWaterfallText').value.trim();
        if (text.length < 25) {
            alert('Por favor, elabore sua resposta sobre o modelo Ágil vs Cascata na Etapa 6 com pelo menos 25 caracteres.');
            document.getElementById('agileVsWaterfallText').focus();
            return false;
        }
    }
    return true;
}

// Lógica de Seleção de Tema
function initThemeSelection() {
    const radioButtons = document.querySelectorAll('input[name="projectTheme"]');
    const customInput = document.getElementById('customThemeInput');

    radioButtons.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.value === 'Custom') {
                customInput.disabled = false;
                customInput.focus();
            } else {
                customInput.disabled = true;
            }
        });
    });
}

// Contador de Caracteres
function initCharCounter() {
    const textarea = document.getElementById('agileVsWaterfallText');
    const countDisplay = document.getElementById('charCount');
    textarea.addEventListener('input', () => {
        countDisplay.textContent = textarea.value.length;
    });
}

// Renderização das Etapas
function renderStages() {
    const container = document.getElementById('stagesContainer');
    container.innerHTML = '';

    stages.forEach((stage, index) => {
        const item = document.createElement('div');
        item.className = 'stage-item';
        item.draggable = true;
        item.setAttribute('data-index', index);

        item.innerHTML = `
            <div class="stage-info">
                <div class="stage-number">${index + 1}</div>
                <div class="stage-name">${stage.name}</div>
            </div>
            <div class="stage-controls">
                <button type="button" class="btn-icon" onclick="moveStage(${index}, -1)" title="Mover para cima" ${index === 0 ? 'disabled style="opacity:0.3;"' : ''}>
                    <i class="fa-solid fa-arrow-up"></i>
                </button>
                <button type="button" class="btn-icon" onclick="moveStage(${index}, 1)" title="Mover para baixo" ${index === stages.length - 1 ? 'disabled style="opacity:0.3;"' : ''}>
                    <i class="fa-solid fa-arrow-down"></i>
                </button>
            </div>
        `;

        item.addEventListener('dragstart', handleDragStart);
        item.addEventListener('dragover', handleDragOver);
        item.addEventListener('drop', handleDrop);
        item.addEventListener('dragend', handleDragEnd);

        container.appendChild(item);
    });

    const statusBox = document.getElementById('stageValidationStatus');
    if (statusBox) statusBox.style.display = 'none';
}

let dragSrcIndex = null;

function handleDragStart(e) {
    dragSrcIndex = parseInt(this.getAttribute('data-index'));
    this.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
}

function handleDragOver(e) {
    if (e.preventDefault) {
        e.preventDefault();
    }
    e.dataTransfer.dropEffect = 'move';
    return false;
}

function handleDrop(e) {
    if (e.stopPropagation) {
        e.stopPropagation();
    }
    const targetIndex = parseInt(this.getAttribute('data-index'));
    if (dragSrcIndex !== null && dragSrcIndex !== targetIndex) {
        const movedItem = stages.splice(dragSrcIndex, 1)[0];
        stages.splice(targetIndex, 0, movedItem);
        renderStages();
    }
    return false;
}

function handleDragEnd() {
    document.querySelectorAll('.stage-item').forEach(item => {
        item.classList.remove('dragging');
    });
}

function moveStage(index, direction) {
    const newIndex = index + direction;
    if (newIndex >= 0 && newIndex < stages.length) {
        const temp = stages[index];
        stages[index] = stages[newIndex];
        stages[newIndex] = temp;
        renderStages();
    }
}

function checkStagesOrder() {
    const isOrderCorrect = stages.every((stg, idx) => stg.id === `stg-${idx + 1}`);
    const statusBox = document.getElementById('stageValidationStatus');
    statusBox.style.display = 'block';

    if (isOrderCorrect) {
        statusBox.className = 'validation-success-box';
        statusBox.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            <div>
                <strong>Sequência Correta!</strong> Você organizou perfeitamente as etapas do ciclo de desenvolvimento. Pode avançar!
            </div>
        `;
    } else {
        statusBox.className = 'validation-error-box';
        statusBox.innerHTML = `
            <i class="fa-solid fa-triangle-exclamation"></i>
            <div>
                <strong>Ordem incorreta!</strong> A sequência de etapas ainda não está na ordem cronológica de engenharia de software. Ajuste e tente novamente.
            </div>
        `;
    }
}

// Gerenciamento de Requisitos (Bullet List)
function renderRequirements() {
    const list = document.getElementById('requirementsList');
    const countDisplay = document.getElementById('reqCount');
    list.innerHTML = '';
    countDisplay.textContent = requirements.length;

    requirements.forEach((req) => {
        const li = document.createElement('li');
        li.className = 'bullet-item';
        const badgeClass = req.type === 'Funcional' ? 'funcional' : 'não-funcional';

        li.innerHTML = `
            <div class="bullet-item-content">
                <span class="req-badge ${badgeClass}">${req.type}</span>
                <span class="req-text">${req.text}</span>
            </div>
            <button type="button" class="btn-remove" onclick="removeRequirement(${req.id})" title="Remover requisito">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        `;
        list.appendChild(li);
    });
}

function addRequirement() {
    const input = document.getElementById('newReqInput');
    const typeSelect = document.getElementById('reqTypeSelect');
    const text = input.value.trim();

    if (!text) {
        alert('Digite a descrição do requisito antes de adicionar.');
        input.focus();
        return;
    }

    const newReq = {
        id: Date.now(),
        text: text,
        type: typeSelect.value
    };

    requirements.push(newReq);
    input.value = '';
    renderRequirements();
}

function removeRequirement(id) {
    requirements = requirements.filter(req => req.id !== id);
    renderRequirements();
}

// Renderizar requisitos na Etapa 5 (Incrementos)
function renderIncrementsRequirements() {
    const container1 = document.getElementById('inc1-reqs');
    const container2 = document.getElementById('inc2-reqs');

    container1.innerHTML = '';
    container2.innerHTML = '';

    if (requirements.length === 0) {
        container1.innerHTML = '<p class="text-muted">Nenhum requisito cadastrado na Etapa 4.</p>';
        container2.innerHTML = '<p class="text-muted">Nenhum requisito cadastrado na Etapa 4.</p>';
        return;
    }

    requirements.forEach((req, idx) => {
        const isChecked1 = idx < Math.ceil(requirements.length / 2) ? 'checked' : '';
        const isChecked2 = idx >= Math.ceil(requirements.length / 2) ? 'checked' : '';

        const label1 = document.createElement('label');
        label1.className = 'inc-checkbox-label';
        label1.innerHTML = `
            <input type="checkbox" name="inc1_req" value="${req.id}" ${isChecked1}>
            <span>[${req.type}] ${req.text}</span>
        `;
        container1.appendChild(label1);

        const label2 = document.createElement('label');
        label2.className = 'inc-checkbox-label';
        label2.innerHTML = `
            <input type="checkbox" name="inc2_req" value="${req.id}" ${isChecked2}>
            <span>[${req.type}] ${req.text}</span>
        `;
        container2.appendChild(label2);
    });
}

// Função Auxiliar para Coletar Dados do Formulário
function getFormData() {
    const name = document.getElementById('studentName').value.trim();
    const date = new Date().toLocaleDateString('pt-BR');
    
    const selectedThemeRadio = document.querySelector('input[name="projectTheme"]:checked');
    let themeText = 'Não especificado';
    if (selectedThemeRadio) {
        if (selectedThemeRadio.value === 'Custom') {
            themeText = document.getElementById('customThemeInput').value.trim() || 'Tema Personalizado';
        } else {
            themeText = selectedThemeRadio.value;
        }
    }

    const appDescription = document.getElementById('appDescription').value.trim();
    const appTargetAudience = document.getElementById('appTargetAudience').value.trim();
    const appPlatform = document.getElementById('appPlatform').value;
    const appMotivation = document.getElementById('appMotivation').value.trim();

    const incTimeInputs = document.querySelectorAll('.inc-time');
    const inc1Time = incTimeInputs[0] ? incTimeInputs[0].value.trim() : 'Não informado';
    const inc2Time = incTimeInputs[1] ? incTimeInputs[1].value.trim() : 'Não informado';

    const inc1Selected = Array.from(document.querySelectorAll('input[name="inc1_req"]:checked')).map(cb => {
        const r = requirements.find(req => req.id == cb.value);
        return r ? r.text : '';
    }).filter(Boolean);

    const inc2Selected = Array.from(document.querySelectorAll('input[name="inc2_req"]:checked')).map(cb => {
        const r = requirements.find(req => req.id == cb.value);
        return r ? r.text : '';
    }).filter(Boolean);

    const agileText = document.getElementById('agileVsWaterfallText').value.trim();

    return {
        name,
        date,
        themeText,
        appDescription,
        appTargetAudience,
        appPlatform,
        appMotivation,
        stages,
        requirements,
        inc1Time,
        inc2Time,
        inc1Selected,
        inc2Selected,
        agileText
    };
}

// Exportar para PDF usando Impressão Direta
function exportToPDF() {
    const name = document.getElementById('studentName').value.trim();
    if (!name) {
        alert('Por favor, informe seu nome na Etapa 1 antes de exportar o PDF.');
        goToStep(1);
        return;
    }

    const isOrderCorrect = stages.every((stg, idx) => stg.id === `stg-${idx + 1}`);
    if (!isOrderCorrect) {
        alert('A ordem das etapas do ciclo na Etapa 3 não está correta. Volte e organize corretamente antes de exportar.');
        goToStep(3);
        return;
    }

    const agileText = document.getElementById('agileVsWaterfallText').value.trim();
    if (agileText.length < 25) {
        alert('Por favor, elabore sua resposta sobre o modelo Ágil vs Cascata na Etapa 6 com pelo menos 25 caracteres antes de exportar.');
        document.getElementById('agileVsWaterfallText').focus();
        return;
    }

    const data = getFormData();

    // Preencher Template de PDF
    document.getElementById('pdfStudentName').textContent = data.name;
    document.getElementById('pdfDate').textContent = data.date;
    document.getElementById('pdfTheme').textContent = data.themeText;

    // Visão Geral do App
    document.getElementById('pdfAppVision').innerHTML = `
        <p style="margin-bottom:0.4rem;"><strong>Descrição:</strong> ${data.appDescription}</p>
        <p style="margin-bottom:0.4rem;"><strong>Objetivo & Motivação:</strong> ${data.appMotivation}</p>
        <p style="margin-bottom:0.4rem;"><strong>Público-Alvo:</strong> ${data.appTargetAudience}</p>
        <p><strong>Plataforma / Meio:</strong> ${data.appPlatform}</p>
    `;

    // Etapas do Ciclo
    const stagesPdfList = document.getElementById('pdfStagesList');
    stagesPdfList.innerHTML = '';
    data.stages.forEach((stg, i) => {
        const li = document.createElement('li');
        li.textContent = `${i + 1}. ${stg.name}`;
        stagesPdfList.appendChild(li);
    });

    // Requisitos
    const reqPdfList = document.getElementById('pdfRequirementsList');
    reqPdfList.innerHTML = '';
    data.requirements.forEach(req => {
        const li = document.createElement('li');
        li.textContent = `[${req.type}] ${req.text}`;
        reqPdfList.appendChild(li);
    });

    // Incrementos
    const incPdfContainer = document.getElementById('pdfIncrementsList');
    incPdfContainer.innerHTML = `
        <div class="pdf-inc-block">
            <div class="pdf-inc-header">
                <span>Incremento 1 (MVP)</span>
                <span>Tempo Estimado: ${data.inc1Time || 'N/A'}</span>
            </div>
            <ul style="padding-left:1.2rem; font-size:0.85rem;">
                ${data.inc1Selected.length > 0 ? data.inc1Selected.map(item => `<li>${item}</li>`).join('') : '<li>Nenhum requisito selecionado</li>'}
            </ul>
        </div>
        <div class="pdf-inc-block">
            <div class="pdf-inc-header">
                <span>Incremento 2 (Expansão)</span>
                <span>Tempo Estimado: ${data.inc2Time || 'N/A'}</span>
            </div>
            <ul style="padding-left:1.2rem; font-size:0.85rem;">
                ${data.inc2Selected.length > 0 ? data.inc2Selected.map(item => `<li>${item}</li>`).join('') : '<li>Nenhum requisito selecionado</li>'}
            </ul>
        </div>
    `;

    // Resposta Ágil vs Cascata
    document.getElementById('pdfAgileVsWaterfall').textContent = data.agileText;

    // Acionar a caixa de impressão/salvar como PDF do próprio navegador
    window.print();
}
