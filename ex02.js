function convertirEnSecondes(heures, minutes) {
	let cal = heures * 60 * 60 + minutes * 60;
	return cal;
}

console.log(convertirEnSecondes(1, 30)); // Résultat attendu : 5400
console.log(convertirEnSecondes(0, 45)); // Résultat attendu : 2700
console.log(convertirEnSecondes(2, 0)); // Résultat attendu : 7200
