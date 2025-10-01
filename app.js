
    let votosLula = 0;
    let votosBolsonaro = 0;

    function votar(candidato) {
        if (candidato === 'lula') {
            votosLula++;
        } else if (candidato === 'bolsonaro') {
            votosBolsonaro++;
            votosLula++; 
        }

        document.getElementById('inputLula').value = votosLula;
        document.getElementById('inputBolsonaro').value = votosBolsonaro;
    }
