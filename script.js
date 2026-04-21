const emojis = { rock: '✊', paper: '✋', scissors: '✌️' };
const choices = ['rock', 'paper', 'scissors'];

let scores = { win: 0, draw: 0, lose: 0 };
let busy = false;

function playGame(userChoice) {
    if (busy) return;
    busy = true;

    // Highlight active button
    document.querySelectorAll('.buttons button').forEach(b => b.classList.remove('active'));
    document.querySelector(`[title="${userChoice.charAt(0).toUpperCase() + userChoice.slice(1)}"]`).classList.add('active');

    const playerCard  = document.getElementById('player-card');
    const cpuCard     = document.getElementById('cpu-card');
    const playerEmoji = document.getElementById('player-emoji');
    const cpuEmoji    = document.getElementById('cpu-emoji');
    const banner      = document.getElementById('result-banner');
    const vs          = document.querySelector('.vs');

    // Reset
    playerCard.className  = 'choice-card';
    cpuCard.className     = 'choice-card';
    banner.className      = 'result-banner hidden';
    playerEmoji.className = 'choice-emoji';
    cpuEmoji.className    = 'choice-emoji';

    // Show player choice with bounce
    playerEmoji.textContent = emojis[userChoice];
    void playerEmoji.offsetWidth;
    playerEmoji.classList.add('reveal');
    playerCard.classList.add('shaking');

    // CPU thinking
    vs.classList.add('thinking');
    cpuEmoji.textContent = '🤔';
    let tick = 0;
    const thinking = setInterval(() => {
        cpuEmoji.textContent = emojis[choices[tick++ % 3]];
    }, 120);

    setTimeout(() => {
        clearInterval(thinking);
        vs.classList.remove('thinking');
        playerCard.classList.remove('shaking');

        const computerChoice = choices[Math.floor(Math.random() * 3)];

        // Reveal CPU choice with bounce
        cpuEmoji.className = 'choice-emoji';
        void cpuEmoji.offsetWidth;
        cpuEmoji.textContent = computerChoice === 'rock' ? '✊'
                             : computerChoice === 'paper' ? '✋' : '✌️';
        cpuEmoji.classList.add('reveal');
        cpuCard.classList.add('shaking');

        setTimeout(() => {
            cpuCard.classList.remove('shaking');

            let result, playerClass, cpuClass, scoreKey;

            if (userChoice === computerChoice) {
                result     = "It's a Draw 🤝";
                playerClass = cpuClass = 'draw-card';
                scoreKey   = 'draw';
            } else if (
                (userChoice === 'rock'     && computerChoice === 'scissors') ||
                (userChoice === 'paper'    && computerChoice === 'rock')     ||
                (userChoice === 'scissors' && computerChoice === 'paper')
            ) {
                result     = 'You Win! 🎉';
                playerClass = 'win';
                cpuClass   = 'lose';
                scoreKey   = 'win';
                spawnConfetti();
            } else {
                result     = 'CPU Wins 😤';
                playerClass = 'lose';
                cpuClass   = 'win';
                scoreKey   = 'lose';
            }

            playerCard.classList.add(playerClass);
            cpuCard.classList.add(cpuClass);

            scores[scoreKey]++;
            bumpScore(scoreKey);

            banner.textContent = result;
            banner.className   = 'result-banner show';

            busy = false;
        }, 300);
    }, 800);
}

function bumpScore(key) {
    const map = { win: 'score-win', draw: 'score-draw', lose: 'score-lose' };
    const el = document.getElementById(map[key]);
    el.textContent = scores[key];
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
}

function resetScores() {
    scores = { win: 0, draw: 0, lose: 0 };
    ['score-win','score-draw','score-lose'].forEach(id => {
        const el = document.getElementById(id);
        el.textContent = 0;
        el.classList.remove('bump');
    });
    document.getElementById('player-emoji').textContent = '❓';
    document.getElementById('cpu-emoji').textContent    = '❓';
    document.getElementById('player-emoji').className   = 'choice-emoji';
    document.getElementById('cpu-emoji').className      = 'choice-emoji';
    document.getElementById('player-card').className    = 'choice-card';
    document.getElementById('cpu-card').className       = 'choice-card';
    document.getElementById('result-banner').className  = 'result-banner hidden';
    document.querySelectorAll('.buttons button').forEach(b => b.classList.remove('active'));
    document.querySelector('.vs').classList.remove('thinking');
}

// Confetti burst on win
function spawnConfetti() {
    const colors = ['#ff6b6b','#ffd93d','#6bcb77','#4d96ff','#c77dff'];
    for (let i = 0; i < 40; i++) {
        const el = document.createElement('div');
        el.style.cssText = `
            position: fixed;
            width: ${6 + Math.random() * 8}px;
            height: ${6 + Math.random() * 8}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
            left: ${Math.random() * 100}vw;
            top: ${40 + Math.random() * 20}vh;
            pointer-events: none;
            z-index: 999;
            opacity: 1;
            transform: rotate(${Math.random() * 360}deg);
            transition: transform ${0.8 + Math.random() * 0.8}s ease,
                        top ${0.8 + Math.random() * 0.8}s ease,
                        opacity 1s ease;
        `;
        document.body.appendChild(el);
        requestAnimationFrame(() => {
            el.style.top       = `${-10 - Math.random() * 30}vh`;
            el.style.transform = `rotate(${Math.random() * 720}deg) translateX(${(Math.random()-0.5)*200}px)`;
            el.style.opacity   = '0';
        });
        setTimeout(() => el.remove(), 1600);
    }
}

// Floating background particles
(function initParticles() {
    const container = document.getElementById('particles');
    const colors = ['#9b59b6','#3498db','#2ecc71','#e74c3c','#f39c12'];
    for (let i = 0; i < 18; i++) {
        const p = document.createElement('div');
        const size = 4 + Math.random() * 20;
        p.className = 'particle';
        p.style.cssText = `
            width: ${size}px; height: ${size}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}vw;
            animation-duration: ${8 + Math.random() * 14}s;
            animation-delay: ${-Math.random() * 15}s;
        `;
        container.appendChild(p);
    }
})();
