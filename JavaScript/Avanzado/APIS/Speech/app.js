const salida = document.querySelector("#salida");
const activarMicrofono = document.querySelector("#activarMicrofono");


activarMicrofono.addEventListener('click', ejectutarSpeechAPI);

function ejectutarSpeechAPI () {
    const SpeechRecognition = webkitSpeechRecognition;
    

    const recognition = new SpeechRecognition();
    // para especificar el idioma en el cual voy estar hablando  
    recognition.lang = 'es-ES';
    
    recognition.start();
    recognition.onstart = function () {
       salida.classList.add("mostrar"); 
       salida.textContent = "Escuchando"; 
    }

    recognition.onspeechend = function () {
        salida.textContent = 'Se dejo de grabar';
        recognition.stop();
    }

    recognition.onresult = function (event) {
        const { transcript, confidence } = event.results[0][0];

        const audio = document.createElement('p');

        audio.innerHTML = `Grabacion: ${transcript}`;
        console.log(confidence);
        salida.append(audio);
    }
}
