const prompt = require('prompt-sync')();
console.log("===MONITOR DE CONECXIÓ===");
let numMesures = Number(prompt("Quantes mesures vols introduir? (3-10) "));
if (numMesures >= 3 && numMesures <= 10) {
    let i = 1;
    while (i <= numMesures) {
        let mesura = Number(prompt("Dime la mesura: "));
        if (mesura < 0) {
            console.log("Error: La mesura ha de ser positiva.");
            i--;
        }else if (mesura === 0) {
            console.log("Mesura 3: perdido.");
        }
        i++;
    }
}  
else { console.log("Error: El nombre de mesures ha de ser entre 3 i 10."); }