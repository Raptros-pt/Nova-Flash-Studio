document.addEventListener('DOMContentLoaded', () => {
    const pokeBtn = document.getElementById('poke-btn');
    const resetBtn = document.getElementById('reset-btn');
    const rageBar = document.getElementById('rage-bar');
    const statusText = document.getElementById('status-text');
    const warningMsg = document.getElementById('warning-msg');
    const swarmLayer = document.getElementById('swarm-layer');

    let rageLevel = 0;

    if (pokeBtn) {
        pokeBtn.addEventListener('click', () => {
            rageLevel += 20;
            if (rageLevel > 100) rageLevel = 100;
            
            rageBar.style.width = rageLevel + '%';
            
            if (rageLevel >= 100) {
                // 100% Rage: Full Swarm Triggered
                statusText.textContent = 'SWARMING!';
                statusText.className = 'status-danger';
                warningMsg.textContent = 'WARNING: You triggered the angry Cucco flock! Run for your life!';
                rageBar.style.backgroundColor = 'var(--accent-red)';
                
                // Activate swarm layer and inject visual cuccos
                swarmLayer.classList.add('swarm-active');
                swarmLayer.innerHTML = `
                    <div class="swarm-warning-banner">⚠️ CUCCO FLOCK ATTACK! ⚠️</div>
                    <div class="flying-cucco" style="top: 20%; left: 10%;">🐔 CLUCK!</div>
                    <div class="flying-cucco" style="top: 50%; right: 15%;">🐔 BGAWK!</div>
                    <div class="flying-cucco" style="bottom: 30%; left: 30%;">🐔 ATTACK!</div>
                `;

                pokeBtn.classList.add('hidden');
                resetBtn.classList.remove('hidden');
            } else if (rageLevel >= 60) {
                statusText.textContent = 'ANGRY';
                statusText.className = 'status-warning';
                warningMsg.textContent = 'The Cucco is glaring at you suspiciously... stop provoking it!';
                rageBar.style.backgroundColor = '#d97706';
            } else {
                statusText.textContent = 'AGITATED';
                statusText.className = 'status-calm';
                warningMsg.textContent = 'Cluck! (It noticed you).';
                rageBar.style.backgroundColor = 'var(--accent-green)';
            }
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            rageLevel = 0;
            rageBar.style.width = '0%';
            statusText.textContent = 'PEACEFUL';
            statusText.className = 'status-calm';
            warningMsg.textContent = '';
            rageBar.style.backgroundColor = 'var(--accent-green)';
            
            // Clear swarm layer
            swarmLayer.classList.remove('swarm-active');
            swarmLayer.innerHTML = '';

            resetBtn.classList.add('hidden');
            pokeBtn.classList.remove('hidden');
        });
    }
});