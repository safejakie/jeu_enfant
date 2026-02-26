const figures = [
    { type: 'rond', couleur: 'bleu', class: 'blue' },
    { type: 'carre', couleur: 'rouge', class: 'red' },
    { type: 'rectangle', couleur: 'vert', class: 'green' },
    { type: 'triangle', couleur: 'jaune', class: 'yellow' }
];

let jeuActive = [...figures];
let choix = null;
let lives = 3;

// gestion de l'audio
function audio(text) {
    window.speechSynthesis.cancel(); // Arrête les sons précédents
    const voix = new SpeechSynthesisUtterance(text);
    voix.lang = 'fr-FR';
    voix.rate = 1.0;
    window.speechSynthesis.speak(voix);
}

// clique pour commencer le jeu
document.getElementById('start-btn').addEventListener('click', () => {
    //Changement d'écran immédiat
    document.getElementById('ecran-accueil').classList.add('tenter');
    document.getElementById('vie').classList.remove('tenter');
    
    //Lancer la logique de jeu tout de suite
    debutJeu(); 
    
    // Audio de bienvenue
    audio("Bienvenue ! Choisis la couleur " + choix.couleur);
});

function debutJeu() {
    if (jeuActive.length === 0) {
        finJeu("Félicitations ! Tu as gagné !");
        return;
    }
    // Choisir une cible au hasard parmi celles qui restent
    choix = jeuActive[Math.floor(Math.random() * jeuActive.length)];
    afficherJeu();
}

function afficherJeu() {
    const formes = document.getElementById('figure');
    formes.innerHTML = ''; 
    
    // On met à jour le chiffre dans le <span> qui a l'id "vies"
    document.getElementById('vies').innerText = lives; 

    const melange = [...jeuActive].sort(() => Math.random() - 0.5);

    melange.forEach(item => {
        const div = document.createElement('div');
        const couleurClass = item.type === 'triangle' ? `tri-${item.class}` : item.class;
        div.className = `forme ${item.type} ${couleurClass}`;
        div.onclick = () => choixCorrect(item);
        formes.appendChild(div);
    });
}

function choixCorrect(item) {
    if (item.couleur === choix.couleur) {
        audio("Bravo ! C'est juste.");
        // Faire disparaître la figure trouvée du tableau
        jeuActive = jeuActive.filter(f => f.couleur !== item.couleur);
        
        // Attendre un peu avant la prochaine couleur
        setTimeout(() => {
            debutJeu();
            if(jeuActive.length > 0) audio("Maintenant, choisis la couleur " + choix.couleur);
        }, 1200);
    } else {
        lives--;
        if (lives <= 0) {
            finJeu("Oops, tu as perdu !");
        } else {
            audio("incorrect. Réessaie ! Choisis la couleur " + choix.couleur);
            afficherJeu(); // Remélange les positions
        }
    }
}

function finJeu(msg) {
    document.getElementById('vie').classList.add('tenter');
    document.getElementById('rejouer').classList.remove('tenter');
    document.getElementById('status').innerText = msg;
    audio(msg);
}