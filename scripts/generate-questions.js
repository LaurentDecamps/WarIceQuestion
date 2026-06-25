const fs = require('fs');
const path = require('path');

const questions = [];
let id = 1;

function add(question, answer) {
  questions.push({
    id: id++,
    subject: 'géographie',
    question,
    answer: String(answer).trim(),
  });
}

// Pays majeurs : G20, grandes économies, puissances régionales, États les plus peuplés
const COUNTRIES = [
  // Europe occidentale & centrale
  ['France', 'Paris'],
  ['Allemagne', 'Berlin'],
  ['Royaume-Uni', 'Londres'],
  ['Italie', 'Rome'],
  ['Espagne', 'Madrid'],
  ['Portugal', 'Lisbonne'],
  ['Pays-Bas', 'Amsterdam'],
  ['Belgique', 'Bruxelles'],
  ['Suisse', 'Berne'],
  ['Autriche', 'Vienne'],
  ['Irlande', 'Dublin'],
  ['Suède', 'Stockholm'],
  ['Norvège', 'Oslo'],
  ['Danemark', 'Copenhague'],
  ['Finlande', 'Helsinki'],
  ['Pologne', 'Varsovie'],
  ['République tchèque', 'Prague'],
  ['Hongrie', 'Budapest'],
  ['Roumanie', 'Bucarest'],
  ['Grèce', 'Athènes'],
  ['Ukraine', 'Kiev'],
  ['Biélorussie', 'Minsk'],
  ['Serbie', 'Belgrade'],
  ['Croatie', 'Zagreb'],
  ['Bulgarie', 'Sofia'],
  ['Slovaquie', 'Bratislava'],
  ['Slovénie', 'Ljubljana'],
  ['Albanie', 'Tirana'],
  ['Macédoine du Nord', 'Skopje'],
  ['Monténégro', 'Podgorica'],
  ['Bosnie-Herzégovine', 'Sarajevo'],
  ['Islande', 'Reykjavik'],
  ['Luxembourg', 'Luxembourg'],
  ['Malte', 'La Valette'],
  ['Chypre', 'Nicosie'],
  ['Estonie', 'Tallinn'],
  ['Lettonie', 'Riga'],
  ['Lituanie', 'Vilnius'],
  ['Moldavie', 'Chișinău'],
  ['Russie', 'Moscou'],

  // Amériques
  ['États-Unis', 'Washington'],
  ['Canada', 'Ottawa'],
  ['Mexique', 'Mexico'],
  ['Brésil', 'Brasilia'],
  ['Argentine', 'Buenos Aires'],
  ['Chili', 'Santiago'],
  ['Colombie', 'Bogota'],
  ['Pérou', 'Lima'],
  ['Venezuela', 'Caracas'],
  ['Équateur', 'Quito'],
  ['Bolivie', 'La Paz'],
  ['Paraguay', 'Asuncion'],
  ['Uruguay', 'Montevideo'],
  ['Cuba', 'La Havane'],
  ['République dominicaine', 'Saint-Domingue'],
  ['Haïti', 'Port-au-Prince'],
  ['Jamaïque', 'Kingston'],
  ['Costa Rica', 'San José'],
  ['Panama', 'Panama'],
  ['Guatemala', 'Guatemala'],
  ['Honduras', 'Tegucigalpa'],
  ['Nicaragua', 'Managua'],
  ['Salvador', 'San Salvador'],
  ['Trinité-et-Tobago', 'Port-d\'Espagne'],

  // Asie
  ['Chine', 'Pékin'],
  ['Japon', 'Tokyo'],
  ['Inde', 'New Delhi'],
  ['Corée du Sud', 'Séoul'],
  ['Corée du Nord', 'Pyongyang'],
  ['Indonésie', 'Jakarta'],
  ['Pakistan', 'Islamabad'],
  ['Bangladesh', 'Dacca'],
  ['Philippines', 'Manille'],
  ['Viêt Nam', 'Hanoï'],
  ['Thaïlande', 'Bangkok'],
  ['Malaisie', 'Kuala Lumpur'],
  ['Singapour', 'Singapour'],
  ['Myanmar', 'Naypyidaw'],
  ['Cambodge', 'Phnom Penh'],
  ['Laos', 'Vientiane'],
  ['Népal', 'Katmandou'],
  ['Sri Lanka', 'Colombo'],
  ['Afghanistan', 'Kaboul'],
  ['Iran', 'Téhéran'],
  ['Irak', 'Bagdad'],
  ['Arabie saoudite', 'Riyad'],
  ['Émirats arabes unis', 'Abou Dabi'],
  ['Qatar', 'Doha'],
  ['Koweït', 'Koweït'],
  ['Bahreïn', 'Manama'],
  ['Oman', 'Mascate'],
  ['Yémen', 'Sanaa'],
  ['Jordanie', 'Amman'],
  ['Liban', 'Beyrouth'],
  ['Syrie', 'Damas'],
  ['Israël', 'Jérusalem'],
  ['Turquie', 'Ankara'],
  ['Géorgie', 'Tbilissi'],
  ['Arménie', 'Erevan'],
  ['Azerbaïdjan', 'Bakou'],
  ['Kazakhstan', 'Astana'],
  ['Ouzbékistan', 'Tachkent'],
  ['Turkménistan', 'Achgabat'],
  ['Tadjikistan', 'Douchanbé'],
  ['Kirghizistan', 'Bichkek'],
  ['Mongolie', 'Oulan-Bator'],
  ['Taïwan', 'Taipei'],
  ['Bhoutan', 'Thimphou'],
  ['Maldives', 'Malé'],
  ['Brunei', 'Bandar Seri Begawan'],
  ['Timor oriental', 'Dili'],

  // Afrique
  ['Égypte', 'Le Caire'],
  ['Afrique du Sud', 'Pretoria'],
  ['Nigeria', 'Abuja'],
  ['Éthiopie', 'Addis-Abeba'],
  ['Kenya', 'Nairobi'],
  ['Tanzanie', 'Dodoma'],
  ['Ouganda', 'Kampala'],
  ['Ghana', 'Accra'],
  ['Côte d\'Ivoire', 'Abidjan'],
  ['Sénégal', 'Dakar'],
  ['Cameroun', 'Yaoundé'],
  ['Maroc', 'Rabat'],
  ['Algérie', 'Alger'],
  ['Tunisie', 'Tunis'],
  ['Libye', 'Tripoli'],
  ['Soudan', 'Khartoum'],
  ['Soudan du Sud', 'Djouba'],
  ['République démocratique du Congo', 'Kinshasa'],
  ['République du Congo', 'Brazzaville'],
  ['Angola', 'Luanda'],
  ['Mozambique', 'Maputo'],
  ['Zimbabwe', 'Harare'],
  ['Zambie', 'Lusaka'],
  ['Botswana', 'Gaborone'],
  ['Namibie', 'Windhoek'],
  ['Madagascar', 'Antananarivo'],
  ['Maurice', 'Port-Louis'],
  ['Rwanda', 'Kigali'],
  ['Burundi', 'Gitega'],
  ['Mali', 'Bamako'],
  ['Niger', 'Niamey'],
  ['Tchad', 'N\'Djamena'],
  ['Burkina Faso', 'Ouagadougou'],
  ['Bénin', 'Porto-Novo'],
  ['Togo', 'Lomé'],
  ['Gabon', 'Libreville'],
  ['Guinée', 'Conakry'],
  ['Sierra Leone', 'Freetown'],
  ['Libéria', 'Monrovia'],
  ['Mauritanie', 'Nouakchott'],
  ['Somalie', 'Mogadiscio'],
  ['Érythrée', 'Asmara'],
  ['Djibouti', 'Djibouti'],
  ['Guinée équatoriale', 'Malabo'],
  ['Centrafrique', 'Bangui'],
  ['Malawi', 'Lilongwe'],
  ['Lesotho', 'Maseru'],
  ['Eswatini', 'Mbabane'],

  // Océanie
  ['Australie', 'Canberra'],
  ['Nouvelle-Zélande', 'Wellington'],
  ['Papouasie-Nouvelle-Guinée', 'Port Moresby'],
  ['Fidji', 'Suva'],
];

const templatesToCapital = [
  (c) => `Quelle est la capitale de ${c} ?`,
  (c) => `Capitale de ${c} ?`,
  (c) => `Quelle ville est la capitale de ${c} ?`,
  (c) => `Nommez la capitale de ${c}.`,
  (c) => `${c} : quelle est sa capitale ?`,
];

const templatesToCountry = [
  (cap) => `${cap} est la capitale de quel pays ?`,
  (cap) => `De quel pays ${cap} est-elle la capitale ?`,
  (cap) => `Quel pays a pour capitale ${cap} ?`,
  (cap) => `${cap} — capitale de ?`,
  (cap) => `Identifiez le pays dont la capitale est ${cap}.`,
];

const pool = [];

COUNTRIES.forEach(([country, capital]) => {
  templatesToCapital.forEach((tpl) => {
    pool.push({ question: tpl(country), answer: capital });
  });
  templatesToCountry.forEach((tpl) => {
    pool.push({ question: tpl(capital), answer: country });
  });
});

// Mélanger (Fisher-Yates)
for (let i = pool.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [pool[i], pool[j]] = [pool[j], pool[i]];
}

pool.forEach(({ question, answer }) => add(question, answer));

const outPath = path.join(__dirname, '..', 'data', 'questions.json');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(questions, null, 0));
console.log(`Generated ${questions.length} capital questions (${COUNTRIES.length} pays) → ${outPath}`);
