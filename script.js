// ===== ELEMENTOS DO DOM =====
const welcomeScreen = document.getElementById('welcome-screen');
const christmasScreen = document.getElementById('christmas-screen');
const startBtn = document.getElementById('start-btn');
const backBtn = document.getElementById('back-btn');
const christmasMusic = document.getElementById('christmas-music');
const musicToggle = document.getElementById('music-toggle');
const musicStatus = document.getElementById('music-status');

// ===== ESTADO DA MÚSICA =====
let isMusicPlaying = false;

// ===== NAVEGAÇÃO ENTRE TELAS =====
startBtn.addEventListener('click', () => {
    // Transição suave para a tela de Natal
    welcomeScreen.classList.remove('active');
    welcomeScreen.style.animation = 'fadeOut 0.5s ease-out forwards';
    
    setTimeout(() => {
        welcomeScreen.style.display = 'none';
        christmasScreen.classList.add('active');
        christmasScreen.style.animation = 'fadeIn 0.8s ease-out';
        
        // Iniciar a música automaticamente
        playMusic();
    }, 500);
});

backBtn.addEventListener('click', () => {
    // Parar a música antes de voltar
    pauseMusic();
    
    // Transição de volta para a tela inicial
    christmasScreen.classList.remove('active');
    christmasScreen.style.animation = 'fadeOut 0.5s ease-out forwards';
    
    setTimeout(() => {
        christmasScreen.style.display = 'none';
        welcomeScreen.style.display = 'flex';
        welcomeScreen.classList.add('active');
        welcomeScreen.style.animation = 'fadeIn 0.8s ease-out';
    }, 500);
});

// ===== CONTROLE DE MÚSICA =====
function playMusic() {
    christmasMusic.play().then(() => {
        isMusicPlaying = true;
        updateMusicButton();
    }).catch(error => {
        console.log('Autoplay bloqueado pelo navegador:', error);
        isMusicPlaying = false;
        updateMusicButton();
    });
}

function pauseMusic() {
    christmasMusic.pause();
    isMusicPlaying = false;
    updateMusicButton();
}

function toggleMusic() {
    if (isMusicPlaying) {
        pauseMusic();
    } else {
        playMusic();
    }
}

function updateMusicButton() {
    if (isMusicPlaying) {
        musicStatus.textContent = '⏸️ Pausar';
    } else {
        musicStatus.textContent = '▶️ Tocar';
    }
}

musicToggle.addEventListener('click', toggleMusic);

// ===== ADICIONAR ANIMAÇÃO DE FADE OUT =====
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0.95); }
    }
`;
document.head.appendChild(style);

// ===== CRIAR NEVE ADICIONAL DINAMICAMENTE =====
function createExtraSnowflakes() {
    const snowflakes = ['❅', '❆', '❄', '✦', '✧'];
    const containers = document.querySelectorAll('.snowflakes');
    
    containers.forEach(container => {
        for (let i = 0; i < 5; i++) {
            const snowflake = document.createElement('div');
            snowflake.className = 'snowflake';
            snowflake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
            snowflake.style.left = `${Math.random() * 100}%`;
            snowflake.style.animationDuration = `${8 + Math.random() * 8}s`;
            snowflake.style.animationDelay = `${Math.random() * 5}s`;
            snowflake.style.fontSize = `${0.8 + Math.random() * 1}rem`;
            container.appendChild(snowflake);
        }
    });
}

// ===== EFEITO DE PARTÍCULAS DE BRILHO =====
function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 10px;
        height: 10px;
        background: radial-gradient(circle, gold, transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 1000;
        animation: sparkleAnim 0.8s ease-out forwards;
    `;
    document.body.appendChild(sparkle);
    
    setTimeout(() => sparkle.remove(), 800);
}

// Adicionar animação de sparkle
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkleAnim {
        0% { transform: scale(0); opacity: 1; }
        100% { transform: scale(3); opacity: 0; }
    }
`;
document.head.appendChild(sparkleStyle);

// Criar sparkles ao clicar no botão
startBtn.addEventListener('mouseenter', (e) => {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const rect = startBtn.getBoundingClientRect();
            createSparkle(
                rect.left + Math.random() * rect.width,
                rect.top + Math.random() * rect.height
            );
        }, i * 100);
    }
});

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
    createExtraSnowflakes();
    
    // Adicionar efeito de hover ao botão
    startBtn.addEventListener('mousemove', (e) => {
        const rect = startBtn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        startBtn.style.setProperty('--mouse-x', `${x}px`);
        startBtn.style.setProperty('--mouse-y', `${y}px`);
    });
});

// ===== MENSAGEM NO CONSOLE =====
console.log('🎄 Feliz Natal! 🎄');
console.log('🎅 Ho ho ho! Boas festas! 🎅');
