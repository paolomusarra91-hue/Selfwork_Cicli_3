

let scelta = ""
let valida = false

while(!valida) {
    let scelta = prompt(`Scegli una bevanda: 1-Acqua, 2-Coca Cola, 3-Birra`)

    if(scelta === "1" || scelta === "Acqua"){
        console.log("E’ stata selezionata l’acqua");
        valida = true;
        
    } else if (scelta === "2" || scelta === "Coca Cola"){
        console.log("E’ stata selezionata coca cola");
        valida = true;

    } else if (scelta === "3" || scelta === "Birra"){
        console.log("E’ stata selezionata birra");
        valida = true;

    } else {console.log("Scelta non valida");
    
}
}