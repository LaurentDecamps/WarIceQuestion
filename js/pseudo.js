const ANIMALS = [
  'panda', 'lynx', 'renard', 'chat', 'loup', 'tigre', 'aigle', 'hibou',
  'dauphin', 'ours', 'faucon', 'cerf', 'loutre', 'koala', 'lapin',
  'corbeau', 'heron', 'castor', 'belette', 'blaireau', 'chouette',
  'panthere', 'jaguar', 'leopard', 'zebre', 'girafe', 'elephant',
  'requin', 'baleine', 'phoque', 'otarie', 'pieuvre', 'meduse',
  'libellule', 'coccinelle', 'papillon', 'fourmi', 'abeille',
];

const COLORS = [
  'Violet', 'Azur', 'Corail', 'Jade', 'Rubis', 'Ambre', 'Cerise',
  'Indigo', 'Emeraude', 'Saphir', 'Topaze', 'Opale', 'Onyx',
  'Cobalt', 'Turquoise', 'Menthe', 'Lavande', 'Prune', 'Safran',
  'Caramel', 'Neige', 'Brume', 'Nacre', 'Cuivre', 'Bronze',
  'Argent', 'Or', 'Crimson', 'Magenta', 'Cyan', 'Ocre', 'Ivoire',
];

function generatePseudo() {
  const animal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  const color = COLORS[Math.floor(Math.random() * COLORS.length)];
  return animal + color;
}

window.PseudoGenerator = { generatePseudo };
