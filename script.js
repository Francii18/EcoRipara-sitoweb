// Esegui il codice solo dopo che la pagina è stata caricata completamente
document.addEventListener('DOMContentLoaded', function() {
    attivaMenuMobile();
    validaModuloContatto();
});

/**
 * Funzione per aprire/chiudere il menu di navigazione su dispositivi mobili.
 * Aggiunge o rimuove la classe CSS 'aperto' alla lista dei link.
 */
function attivaMenuMobile() {
    const pulsante = document.querySelector('.pulsante-menu');
    const listaMenu = document.querySelector('.menu-lista');

    // Se la pagina non ha il menu (es. pagina senza header), esci
    if (!pulsante || !listaMenu) return;

    pulsante.addEventListener('click', function() {
        listaMenu.classList.toggle('aperto');
        
        // Cambia icona: hamburger (☰) diventa X (✕) e viceversa
        if (listaMenu.classList.contains('aperto')) {
            pulsante.textContent = '✕';
        } else {
            pulsante.textContent = '☰';
        }
    });
}

/**
 * Funzione per validare il modulo nella pagina "Contatti".
 * Controlla che i campi non siano vuoti e che l'email abbia un formato valido.
 */
function validaModuloContatto() {
    const modulo = document.getElementById('modulo-contatto');
    if (!modulo) return; // La funzione non fa nulla se il modulo non esiste

    modulo.addEventListener('submit', function(evento) {
        // Blocca l'invio automatico del browser
        evento.preventDefault();

        const nome = document.getElementById('nome');
        const email = document.getElementById('email');
        const messaggio = document.getElementById('messaggio');
        const boxErrore = document.getElementById('box-errore');

        // Pulisce eventuali messaggi precedenti
        boxErrore.textContent = '';
        let tuttoValido = true;

        // 1. Controllo Nome
        if (nome.value.trim() === '') {
            boxErrore.textContent += '• Inserisci il tuo nome.\n';
            tuttoValido = false;
        }

        // 2. Controllo Email (formato base)
        const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formatoEmail.test(email.value.trim())) {
            boxErrore.textContent += '• Inserisci un indirizzo email valido.\n';
            tuttoValido = false;
        }

        // 3. Controllo Messaggio (minimo 10 caratteri)
        if (messaggio.value.trim().length < 10) {
            boxErrore.textContent += '• Il messaggio deve contenere almeno 10 caratteri.\n';
            tuttoValido = false;
        }

        // 4. Risultato finale
        if (tuttoValido) {
            boxErrore.style.color = '#27ae60';
            boxErrore.textContent = '✅ Messaggio inviato correttamente! Ti risponderemo presto.';
            modulo.reset(); // Svuota i campi
        } else {
            boxErrore.style.color = '#c0392b';
        }
    });
}