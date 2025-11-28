const gameFlow = {
    start: {
        id: "passo-0",
        name: "Prisão dos Prisioneiros",
        name_en: "Prisoners' Quarters",
        description: "O Início da jornada",
        type: "Bioma",
        difficulty: 1,
        nextChoices: [
            { id: "passo-1", name: "Esgotos Tóxicos", choiceType: "Escolha #2A" },
            { id: "passo-2", name: "Promenade", choiceType: "Escolha #2B" }
        ]
    },
    
    "passo-0": {
        name: "Prisão dos Prisioneiros",
        name_en: "Prisoners' Quarters",
        description: "O Início da jornada",
        type: "Bioma",
        difficulty: 1,
        nextChoices: [
            { id: "passo-1", name: "Esgotos Tóxicos", choiceType: "Escolha #2A" },
            { id: "passo-2", name: "Promenade", choiceType: "Escolha #2B" }
        ]
    },
    
    "passo-1": {
        name: "Esgotos Tóxicos",
        name_en: "Toxic Sewers",
        description: "Caminho fácil",
        type: "Bioma",
        difficulty: 2,
        nextChoices: [
            { id: "passo-3", name: "Muralhas Antigas", choiceType: "Escolha #3" },
            { id: "passo-4", name: "Ossário", choiceType: "Escolha #3" }
        ]
    },
    
    "passo-2": {
        name: "Promenade",
        name_en: "Promenade of the Condemned",
        description: "Caminho equilibrado",
        type: "Bioma",
        difficulty: 3,
        nextChoices: [
            { id: "passo-5", name: "Passagem Ramificada", choiceType: "Escolha #3" },
            { id: "passo-6", name: "Rede de Passagens", choiceType: "Escolha #3" }
        ]
    },
    
    "passo-3": {
        name: "Muralhas Antigas",
        name_en: "Ancient Walls",
        description: "Caminho Corrosivo",
        type: "Bioma",
        difficulty: 4,
        nextChoices: [
            { id: "passo-7", name: "Ponte Negra", choiceType: "Escolha de Boss #1" }
        ]
    },
    
    "passo-4": {
        name: "Ossário",
        name_en: "Ossuary",
        description: "Caminho Agressivo",
        type: "Bioma",
        difficulty: 4,
        nextChoices: [
            { id: "passo-7", name: "Ponte Negra", choiceType: "Escolha de Boss #1" }
        ]
    },
    
    "passo-5": {
        name: "Passagem Ramificada",
        name_en: "Ramparts",
        description: "Múltiplas saídas",
        type: "Bioma",
        difficulty: 2,
        nextChoices: [
            { id: "passo-7", name: "Ponte Negra", choiceType: "Escolha de Boss #1" }
        ]
    },
    
    "passo-6": {
        name: "Rede de Passagens",
        name_en: "Black Bridge",
        description: "Técnico",
        type: "Bioma",
        difficulty: 4,
        nextChoices: [
            { id: "passo-7", name: "Ponte Negra", choiceType: "Escolha de Boss #1" }
        ]
    },
    
    "passo-7": {
        name: "Ponte Negra",
        name_en: "Black Bridge",
        description: "Primeiro boss",
        type: "Boss",
        difficulty: 3,
        boss: "O Concierge",
        nextChoices: [
            { id: "passo-8", name: "Caverna", choiceType: "Escolha #4" },
            { id: "passo-9", name: "Santuário", choiceType: "Escolha #4" }
        ]
    },
    
    "passo-8": {
        name: "Caverna",
        name_en: "Slumbering Sanctuary",
        description: "Escuro e difícil",
        type: "Bioma",
        difficulty: 5,
        nextChoices: [
            { id: "passo-10", name: "Sala do Relógio", choiceType: "Escolha de Boss #2" }
        ]
    },
    
    "passo-9": {
        name: "Santuário",
        name_en: "Graveyard",
        description: "Área de cura",
        type: "Bioma",
        difficulty: 3,
        nextChoices: [
            { id: "passo-10", name: "Sala do Relógio", choiceType: "Escolha de Boss #2" }
        ]
    },
    
    "passo-10": {
        name: "Sala do Relógio",
        name_en: "Clock Room",
        description: "Boss do tempo",
        type: "Boss",
        difficulty: 4,
        boss: "Guardião do Tempo",
        nextChoices: [
            { id: "passo-11", name: "Ninho das Corvinas", choiceType: "Escolha #5A" },
            { id: "passo-12", name: "Cripta das Profundezas", choiceType: "Escolha #5A" },
            { id: "passo-13", name: "Salões do Guardião", choiceType: "Escolha #5B" },
            { id: "passo-14", name: "Templo Sagrado", choiceType: "Escolha #5B" }
        ]
    },
    
    "passo-11": {
        name: "Ninho das Corvinas",
        name_en: "Stilt Village",
        description: "Muito difícil",
        type: "Bioma",
        difficulty: 5,
        nextChoices: [
            { id: "passo-15", name: "Trono do Rei", choiceType: "Escolha #6" }
        ]
    },
    
    "passo-12": {
        name: "Cripta das Profundezas",
        name_en: "Forgotten Sepulcher",
        description: "Área maldita",
        type: "Bioma",
        difficulty: 5,
        nextChoices: [
            { id: "passo-15", name: "Trono do Rei", choiceType: "Escolha #6" }
        ]
    },
    
    "passo-13": {
        name: "Salões do Guardião",
        name_en: "Guardian's Haven",
        description: "Caminho direto",
        type: "Bioma",
        difficulty: 3,
        nextChoices: [
            { id: "passo-15", name: "Trono do Rei", choiceType: "Escolha #6" }
        ]
    },
    
    "passo-14": {
        name: "Templo Sagrado",
        name_en: "High Peak Castle",
        description: "Desafiador",
        type: "Bioma",
        difficulty: 4,
        nextChoices: [
            { id: "passo-15", name: "Trono do Rei", choiceType: "Escolha #6" }
        ]
    },
    
    "passo-15": {
        name: "Trono do Rei",
        name_en: "Throne Room",
        description: "Rota padrão",
        type: "Bioma",
        difficulty: 4,
        nextChoices: [
            { id: "passo-16", name: "Mão do Rei", choiceType: "Final" }
        ]
    },
    
    "passo-16": {
        name: "Mão do Rei",
        name_en: "Hand of the King",
        description: "Boss final",
        type: "Boss",
        difficulty: 5,
        boss: "Mão do Rei",
        isFinal: true
    }
};

// Sistema de navegação
const avanca = document.querySelectorAll('.btn-proximo');

avanca.forEach(button => {
    button.addEventListener('click', function() {
        const atual = document.querySelector('.ativo');
        const proximoPasso = 'passo-' + this.getAttribute('data-proximo');
        
        atual.classList.remove('ativo');
        document.getElementById(proximoPasso).classList.add('ativo');
    });
});

// Botão para reiniciar o jogo
function addRestartButton() {
    const finalSteps = document.querySelectorAll('.passo:last-child');
    finalSteps.forEach(step => {
        if (!step.querySelector('.btn-reiniciar')) {
            const restartBtn = document.createElement('button');
            restartBtn.textContent = 'Jogar Novamente';
            restartBtn.className = 'btn-reiniciar';
            restartBtn.onclick = () => {
                step.classList.remove('ativo');
                document.getElementById('passo-0').classList.add('ativo');
            };
            step.appendChild(restartBtn);
        }
    });
}

// Inicializar botões de reinício quando a página carregar
document.addEventListener('DOMContentLoaded', addRestartButton);