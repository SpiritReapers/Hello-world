// Aguarda o carregamento completo da página
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página carregada com sucesso!');
    
    // Elementos do DOM
    const screenBreak = document.getElementById('screenBreak');
    const helloWorld = document.getElementById('helloWorld');
    const matrixBg = document.getElementById('matrixBg');
    const particles = document.getElementById('particles');
    
    // Inicializa o efeito de quebra de tela
    function initScreenBreak() {
        console.log('Iniciando efeito de quebra de tela...');
        screenBreak.classList.add('active');
        
        // Remove o efeito após 3 segundos
        setTimeout(() => {
            screenBreak.classList.remove('active');
            showHelloWorld();
        }, 3000);
    }
    
    // Exibe a mensagem "Olá, Mundo!"
    function showHelloWorld() {
        console.log('Exibindo mensagem principal...');
        helloWorld.classList.add('show');
        
        // Inicia os efeitos de fundo
        initMatrixBackground();
        initParticles();
        initGlowEffect();
    }
    
    // Cria o efeito Matrix no fundo
    function initMatrixBackground() {
        console.log('Iniciando efeito Matrix...');
        const characters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
        const columns = Math.floor(window.innerWidth / 20);
        
        for (let i = 0; i < columns; i++) {
            const column = document.createElement('div');
            column.className = 'matrix-column';
            column.style.left = i * 20 + 'px';
            column.style.animationDuration = (Math.random() * 3 + 2) + 's';
            column.style.animationDelay = Math.random() * 2 + 's';
            
            // Gera caracteres aleatórios
            let text = '';
            for (let j = 0; j < 20; j++) {
                text += characters[Math.floor(Math.random() * characters.length)] + '<br>';
            }
            column.innerHTML = text;
            
            matrixBg.appendChild(column);
        }
    }
    
    // Cria partículas vibrantes
    function initParticles() {
        console.log('Iniciando partículas vibrantes...');
        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Posição aleatória
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            
            // Tamanho aleatório
            const size = Math.random() * 6 + 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            
            // Delay de animação aleatório
            particle.style.animationDelay = Math.random() * 3 + 's';
            
            particles.appendChild(particle);
        }
    }
    
    // Adiciona efeito de brilho
    function initGlowEffect() {
        console.log('Iniciando efeito de brilho...');
        const glow = document.createElement('div');
        glow.className = 'glow';
        document.body.appendChild(glow);
    }
    
    // Efeito de digitação para o texto
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }
    
    // Adiciona interatividade com o mouse
    document.addEventListener('mousemove', function(e) {
        // Cria partículas no rastro do mouse
        if (Math.random() > 0.8) {
            const trailParticle = document.createElement('div');
            trailParticle.className = 'particle';
            trailParticle.style.left = e.clientX + 'px';
            trailParticle.style.top = e.clientY + 'px';
            trailParticle.style.animationDuration = '1s';
            
            particles.appendChild(trailParticle);
            
            // Remove a partícula após a animação
            setTimeout(() => {
                if (trailParticle.parentNode) {
                    trailParticle.parentNode.removeChild(trailParticle);
                }
            }, 1000);
        }
    });
    
    // Adiciona efeito de clique
    document.addEventListener('click', function(e) {
        console.log('Clique detectado!');
        
        // Cria explosão de partículas no local do clique
        for (let i = 0; i < 10; i++) {
            const explosionParticle = document.createElement('div');
            explosionParticle.className = 'particle';
            explosionParticle.style.left = e.clientX + 'px';
            explosionParticle.style.top = e.clientY + 'px';
            explosionParticle.style.animationDuration = '0.5s';
            explosionParticle.style.background = '#ff0000';
            explosionParticle.style.boxShadow = '0 0 10px #ff0000';
            
            // Movimento aleatório
            const angle = (Math.PI * 2 * i) / 10;
            const distance = 50;
            const targetX = e.clientX + Math.cos(angle) * distance;
            const targetY = e.clientY + Math.sin(angle) * distance;
            
            explosionParticle.style.transform = `translate(${targetX - e.clientX}px, ${targetY - e.clientY}px)`;
            
            particles.appendChild(explosionParticle);
            
            // Remove a partícula após a animação
            setTimeout(() => {
                if (explosionParticle.parentNode) {
                    explosionParticle.parentNode.removeChild(explosionParticle);
                }
            }, 500);
        }
    });
    
    // Inicia a sequência de animações
    setTimeout(initScreenBreak, 500);
    
    // Log de sucesso
    console.log('Todos os efeitos foram inicializados com sucesso!');
});
