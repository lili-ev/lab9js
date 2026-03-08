function lister(livres) {
  return [...livres].sort((a, b) => a.titre.localeCompare(b.titre));
}

function genererId(livres) {
  return livres.length ? Math.max(...livres.map(l => l.id ?? 0)) + 1 : 1;
}

function ajouter(livres, livre) {
  const id = livre.id ?? genererId(livres);
  return [...livres, { ...livre, id }];
}

function maj(livres, id, patch) {
  return livres.map(l => (l.id === id ? { ...l, ...patch } : l));
}

function supprimer(livres, id) {
  return livres.filter(l => l.id !== id);
}

function rechercher(livres, q) {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  return livres.filter(l => l.titre.toLowerCase().includes(s) || l.auteur.toLowerCase().includes(s));
}

// Démonstration rapide
let etat = [...livres];
etat = ajouter(etat, { titre: "Refactoring", auteur: "Martin Fowler", annee: 1999, stock: 4, prix: 40 });
etat = maj(etat, 2, { stock: 3 });
etat = supprimer(etat, 4);
console.log(lister(etat));
console.log(rechercher(etat, "martin"));