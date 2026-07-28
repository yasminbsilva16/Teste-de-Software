document.addEventListener('DOMContentLoaded', () => {
    const steps = document.querySelectorAll('.quiz-question-step');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    const progressBar = document.getElementById('progress');
    const quizForm = document.getElementById('quiz-form');
    const resultBox = document.getElementById('quiz-result');
    
    let currentStep = 0;
    const totalSteps = steps.length;

    // Gabarito Oficial
    const answersKey = {
        q1: 'b',
        q2: 'c',
        q3: 'a',
        q4: 'b'
    };

    function updateQuizView() {
        // Exibe apenas o bloco da questão atual
        steps.forEach((step, index) => {
            step.classList.toggle('active', index === currentStep);
        });

        // Gerencia a barra de progresso linear
        const percentage = ((currentStep + 1) / totalSteps) * 100;
        progressBar.style.width = `${percentage}%`;

        // Controle dos botões de navegação
        if (currentStep === 0) {
            prevBtn.classList.add('hidden');
        } else {
            prevBtn.classList.remove('hidden');
        }

        if (currentStep === totalSteps - 1) {
            nextBtn.classList.add('hidden');
            submitBtn.classList.remove('hidden');
        } else {
            nextBtn.classList.remove('hidden');
            submitBtn.classList.add('hidden');
        }
    }

    // Ação do Botão Avançar
    nextBtn.addEventListener('click', () => {
        const checkedOption = steps[currentStep].querySelector('input[type="radio"]:checked');
        
        if (!checkedOption) {
            alert('Por favor, escolha uma alternativa antes de ir para a próxima questão.');
            return;
        }

        if (currentStep < totalSteps - 1) {
            currentStep++;
            updateQuizView();
        }
    });

    // Ação do Botão Voltar
    prevBtn.addEventListener('click', () => {
        if (currentStep > 0) {
            currentStep--;
            updateQuizView();
        }
    });

    // Envio e Cálculo do Resultado
    quizForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const formData = new FormData(quizForm);
        let score = 0;

        // Validação dinâmica dos acertos
        if (formData.get('q1') === answersKey.q1) score++;
        if (formData.get('q2') === answersKey.q2) score++;
        if (formData.get('q3') === answersKey.q3) score++;
        if (formData.get('q4') === answersKey.q4) score++;

        // Oculta a interface de perguntas
        quizForm.classList.add('hidden');
        document.querySelector('.quiz-header').classList.add('hidden');

        // Renderiza a caixa de resultado final adaptada
        resultBox.classList.remove('hidden');
        const resTitle = document.getElementById('result-title');
        const resText = document.getElementById('result-text');

        if (score === totalSteps) {
            resTitle.innerHTML = "Excelente!";
            resText.innerHTML = `Você dominou os conceitos perfeitamente! Acertou ${score} de ${totalSteps} questões.`;
        } else if (score >= 2) {
            resTitle.innerHTML = "Bom desempenho!";
            resText.innerHTML = `Você obteve um bom resultado, acertando ${score} de ${totalSteps} questões.`;
        } else {
            resTitle.innerHTML = "Vale a pena revisar";
            resText.innerHTML = `Você acertou ${score} de ${totalSteps} questões. Faça uma releitura dos tópicos acima para fixar o conteúdo!`;
        }
    });

    // Inicia o quiz na primeira etapa
    updateQuizView();
});