function compterNegatifs(tab) {
	let negatif = 0;
	for (let i = 0; i < tab.length; i++) {
		if (tab[i] < 0) {
			negatif = tab[i];
		}
	}
	return negatif;
}

console.log(compterNegatifs([1, -2, -5, 0, 3])); // Résultat attendu : 2
console.log(compterNegatifs([4, 8, 15, 16])); // Résultat attendu : 0
console.log(compterNegatifs([-1, -2, -3])); // Résultat attendu : 3
