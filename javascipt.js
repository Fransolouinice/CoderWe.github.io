
                    // Animasyon sou tit la
document.querySelector('h1').animate([
    { transform: 'scale(1)', color: '#222' },
    { transform: 'scale(1.1)', color: '#61dafb' },
    { transform: 'scale(1)', color: '#222' }
], {
    duration: 2000,
    iterations: Infinity
});

// Bouton pou montre/oswa kache lis tuto yo
document.getElementById('showTips').onclick = function() {
    const tips = document.getElementById('tipsList');
    tips.style.display = tips.style.display === 'none' ? 'block' : 'none';
};
                