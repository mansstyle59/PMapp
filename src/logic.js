/*LOGIC-START*/
/* Données : prix indicatifs à remplacer par vos propres relevés (quantités pour 1 personne) */
const INGREDIENTS = {
  poulet:     { label: 'Cuisses de poulet',        aisle: 'Viandes et poissons',  unit: 'g',     price: 0.008,  animal: 'meat' },
  boeuf:      { label: 'Bœuf haché',               aisle: 'Viandes et poissons',  unit: 'g',     price: 0.012,  animal: 'meat' },
  cabillaud:  { label: 'Pavé de cabillaud',        aisle: 'Viandes et poissons',  unit: 'g',     price: 0.02,   animal: 'fish' },
  pdt:        { label: 'Pommes de terre',          aisle: 'Fruits et légumes',    unit: 'g',     price: 0.0015, animal: null },
  oignon:     { label: 'Oignon',                   aisle: 'Fruits et légumes',    unit: 'pce',   price: 0.4,    animal: null },
  ail:        { label: 'Ail',                      aisle: 'Fruits et légumes',    unit: 'gousse',price: 0.1,    animal: null },
  carotte:    { label: 'Carottes',                 aisle: 'Fruits et légumes',    unit: 'g',     price: 0.002,  animal: null },
  poivron:    { label: 'Poivron',                  aisle: 'Fruits et légumes',    unit: 'pce',   price: 0.7,    animal: null },
  courgette:  { label: 'Courgette',                aisle: 'Fruits et légumes',    unit: 'pce',   price: 0.7,    animal: null },
  basilic:    { label: 'Basilic frais',            aisle: 'Fruits et légumes',    unit: 'g',     price: 0.05,   animal: null },
  tomates:    { label: 'Tomates pelées (boîte)',   aisle: 'Épicerie',             unit: 'g',     price: 0.0025, animal: null },
  pois:       { label: 'Pois chiches (conserve)',  aisle: 'Épicerie',             unit: 'g',     price: 0.0035, animal: null },
  lentilles:  { label: 'Lentilles corail',         aisle: 'Épicerie',             unit: 'g',     price: 0.003,  animal: null },
  pates:      { label: 'Pâtes',                    aisle: 'Épicerie',             unit: 'g',     price: 0.0015, animal: null },
  riz:        { label: 'Riz',                      aisle: 'Épicerie',             unit: 'g',     price: 0.0025, animal: null },
  huile:      { label: "Huile d'olive",            aisle: 'Épicerie',             unit: 'ml',    price: 0.01,   animal: null },
  soja:       { label: 'Sauce soja',               aisle: 'Épicerie',             unit: 'ml',    price: 0.006,  animal: null },
  petitspois: { label: 'Petits pois surgelés',     aisle: 'Surgelés',             unit: 'g',     price: 0.004,  animal: null },
  tofu:       { label: 'Tofu nature',              aisle: 'Crèmerie et œufs',     unit: 'g',     price: 0.009,  animal: null },
  oeuf:       { label: 'Œufs',                     aisle: 'Crèmerie et œufs',     unit: 'pce',   price: 0.3,    animal: 'egg' },
  fromage:    { label: 'Fromage râpé',             aisle: 'Crèmerie et œufs',     unit: 'g',     price: 0.02,   animal: 'dairy' },
  creme:      { label: 'Crème fraîche',            aisle: 'Crèmerie et œufs',     unit: 'g',     price: 0.006,  animal: 'dairy' },
  epinard:    { label: 'Épinards surgelés',        aisle: 'Surgelés',             unit: 'g',     price: 0.005,  animal: null },
  citron:     { label: 'Citron',                   aisle: 'Fruits et légumes',    unit: 'pce',   price: 0.4,    animal: null },
  concombre:  { label: 'Concombre',                aisle: 'Fruits et légumes',    unit: 'pce',   price: 0.8,    animal: null },
  tomate:     { label: 'Tomates fraîches',         aisle: 'Fruits et légumes',    unit: 'pce',   price: 0.4,    animal: null },
  olive:      { label: 'Olives vertes',            aisle: 'Épicerie',             unit: 'g',     price: 0.012,  animal: null },
  semoule:    { label: 'Semoule fine',             aisle: 'Épicerie',             unit: 'g',     price: 0.002,  animal: null },
  thon:       { label: 'Thon en boîte',            aisle: 'Épicerie',             unit: 'g',     price: 0.012,  animal: 'fish' },
  feve:       { label: 'Haricots blancs (conserve)', aisle: 'Épicerie',           unit: 'g',     price: 0.0035, animal: null },
  mais:       { label: 'Maïs (conserve)',          aisle: 'Épicerie',             unit: 'g',     price: 0.004,  animal: null },
  jambon:     { label: 'Jambon blanc',             aisle: 'Viandes et poissons',  unit: 'g',     price: 0.015,  animal: 'meat' },
  yaourt:     { label: 'Yaourt nature',            aisle: 'Crèmerie et œufs',     unit: 'pce',   price: 0.3,    animal: 'dairy' },
  lardons:    { label: 'Lardons',                  aisle: 'Viandes et poissons',  unit: 'g',     price: 0.012,  animal: 'meat' },
  dinde:      { label: 'Émincés de dinde',         aisle: 'Viandes et poissons',  unit: 'g',     price: 0.012,  animal: 'meat' },
  saumon:     { label: 'Pavé de saumon',           aisle: 'Viandes et poissons',  unit: 'g',     price: 0.025,  animal: 'fish' },
  sardines:   { label: 'Sardines (boîte)',         aisle: 'Épicerie',             unit: 'g',     price: 0.014,  animal: 'fish' },
  brocoli:    { label: 'Brocoli',                  aisle: 'Fruits et légumes',    unit: 'g',     price: 0.003,  animal: null },
  poireau:    { label: 'Poireau',                  aisle: 'Fruits et légumes',    unit: 'pce',   price: 0.8,    animal: null },
  choufleur:  { label: 'Chou-fleur',               aisle: 'Fruits et légumes',    unit: 'pce',   price: 2.2,    animal: null },
  salade:     { label: 'Salade verte',             aisle: 'Fruits et légumes',    unit: 'pce',   price: 1.0,    animal: null },
  pomme:      { label: 'Pommes',                   aisle: 'Fruits et légumes',    unit: 'pce',   price: 0.35,   animal: null },
  banane:     { label: 'Bananes',                  aisle: 'Fruits et légumes',    unit: 'pce',   price: 0.25,   animal: null },
  mozzarella: { label: 'Mozzarella',               aisle: 'Crèmerie et œufs',     unit: 'g',     price: 0.008,  animal: 'dairy' },
  beurre:     { label: 'Beurre',                   aisle: 'Crèmerie et œufs',     unit: 'g',     price: 0.01,   animal: 'dairy' },
  lait:       { label: 'Lait',                     aisle: 'Crèmerie et œufs',     unit: 'ml',    price: 0.0011, animal: 'dairy' },
  gnocchi:    { label: 'Gnocchis',                 aisle: 'Crèmerie et œufs',     unit: 'g',     price: 0.004,  animal: null },
  patepizza:  { label: 'Pâte à pizza',             aisle: 'Crèmerie et œufs',     unit: 'pce',   price: 1.2,    animal: null },
  passata:    { label: 'Coulis de tomate',         aisle: 'Épicerie',             unit: 'g',     price: 0.0018, animal: null },
  champignons:{ label: 'Champignons (conserve)',   aisle: 'Épicerie',             unit: 'g',     price: 0.006,  animal: null },
  coco:       { label: 'Lait de coco',             aisle: 'Épicerie',             unit: 'ml',    price: 0.004,  animal: null },
  curry:      { label: 'Curry en poudre',          aisle: 'Épicerie',             unit: 'g',     price: 0.03,   animal: null },
  nouilles:   { label: 'Nouilles chinoises',       aisle: 'Épicerie',             unit: 'g',     price: 0.005,  animal: null },
  bouillon:   { label: 'Bouillon (cube)',          aisle: 'Épicerie',             unit: 'pce',   price: 0.15,   animal: null },
  farine:     { label: 'Farine',                   aisle: 'Épicerie',             unit: 'g',     price: 0.0011, animal: null },
  tortillas:  { label: 'Tortillas',                aisle: 'Épicerie',             unit: 'pce',   price: 0.35,   animal: null },
  painmie:    { label: 'Pain de mie (tranches)',   aisle: 'Épicerie',             unit: 'pce',   price: 0.12,   animal: null },
  sucre:      { label: 'Sucre',                    aisle: 'Épicerie',             unit: 'g',     price: 0.0012, animal: null },
  cafe:       { label: 'Café moulu',               aisle: 'Épicerie',             unit: 'g',     price: 0.016,  animal: null },
  saucisses: { label: "Saucisses de Toulouse", aisle: 'Viandes et poissons', unit: 'g', price: 0.011, animal: 'meat' },
  chorizo: { label: "Chorizo", aisle: 'Viandes et poissons', unit: 'g', price: 0.018, animal: 'meat' },
  porc: { label: "Échine de porc", aisle: 'Viandes et poissons', unit: 'g', price: 0.01, animal: 'meat' },
  crevettes: { label: "Crevettes décortiquées", aisle: 'Surgelés', unit: 'g', price: 0.022, animal: 'fish' },
  feta: { label: "Feta", aisle: 'Crèmerie et œufs', unit: 'g', price: 0.014, animal: 'dairy' },
  pesto: { label: "Pesto au basilic", aisle: 'Épicerie', unit: 'g', price: 0.016, animal: 'dairy' },
  quinoa: { label: "Quinoa", aisle: 'Épicerie', unit: 'g', price: 0.007, animal: null },
  boulgour: { label: "Boulgour", aisle: 'Épicerie', unit: 'g', price: 0.003, animal: null },
  patatedouce: { label: "Patate douce", aisle: 'Fruits et légumes', unit: 'g', price: 0.003, animal: null },
  aubergine: { label: "Aubergine", aisle: 'Fruits et légumes', unit: 'pce', price: 1.0, animal: null },
  haricotsverts: { label: "Haricots verts surgelés", aisle: 'Surgelés', unit: 'g', price: 0.004, animal: null },
  haricotsrouges: { label: "Haricots rouges (conserve)", aisle: 'Épicerie', unit: 'g', price: 0.003, animal: null },
  patebrisee: { label: "Pâte brisée", aisle: 'Crèmerie et œufs', unit: 'pce', price: 1.0, animal: 'dairy' },
  lentillesvertes: { label: "Lentilles vertes", aisle: 'Épicerie', unit: 'g', price: 0.004, animal: null },
  baguette: { label: "Baguette", aisle: 'Épicerie', unit: 'pce', price: 1.0, animal: null },
  moutarde: { label: "Moutarde", aisle: 'Épicerie', unit: 'g', price: 0.006, animal: null },
  chapelure: { label: "Chapelure", aisle: 'Épicerie', unit: 'g', price: 0.006, animal: null },
  lasagnes: { label: "Feuilles de lasagnes", aisle: 'Épicerie', unit: 'g', price: 0.004, animal: null },
  painburger: { label: "Pains à burger", aisle: 'Épicerie', unit: 'pce', price: 0.4, animal: null }
};

/* Formats d'achat : [quantité par paquet, mot] */
const PACKS = {
  poulet: [600, 'barquette'], boeuf: [500, 'barquette'], cabillaud: [300, 'barquette'], pdt: [2500, 'sac'], oignon: [1, 'pièce'],
  ail: [10, 'tête'], carotte: [1000, 'sachet'], poivron: [1, 'pièce'], courgette: [1, 'pièce'], basilic: [30, 'botte'],
  tomates: [400, 'boîte'], pois: [400, 'boîte'], lentilles: [500, 'paquet'], pates: [500, 'paquet'], riz: [1000, 'paquet'],
  huile: [1000, 'bouteille'], soja: [250, 'bouteille'], petitspois: [1000, 'sachet'], tofu: [400, 'bloc'], oeuf: [6, 'boîte'],
  fromage: [200, 'sachet'], creme: [200, 'pot'], epinard: [750, 'sachet'], citron: [1, 'pièce'], concombre: [1, 'pièce'],
  tomate: [1, 'pièce'], olive: [150, 'bocal'], semoule: [500, 'paquet'], thon: [140, 'boîte'], feve: [400, 'boîte'],
  mais: [300, 'boîte'], jambon: [160, 'paquet'], yaourt: [4, 'pack'],
  lardons: [150, 'barquette'], dinde: [300, 'barquette'], saumon: [250, 'barquette'], sardines: [115, 'boîte'], brocoli: [500, 'pièce'],
  poireau: [1, 'pièce'], choufleur: [1, 'pièce'], salade: [1, 'pièce'], pomme: [6, 'sachet'], banane: [6, 'régime'],
  mozzarella: [125, 'boule'], beurre: [250, 'plaquette'], lait: [1000, 'brique'], gnocchi: [500, 'paquet'], patepizza: [1, 'pâte'],
  passata: [500, 'bouteille'], champignons: [230, 'boîte'], coco: [400, 'boîte'], curry: [40, 'pot'], nouilles: [250, 'paquet'],
  bouillon: [10, 'boîte'], farine: [1000, 'paquet'], tortillas: [8, 'paquet'], painmie: [20, 'paquet'], sucre: [1000, 'paquet'], cafe: [250, 'paquet'],
  saucisses: [400, 'barquette'], chorizo: [225, 'pièce'], porc: [500, 'barquette'], crevettes: [200, 'sachet'], feta: [200, 'bloc'], pesto: [190, 'pot'], quinoa: [500, 'paquet'], boulgour: [500, 'paquet'], patatedouce: [1000, 'sachet'], aubergine: [1, 'pièce'], haricotsverts: [1000, 'sachet'], haricotsrouges: [400, 'boîte'], patebrisee: [1, 'pâte'], lentillesvertes: [500, 'paquet'], baguette: [1, 'pièce'], moutarde: [200, 'pot'], chapelure: [250, 'paquet'], lasagnes: [500, 'boîte'], painburger: [4, 'paquet']
};

const AISLES = ['Fruits et légumes', 'Viandes et poissons', 'Crèmerie et œufs', 'Épicerie', 'Surgelés'];

/* needs : liste des appareils acceptés (au moins un) ; vide = aucun appareil requis */
const RECIPES = [
  { id: 'poulet-pdt',   name: 'Cuisses de poulet rôties et pommes de terre', time: 50, tags: ['protein', 'family', 'resto'], needs: ['four', 'airfryer'],
    ings: [['poulet', 200], ['pdt', 250], ['ail', 1], ['huile', 10], ['oignon', 0.5]] },
  { id: 'bolo-lentilles', name: 'Bolognaise aux lentilles corail', time: 32, tags: ['protein', 'light', 'family', 'mediterranean'], needs: [],
    ings: [['lentilles', 80], ['tomates', 150], ['oignon', 0.5], ['ail', 1], ['carotte', 40], ['huile', 5], ['pates', 100]] },
  { id: 'riz-poulet',   name: 'Riz sauté au poulet', time: 22, tags: ['protein', 'rapid', 'asia'], needs: [],
    ings: [['poulet', 150], ['riz', 80], ['petitspois', 60], ['oignon', 0.5], ['soja', 10], ['huile', 5], ['oeuf', 1]] },
  { id: 'spaghetti-oeuf', name: 'Spaghetti aux œufs et fromage râpé', time: 20, tags: ['rapid', 'family'], needs: [],
    ings: [['pates', 100], ['oeuf', 1], ['fromage', 20]] },
  { id: 'curry-pois',   name: 'Curry de pois chiches et tomates', time: 30, tags: ['light', 'asia'], needs: [],
    ings: [['pois', 100], ['tomates', 150], ['oignon', 0.5], ['ail', 1], ['carotte', 40], ['huile', 5], ['riz', 80]] },
  { id: 'cabillaud-courgette', name: 'Pavé de cabillaud, courgettes et riz', time: 25, tags: ['light', 'protein', 'mediterranean', 'rapid'], needs: ['four', 'airfryer'],
    ings: [['cabillaud', 150], ['courgette', 0.5], ['riz', 80], ['huile', 5]] },
  { id: 'sante-tofu',   name: 'Sauté de tofu aux légumes', time: 20, tags: ['light', 'asia', 'protein', 'rapid'], needs: [],
    ings: [['tofu', 120], ['poivron', 0.5], ['carotte', 40], ['soja', 10], ['riz', 80], ['huile', 5]] },
  { id: 'gratin-courgette', name: 'Gratin de courgettes au four', time: 40, tags: ['light', 'comfort', 'mediterranean'], needs: ['four'],
    ings: [['courgette', 1], ['oeuf', 1], ['fromage', 20], ['creme', 30]] },
  { id: 'pates-basilic', name: 'Pâtes au basilic et parmesan', time: 15, tags: ['rapid', 'mediterranean', 'light'], needs: [],
    ings: [['pates', 100], ['basilic', 10], ['fromage', 20], ['huile', 5]] },
  { id: 'bolo-boeuf',   name: 'Bolognaise classique', time: 35, tags: ['family', 'comfort', 'protein', 'resto'], needs: [],
    ings: [['boeuf', 130], ['tomates', 150], ['oignon', 0.5], ['ail', 1], ['pates', 100], ['huile', 5], ['fromage', 10]] },
  { id: 'poulet-creme', name: 'Poulet à la crème et petits pois', time: 30, tags: ['comfort', 'family', 'protein'], needs: [],
    ings: [['poulet', 150], ['creme', 30], ['petitspois', 60], ['riz', 80]] },
  { id: 'dal-epinards', name: 'Dal de lentilles corail aux épinards', time: 30, tags: ['protein', 'light', 'asia'], needs: [],
    ings: [['lentilles', 90], ['epinard', 150], ['tomates', 120], ['oignon', 0.5], ['ail', 1], ['riz', 80], ['huile', 5]] },
  { id: 'omelette-pdt', name: 'Omelette espagnole aux pommes de terre', time: 25, tags: ['rapid', 'family', 'comfort'], needs: ['plaque', 'four', 'airfryer'],
    ings: [['oeuf', 2], ['pdt', 200], ['oignon', 0.5], ['huile', 10]] },
  { id: 'pates-thon', name: 'Pâtes au thon et à la tomate', time: 20, tags: ['rapid', 'family'], needs: [],
    ings: [['pates', 100], ['thon', 60], ['tomates', 120], ['oignon', 0.5], ['ail', 1], ['huile', 5]] },
  { id: 'semoule-legumes', name: 'Semoule aux légumes du soleil', time: 25, tags: ['light', 'mediterranean', 'family'], needs: [],
    ings: [['semoule', 80], ['carotte', 60], ['courgette', 0.5], ['pois', 60], ['tomates', 100], ['oignon', 0.5], ['huile', 5]] },
  { id: 'poulet-citron', name: 'Poulet citronné au four', time: 45, tags: ['protein', 'family', 'resto'], needs: ['four', 'airfryer'],
    ings: [['poulet', 180], ['citron', 0.5], ['ail', 1], ['huile', 8], ['pdt', 200]] },
  { id: 'wok-cabillaud', name: 'Wok de cabillaud aux poivrons', time: 20, tags: ['asia', 'rapid', 'protein', 'light'], needs: [],
    ings: [['cabillaud', 150], ['poivron', 0.5], ['carotte', 40], ['soja', 10], ['riz', 80], ['huile', 5]] },
  { id: 'chili-haricots', name: 'Chili aux haricots blancs', time: 35, tags: ['protein', 'comfort', 'light'], needs: [],
    ings: [['feve', 120], ['tomates', 150], ['poivron', 0.5], ['oignon', 0.5], ['ail', 1], ['mais', 50], ['huile', 5], ['riz', 80]] },
  { id: 'poulet-yaourt', name: 'Poulet mariné au yaourt et concombre', time: 35, tags: ['protein', 'light', 'resto'], needs: ['four', 'airfryer', 'plaque'],
    ings: [['poulet', 180], ['yaourt', 0.5], ['concombre', 0.5], ['citron', 0.5], ['riz', 80]] },
  { id: 'risotto-petitspois', name: 'Risotto aux petits pois', time: 35, tags: ['comfort', 'mediterranean', 'family'], needs: [],
    ings: [['riz', 100], ['petitspois', 60], ['fromage', 20], ['oignon', 0.5], ['huile', 5]] },
  { id: 'midi-taboule', name: 'Taboulé de semoule au concombre', time: 15, meal: 'lunch', tags: ['rapid', 'light', 'mediterranean'], needs: [],
    ings: [['semoule', 70], ['concombre', 0.5], ['tomate', 0.5], ['citron', 0.25], ['olive', 20], ['huile', 5]] },
  { id: 'midi-salade-thon', name: 'Salade de thon, haricots et tomates', time: 10, meal: 'lunch', tags: ['rapid', 'light', 'protein'], needs: [],
    ings: [['thon', 70], ['feve', 80], ['tomate', 0.5], ['oignon', 0.25], ['huile', 5]] },
  { id: 'midi-riz-mais', name: 'Riz froid au maïs et au thon', time: 15, meal: 'lunch', tags: ['rapid', 'protein'], needs: [],
    ings: [['riz', 80], ['thon', 60], ['mais', 60], ['oignon', 0.25], ['huile', 5]] },
  { id: 'midi-soupe-lentilles', name: 'Soupe de lentilles corail', time: 25, meal: 'lunch', tags: ['light', 'comfort', 'asia'], needs: [],
    ings: [['lentilles', 60], ['carotte', 40], ['oignon', 0.5], ['pdt', 100], ['huile', 5]] },
  { id: 'midi-oeufs-epinards', name: 'Œufs brouillés aux épinards', time: 10, meal: 'lunch', tags: ['rapid', 'protein', 'light'], needs: ['plaque', 'micro'],
    ings: [['oeuf', 2], ['epinard', 120], ['fromage', 10], ['huile', 5]] },
  { id: 'midi-pates-jambon', name: 'Pâtes au jambon et petits pois', time: 20, meal: 'lunch', tags: ['rapid', 'family', 'protein'], needs: [],
    ings: [['pates', 90], ['jambon', 50], ['petitspois', 60], ['creme', 20]] },
  { id: 'pates-lardons', name: 'Pâtes aux lardons et à la crème', time: 20, tags: ['family', 'comfort', 'rapid'], needs: [],
    ings: [['pates', 100], ['lardons', 50], ['creme', 40], ['oignon', 0.25], ['fromage', 15]] },
  { id: 'gnocchi-tomate', name: 'Gnocchis poêlés, tomate et mozzarella', time: 20, tags: ['rapid', 'comfort', 'mediterranean'], needs: [],
    ings: [['gnocchi', 170], ['passata', 120], ['mozzarella', 60], ['ail', 1], ['huile', 5], ['basilic', 3]] },
  { id: 'pizza-maison', name: 'Pizza maison jambon et champignons', time: 30, tags: ['family', 'comfort'], needs: ['four'],
    ings: [['patepizza', 0.5], ['passata', 60], ['jambon', 40], ['champignons', 50], ['mozzarella', 60]] },
  { id: 'curry-coco-poulet', name: 'Curry de poulet au lait de coco', time: 30, tags: ['protein', 'asia', 'family'], needs: [],
    ings: [['poulet', 150], ['coco', 100], ['curry', 2], ['oignon', 0.5], ['ail', 1], ['riz', 80], ['huile', 5]] },
  { id: 'saumon-brocoli', name: 'Saumon au four, brocoli et riz', time: 25, tags: ['light', 'protein'], needs: ['four', 'airfryer'],
    ings: [['saumon', 125], ['brocoli', 150], ['riz', 70], ['citron', 0.25], ['huile', 5]] },
  { id: 'nouilles-legumes', name: "Nouilles sautées aux légumes et à l'œuf", time: 20, tags: ['rapid', 'light', 'asia'], needs: [],
    ings: [['nouilles', 80], ['carotte', 50], ['poivron', 0.5], ['oeuf', 1], ['soja', 15], ['huile', 5]] },
  { id: 'soupe-poireaux', name: 'Soupe poireaux et pommes de terre', time: 35, tags: ['light', 'comfort'], needs: ['plaque', 'mijoteuse', 'blender'],
    ings: [['poireau', 0.5], ['pdt', 150], ['bouillon', 0.5], ['creme', 20], ['beurre', 5]] },
  { id: 'wraps-dinde', name: 'Wraps de dinde et crudités', time: 15, tags: ['rapid', 'light', 'protein'], needs: [],
    ings: [['tortillas', 2], ['dinde', 100], ['salade', 0.15], ['tomate', 0.5], ['yaourt', 0.25], ['huile', 5]] },
  { id: 'gratin-pates-jambon', name: 'Gratin de pâtes au jambon', time: 35, tags: ['family', 'comfort'], needs: ['four'],
    ings: [['pates', 90], ['jambon', 50], ['lait', 150], ['farine', 10], ['beurre', 10], ['fromage', 25]] },
  { id: 'choufleur-pois', name: 'Chou-fleur rôti aux pois chiches', time: 35, tags: ['light', 'mediterranean'], needs: ['four', 'airfryer'],
    ings: [['choufleur', 0.25], ['pois', 100], ['curry', 2], ['huile', 10], ['riz', 60]] },
  { id: 'hachis-parmentier', name: 'Hachis parmentier', time: 50, tags: ['family', 'comfort', 'protein'], needs: ['four'],
    ings: [['boeuf', 110], ['pdt', 250], ['lait', 60], ['beurre', 10], ['oignon', 0.5], ['fromage', 15]] },
  { id: 'midi-croque', name: 'Croque-monsieur et salade', time: 15, meal: 'lunch', tags: ['rapid', 'family'], needs: ['four', 'airfryer', 'plaque'],
    ings: [['painmie', 2], ['jambon', 40], ['fromage', 20], ['beurre', 5], ['salade', 0.1]] },
  { id: 'chili-con-carne', name: "Chili con carne", time: 40, tags: ["family", "comfort", "protein"], needs: [],
    ings: [["boeuf", 100], ["haricotsrouges", 100], ["tomates", 120], ["oignon", 0.5], ["poivron", 0.5], ["riz", 70], ["huile", 5]] },
  { id: 'chili-sin-carne', name: "Chili sin carne aux haricots rouges", time: 35, tags: ["family", "light"], needs: [],
    ings: [["haricotsrouges", 150], ["mais", 60], ["tomates", 120], ["poivron", 0.5], ["oignon", 0.5], ["riz", 70], ["huile", 5]] },
  { id: 'quiche-lorraine', name: "Quiche lorraine", time: 45, tags: ["family", "comfort"], needs: ["four"],
    ings: [["patebrisee", 0.25], ["lardons", 40], ["oeuf", 1], ["creme", 40], ["lait", 40], ["fromage", 20], ["salade", 0.15]] },
  { id: 'quiche-legumes', name: "Quiche aux courgettes et poivrons", time: 45, tags: ["family", "light"], needs: ["four"],
    ings: [["patebrisee", 0.25], ["courgette", 0.4], ["poivron", 0.3], ["oeuf", 1], ["creme", 40], ["fromage", 20]] },
  { id: 'saucisses-lentilles', name: "Saucisses aux lentilles vertes", time: 40, tags: ["family", "comfort", "protein"], needs: [],
    ings: [["saucisses", 130], ["lentillesvertes", 70], ["carotte", 60], ["oignon", 0.5], ["bouillon", 0.5]] },
  { id: 'porc-moutarde', name: "Échine de porc à la moutarde", time: 30, tags: ["resto", "protein", "family"], needs: [],
    ings: [["porc", 130], ["creme", 40], ["moutarde", 10], ["pdt", 200], ["huile", 5]] },
  { id: 'porc-caramel', name: "Porc au caramel et riz", time: 30, tags: ["asia", "resto"], needs: [],
    ings: [["porc", 120], ["soja", 15], ["sucre", 10], ["oignon", 0.5], ["riz", 70], ["huile", 5]] },
  { id: 'crevettes-ail-riz', name: "Crevettes à l'ail et au citron, riz", time: 20, tags: ["rapid", "light", "protein"], needs: [],
    ings: [["crevettes", 120], ["ail", 1], ["citron", 0.25], ["riz", 70], ["huile", 10], ["basilic", 2]] },
  { id: 'paella-simple', name: "Paella simple au poulet et chorizo", time: 45, tags: ["resto", "mediterranean", "family"], needs: [],
    ings: [["riz", 80], ["poulet", 80], ["chorizo", 25], ["crevettes", 50], ["poivron", 0.3], ["petitspois", 40], ["tomates", 60], ["oignon", 0.3], ["bouillon", 0.5], ["huile", 5]] },
  { id: 'risotto-champignons', name: "Risotto aux champignons", time: 35, tags: ["comfort", "resto"], needs: [],
    ings: [["riz", 80], ["champignons", 80], ["oignon", 0.3], ["bouillon", 0.5], ["fromage", 20], ["beurre", 10]] },
  { id: 'gratin-dauphinois', name: "Gratin dauphinois et salade", time: 60, tags: ["comfort", "family"], needs: ["four"],
    ings: [["pdt", 250], ["lait", 100], ["creme", 40], ["ail", 0.5], ["fromage", 15], ["salade", 0.15]] },
  { id: 'aubergines-parmigiana', name: "Aubergines à la parmesane", time: 50, tags: ["mediterranean", "comfort"], needs: ["four"],
    ings: [["aubergine", 0.5], ["passata", 120], ["mozzarella", 60], ["fromage", 15], ["huile", 10], ["basilic", 2]] },
  { id: 'ratatouille', name: "Ratatouille et riz", time: 45, tags: ["light", "mediterranean"], needs: [],
    ings: [["aubergine", 0.3], ["courgette", 0.4], ["poivron", 0.4], ["tomate", 1], ["oignon", 0.3], ["ail", 1], ["huile", 10], ["riz", 60]] },
  { id: 'curry-patate-douce', name: "Curry de patate douce et pois chiches", time: 35, tags: ["light", "asia"], needs: [],
    ings: [["patatedouce", 150], ["pois", 80], ["coco", 80], ["curry", 2], ["oignon", 0.3], ["riz", 60], ["huile", 5]] },
  { id: 'bowl-quinoa-feta', name: "Bowl de quinoa, pois chiches et feta", time: 25, tags: ["light", "mediterranean"], needs: [],
    ings: [["quinoa", 70], ["pois", 80], ["carotte", 50], ["concombre", 0.3], ["feta", 40], ["citron", 0.25], ["huile", 10]] },
  { id: 'boulgour-feta', name: "Boulgour aux légumes du soleil et feta", time: 25, tags: ["light", "mediterranean"], needs: [],
    ings: [["boulgour", 70], ["courgette", 0.4], ["poivron", 0.3], ["tomate", 0.5], ["feta", 40], ["huile", 10]] },
  { id: 'pates-pesto-haricots', name: "Pâtes au pesto, haricots verts et pommes de terre", time: 25, tags: ["rapid", "mediterranean", "family"], needs: [],
    ings: [["pates", 90], ["pesto", 30], ["haricotsverts", 80], ["pdt", 80]] },
  { id: 'pates-saumon', name: "Pâtes au saumon et à la crème", time: 20, tags: ["rapid", "resto", "protein"], needs: [],
    ings: [["pates", 90], ["saumon", 80], ["creme", 40], ["citron", 0.2]] },
  { id: 'lasagnes-bolo', name: "Lasagnes à la bolognaise", time: 70, tags: ["family", "comfort"], needs: ["four"],
    ings: [["lasagnes", 70], ["boeuf", 90], ["passata", 120], ["oignon", 0.3], ["lait", 120], ["beurre", 10], ["farine", 10], ["fromage", 25]] },
  { id: 'omelette-champignons', name: "Omelette aux champignons et salade", time: 15, tags: ["rapid", "light"], needs: [],
    ings: [["oeuf", 2], ["champignons", 60], ["fromage", 15], ["beurre", 5], ["salade", 0.15]] },
  { id: 'tartines-tomate-mozza', name: "Tartines gratinées tomate et mozzarella", time: 15, tags: ["rapid", "family"], needs: ["four", "airfryer"],
    ings: [["baguette", 0.3], ["tomate", 1], ["mozzarella", 60], ["huile", 5], ["basilic", 2], ["salade", 0.15]] },
  { id: 'soupe-legumes', name: "Soupe de légumes maison", time: 40, tags: ["light", "comfort"], needs: ["plaque", "mijoteuse", "blender"],
    ings: [["carotte", 100], ["pdt", 100], ["poireau", 0.3], ["courgette", 0.3], ["bouillon", 0.5], ["baguette", 0.2]] },
  { id: 'veloute-carotte-coco', name: "Velouté de carottes au lait de coco", time: 30, tags: ["light", "asia"], needs: ["blender"],
    ings: [["carotte", 200], ["coco", 60], ["oignon", 0.3], ["bouillon", 0.5], ["curry", 1], ["baguette", 0.2]] },
  { id: 'poulet-frites-airfryer', name: "Pilons de poulet et frites maison à l'air fryer", time: 40, tags: ["family", "comfort", "protein"], needs: ["airfryer", "four"],
    ings: [["poulet", 200], ["pdt", 250], ["huile", 10], ["salade", 0.15]] },
  { id: 'nuggets-maison', name: "Nuggets de poulet maison et frites", time: 35, tags: ["family", "comfort"], needs: ["airfryer", "four"],
    ings: [["poulet", 140], ["oeuf", 0.5], ["chapelure", 30], ["farine", 10], ["pdt", 200], ["huile", 10]] },
  { id: 'fish-and-chips', name: "Poisson pané et frites", time: 35, tags: ["family", "protein"], needs: ["airfryer", "four"],
    ings: [["cabillaud", 130], ["chapelure", 25], ["oeuf", 0.5], ["farine", 10], ["pdt", 220], ["citron", 0.25], ["huile", 10]] },
  { id: 'pates-sardines', name: "Pâtes aux sardines, citron et ail", time: 15, tags: ["rapid", "mediterranean"], needs: [],
    ings: [["pates", 90], ["sardines", 60], ["ail", 1], ["citron", 0.25], ["huile", 10]] },
  { id: 'lentilles-carottes', name: "Lentilles vertes aux carottes", time: 40, tags: ["light", "comfort"], needs: [],
    ings: [["lentillesvertes", 80], ["carotte", 80], ["oignon", 0.3], ["bouillon", 0.5], ["huile", 5]] },
  { id: 'fajitas-poulet', name: "Fajitas au poulet et poivrons", time: 25, tags: ["family", "rapid"], needs: [],
    ings: [["tortillas", 2], ["poulet", 120], ["poivron", 0.5], ["oignon", 0.3], ["yaourt", 0.25], ["huile", 5]] },
  { id: 'burger-maison', name: "Burger maison et potatoes", time: 30, tags: ["family", "comfort"], needs: ["airfryer", "four"],
    ings: [["painburger", 1], ["boeuf", 120], ["fromage", 20], ["salade", 0.1], ["tomate", 0.5], ["pdt", 200], ["huile", 10]] },
  { id: 'gratin-savoyard', name: "Gratin savoyard aux lardons", time: 50, tags: ["comfort", "family"], needs: ["four"],
    ings: [["pdt", 250], ["lardons", 50], ["oignon", 0.3], ["creme", 40], ["fromage", 30]] },
  { id: 'saute-porc-carottes', name: "Sauté de porc aux carottes", time: 50, tags: ["family", "comfort", "protein"], needs: [],
    ings: [["porc", 130], ["carotte", 120], ["oignon", 0.3], ["bouillon", 0.5], ["pdt", 150], ["huile", 5]] },
  { id: 'poulet-teriyaki', name: "Poulet teriyaki, riz et brocoli", time: 25, tags: ["asia", "family", "protein"], needs: [],
    ings: [["poulet", 130], ["soja", 20], ["sucre", 8], ["riz", 70], ["brocoli", 100], ["huile", 5]] },
  { id: 'wok-crevettes', name: "Wok de nouilles aux crevettes", time: 20, tags: ["asia", "rapid", "light"], needs: [],
    ings: [["crevettes", 100], ["nouilles", 80], ["poivron", 0.4], ["carotte", 50], ["soja", 15], ["huile", 5]] },
  { id: 'curry-tofu-coco', name: "Curry de tofu au lait de coco et épinards", time: 25, tags: ["asia", "light"], needs: [],
    ings: [["tofu", 100], ["coco", 80], ["curry", 2], ["epinard", 80], ["riz", 60], ["huile", 5]] },
  { id: 'gnocchi-pesto', name: "Gnocchis au pesto et tomates", time: 15, tags: ["rapid", "mediterranean"], needs: [],
    ings: [["gnocchi", 170], ["pesto", 30], ["tomate", 1], ["fromage", 10]] },
  { id: 'salade-nicoise', name: "Salade niçoise", time: 25, tags: ["light", "mediterranean", "protein"], needs: [],
    ings: [["thon", 70], ["oeuf", 1], ["pdt", 100], ["haricotsverts", 80], ["tomate", 1], ["olive", 20], ["salade", 0.2], ["huile", 10]] },
  { id: 'crepes-jambon-fromage', name: "Crêpes jambon et fromage", time: 30, tags: ["family", "comfort"], needs: [],
    ings: [["farine", 50], ["oeuf", 0.5], ["lait", 100], ["jambon", 40], ["fromage", 30], ["beurre", 5]] },
  { id: 'pizza-vege', name: "Pizza végétarienne", time: 30, tags: ["family", "mediterranean"], needs: ["four"],
    ings: [["patepizza", 0.5], ["passata", 60], ["poivron", 0.3], ["champignons", 40], ["mozzarella", 60], ["olive", 15]] },
  { id: 'couscous-poulet', name: "Couscous au poulet et légumes", time: 50, tags: ["family", "mediterranean", "protein"], needs: [],
    ings: [["semoule", 70], ["poulet", 130], ["carotte", 80], ["courgette", 0.4], ["pois", 60], ["oignon", 0.3], ["bouillon", 0.5], ["huile", 5]] },
  { id: 'gratin-choufleur', name: "Gratin de chou-fleur", time: 40, tags: ["comfort", "light"], needs: ["four"],
    ings: [["choufleur", 0.3], ["lait", 120], ["beurre", 10], ["farine", 10], ["fromage", 25]] },
  { id: 'saumon-papillote', name: "Saumon en papillote, courgettes et pommes de terre", time: 30, tags: ["light", "protein"], needs: ["four"],
    ings: [["saumon", 120], ["courgette", 0.4], ["citron", 0.25], ["pdt", 150], ["huile", 5]] },
  { id: 'steak-haricots', name: "Steak haché, haricots verts et purée", time: 20, tags: ["rapid", "family", "protein"], needs: [],
    ings: [["boeuf", 120], ["haricotsverts", 120], ["pdt", 150], ["lait", 40], ["beurre", 10]] },
  { id: 'shakshuka', name: "Œufs à la tomate et aux poivrons", time: 25, tags: ["mediterranean", "light"], needs: [],
    ings: [["oeuf", 2], ["tomates", 150], ["poivron", 0.5], ["oignon", 0.3], ["ail", 1], ["huile", 5], ["baguette", 0.25]] },
  { id: 'hachis-patate-douce', name: "Parmentier de patate douce et lentilles", time: 50, tags: ["comfort", "light"], needs: ["four"],
    ings: [["patatedouce", 200], ["lentilles", 60], ["tomates", 80], ["oignon", 0.3], ["beurre", 10], ["fromage", 15]] },
  { id: 'riz-cantonais', name: "Riz cantonais", time: 20, tags: ["asia", "rapid", "family"], needs: [],
    ings: [["riz", 80], ["jambon", 40], ["oeuf", 1], ["petitspois", 60], ["soja", 10], ["huile", 5]] },
  { id: 'poulet-basquaise', name: "Poulet basquaise et riz", time: 45, tags: ["family", "mediterranean", "protein"], needs: [],
    ings: [["poulet", 150], ["poivron", 0.6], ["tomates", 120], ["oignon", 0.3], ["ail", 1], ["riz", 70], ["huile", 5]] },
  { id: 'midi-salade-quinoa', name: "Salade de quinoa, concombre et feta", time: 20, meal: 'lunch', tags: ["light", "mediterranean"], needs: [],
    ings: [["quinoa", 60], ["concombre", 0.3], ["tomate", 0.5], ["feta", 30], ["citron", 0.2], ["huile", 5]] },
  { id: 'midi-wrap-thon', name: "Wrap au thon et crudités", time: 10, meal: 'lunch', tags: ["rapid", "light"], needs: [],
    ings: [["tortillas", 1], ["thon", 60], ["salade", 0.1], ["tomate", 0.5], ["yaourt", 0.25]] },
  { id: 'midi-salade-pates', name: "Salade de pâtes, tomates et mozzarella", time: 20, meal: 'lunch', tags: ["rapid", "mediterranean"], needs: [],
    ings: [["pates", 70], ["tomate", 1], ["mozzarella", 50], ["pesto", 20]] },
  { id: 'midi-omelette-fromage', name: "Omelette au fromage et salade", time: 10, meal: 'lunch', tags: ["rapid", "light"], needs: [],
    ings: [["oeuf", 2], ["fromage", 20], ["beurre", 5], ["salade", 0.15]] },
  { id: 'midi-bowl-boulgour', name: "Bowl de boulgour, pois chiches et carottes", time: 20, meal: 'lunch', tags: ["light", "mediterranean"], needs: [],
    ings: [["boulgour", 60], ["pois", 60], ["carotte", 50], ["concombre", 0.3], ["citron", 0.2], ["huile", 5]] },
  { id: 'midi-croque-legumes', name: "Tartine chaude de légumes et feta", time: 15, meal: 'lunch', tags: ["rapid", "light"], needs: ["four", "airfryer", "plaque"],
    ings: [["baguette", 0.25], ["courgette", 0.3], ["tomate", 0.5], ["feta", 30], ["huile", 5]] }
];

/* Étapes de préparation (rédigées pour ce projet) */
const RECIPE_STEPS = {
 "poulet-pdt": [
  "Préchauffez le four à 200 °C (ou l'air fryer à 180 °C).",
  "Épluchez les pommes de terre et coupez-les en quartiers. Émincez l'ail et l'oignon.",
  "Mélangez les pommes de terre avec l'huile, l'ail et l'oignon, salez et poivrez.",
  "Posez les cuisses de poulet sur la grille, les pommes de terre autour.",
  "Enfournez ou lancez l'air fryer pendant environ 40 minutes, en retournant les morceaux à mi-cuisson.",
  "Vérifiez que la viande est bien cuite à cœur (le jus doit être clair) avant de servir."
 ],
 "bolo-lentilles": [
  "Rincez les lentilles corail à l'eau froide.",
  "Faites revenir l'oignon, l'ail et la carotte râpée dans l'huile pendant 5 minutes.",
  "Ajoutez les lentilles et les tomates pelées, puis 300 ml d'eau.",
  "Laissez mijoter à feu doux 20 minutes en remuant de temps en temps.",
  "Pendant ce temps, faites cuire les pâtes dans une grande casserole d'eau salée.",
  "Égouttez les pâtes et servez-les avec la sauce."
 ],
 "riz-poulet": [
  "Rincez le riz et faites-le cuire à l'eau bouillante salée, environ 12 minutes.",
  "Coupez le poulet en petits morceaux et l'oignon en fines lamelles.",
  "Faites revenir le poulet dans l'huile à feu vif jusqu'à ce qu'il soit doré.",
  "Ajoutez l'oignon, les petits pois et la sauce soja, puis faites sauter 3 minutes.",
  "Battez l'œuf, versez-le dans la poêle et mélangez jusqu'à ce qu'il soit cuit.",
  "Ajoutez le riz égoutté, mélangez et servez chaud."
 ],
 "spaghetti-oeuf": [
  "Faites cuire les pâtes dans une grande casserole d'eau salée.",
  "Pendant ce temps, battez l'œuf avec le fromage râpé et une pincée de poivre.",
  "Égouttez les pâtes en gardant une louche d'eau de cuisson.",
  "Hors du feu, mélangez les pâtes avec le mélange œuf-fromage en ajoutant un peu d'eau de cuisson pour une texture crémeuse.",
  "Servez aussitôt, le fromage doit encore être fondant."
 ],
 "curry-pois": [
  "Faites revenir l'oignon et l'ail dans l'huile pendant 5 minutes.",
  "Ajoutez la carotte coupée en dés et faites revenir 3 minutes.",
  "Versez les tomates pelées et les pois chiches égouttés, puis 150 ml d'eau.",
  "Ajoutez les épices de votre choix (curry, cumin, paprika) et laissez mijoter 20 minutes.",
  "Faites cuire le riz pendant ce temps, puis servez le curry sur le riz."
 ],
 "cabillaud-courgette": [
  "Préchauffez le four à 200 °C ou l'air fryer à 180 °C.",
  "Coupez les courgettes en rondelles et disposez-les sur une plaque huilée.",
  "Posez les pavés de cabillaud dessus, huilez légèrement et salez.",
  "Enfournez ou lancez l'air fryer 12 à 15 minutes, jusqu'à ce que le poisson se détache facilement.",
  "Faites cuire le riz à l'eau bouillante salée pendant ce temps et servez."
 ],
 "sante-tofu": [
  "Coupez le tofu en cubes et épongez-le avec du papier absorbant.",
  "Faites dorer le tofu dans l'huile à feu moyen-vif, 5 à 7 minutes.",
  "Ajoutez le poivron et la carotte en fines lamelles, puis faites sauter 4 minutes.",
  "Ajoutez la sauce soja et mélangez 1 minute.",
  "Servez avec le riz cuit à part."
 ],
 "gratin-courgette": [
  "Préchauffez le four à 180 °C.",
  "Coupez les courgettes en fines rondelles.",
  "Mélangez les œufs, la crème, la moitié du fromage et une pincée de sel.",
  "Disposez les courgettes dans un plat graissé, versez l'appareil, puis saupoudrez du reste de fromage.",
  "Enfournez 30 à 35 minutes, jusqu'à ce que le dessus soit doré."
 ],
 "pates-basilic": [
  "Faites cuire les pâtes dans l'eau bouillante salée.",
  "Ciselez le basilic et râpez le parmesan.",
  "Égouttez les pâtes en gardant un peu d'eau de cuisson.",
  "Mélangez avec l'huile, le parmesan et le basilic, en ajoutant un peu d'eau de cuisson si besoin.",
  "Servez tout de suite."
 ],
 "bolo-boeuf": [
  "Faites revenir l'oignon et l'ail dans l'huile.",
  "Ajoutez la viande hachée et faites-la dorer en l'émiettant.",
  "Versez les tomates pelées, salez, poivrez et laissez mijoter 20 minutes.",
  "Pendant ce temps, faites cuire les pâtes.",
  "Servez la sauce sur les pâtes, avec un peu de fromage râpé."
 ],
 "poulet-creme": [
  "Coupez le poulet en morceaux et faites-le dorer dans une poêle à feu moyen-vif.",
  "Ajoutez les petits pois surgelés et le riz cuit à part (ou faites-le cuire avec le poulet).",
  "Versez la crème fraîche, salez, poivrez et laissez réduire 5 minutes.",
  "Servez chaud."
 ],
 "dal-epinards": [
  "Rincez les lentilles corail.",
  "Faites revenir l'oignon et l'ail dans l'huile, puis ajoutez les tomates.",
  "Ajoutez les lentilles et 400 ml d'eau, puis laissez mijoter 20 minutes.",
  "Incorporez les épinards surgelés décongelés et laissez-les cuire 3 minutes.",
  "Servez avec le riz cuit à part."
 ],
 "omelette-pdt": [
  "Faites cuire les pommes de terre épluchées et coupées en rondelles à la vapeur ou à l'eau bouillante, 10 minutes.",
  "Faites revenir l'oignon émincé dans l'huile.",
  "Battez les œufs, salez et ajoutez les pommes de terre et l'oignon.",
  "Versez dans une poêle antiadhésive à feu moyen et laissez prendre 5 minutes.",
  "Retournez l'omelette à l'aide d'une assiette, puis faites cuire 3 minutes de l'autre côté."
 ],
 "pates-thon": [
  "Faites cuire les pâtes dans l'eau bouillante salée.",
  "Faites revenir l'oignon et l'ail dans l'huile, puis ajoutez les tomates fraîches coupées en dés.",
  "Laissez réduire 8 minutes à feu moyen.",
  "Égouttez le thon et ajoutez-le à la sauce 2 minutes.",
  "Mélangez avec les pâtes égouttées et servez."
 ],
 "semoule-legumes": [
  "Faites chauffer 250 ml d'eau salée et versez-la sur la semoule, couvrez et laissez gonfler 5 minutes.",
  "Coupez la carotte et la courgette en morceaux, faites-les revenir dans l'huile 5 minutes.",
  "Ajoutez l'oignon, les tomates et les pois chiches, puis laissez mijoter 10 minutes.",
  "Égrenez la semoule à la fourchette et disposez les légumes dessus."
 ],
 "poulet-citron": [
  "Préchauffez le four à 200 °C ou l'air fryer à 180 °C.",
  "Mélangez l'huile, le jus de citron, l'ail écrasé, du sel et du poivre.",
  "Badigeonnez le poulet avec cette marinade, puis disposez-le avec les pommes de terre coupées en quartiers.",
  "Enfournez ou lancez l'air fryer environ 40 minutes en retournant à mi-cuisson.",
  "Vérifiez la cuisson à cœur avant de servir."
 ],
 "wok-cabillaud": [
  "Coupez le cabillaud en gros cubes et les poivrons et carottes en fines lamelles.",
  "Faites cuire le riz à l'eau bouillante salée.",
  "Faites chauffer l'huile dans une poêle ou un wok à feu vif, puis faites sauter les légumes 3 minutes.",
  "Ajoutez le poisson et la sauce soja, puis faites cuire 3 à 4 minutes sans trop remuer.",
  "Servez sur le riz."
 ],
 "chili-haricots": [
  "Faites revenir l'oignon, l'ail et le poivron dans l'huile.",
  "Ajoutez les tomates pelées, les haricots blancs égouttés et le maïs.",
  "Assaisonnez avec du paprika, du cumin et du sel, puis laissez mijoter 20 minutes.",
  "Faites cuire le riz à part et servez le chili dessus."
 ],
 "poulet-yaourt": [
  "Mélangez le yaourt, le jus de citron et le concombre râpé avec une pincée de sel.",
  "Ajoutez le poulet coupé en morceaux et laissez mariner au moins 20 minutes.",
  "Faites cuire le poulet à l'air fryer à 180 °C pendant 15 minutes, ou à la poêle 10 minutes à feu moyen.",
  "Faites cuire le riz à part et servez le poulet avec la sauce au concombre."
 ],
 "risotto-petitspois": [
  "Faites chauffer 700 ml d'eau ou de bouillon léger.",
  "Faites revenir l'oignon dans l'huile, puis ajoutez le riz et faites-le nacrer 2 minutes.",
  "Ajoutez une louche de liquide chaud et remuez jusqu'à absorption, puis recommencez pendant environ 18 minutes.",
  "Ajoutez les petits pois 5 minutes avant la fin.",
  "Hors du feu, incorporez le fromage râpé et servez."
 ],
 "midi-taboule": [
  "Versez 150 ml d'eau bouillante sur la semoule, couvrez et laissez gonfler 5 minutes.",
  "Coupez le concombre et la tomate en petits dés.",
  "Égrenez la semoule à la fourchette.",
  "Mélangez avec les légumes, les olives, le jus de citron et l'huile.",
  "Servez frais."
 ],
 "midi-salade-thon": [
  "Égouttez le thon et les haricots blancs.",
  "Coupez la tomate en morceaux et émincez l'oignon très finement.",
  "Mélangez le tout dans un saladier avec l'huile et une pincée de sel.",
  "Servez froid ou à température ambiante."
 ],
 "midi-riz-mais": [
  "Faites cuire le riz à l'eau bouillante salée, puis rincez-le à l'eau froide.",
  "Égouttez le thon et le maïs.",
  "Mélangez le riz refroidi avec le thon, le maïs, l'oignon émincé et l'huile.",
  "Assaisonnez et servez frais."
 ],
 "midi-soupe-lentilles": [
  "Rincez les lentilles corail.",
  "Faites revenir l'oignon dans l'huile, puis ajoutez la carotte et la pomme de terre coupées en dés.",
  "Ajoutez les lentilles et 1 litre d'eau, puis laissez cuire 20 minutes.",
  "Mixez si vous voulez une soupe lisse, salez et poivrez."
 ],
 "midi-oeufs-epinards": [
  "Faites décongeler les épinards à la poêle à feu doux, en les remuant 3 minutes.",
  "Battez les œufs avec le fromage râpé et une pincée de sel.",
  "Versez les œufs sur les épinards et remuez doucement jusqu'à ce qu'ils soient juste pris.",
  "Servez aussitôt."
 ],
 "midi-pates-jambon": [
  "Faites cuire les pâtes dans l'eau bouillante salée, en ajoutant les petits pois les 4 dernières minutes.",
  "Coupez le jambon en lanières.",
  "Égouttez les pâtes et petits pois, puis remettez-les dans la casserole hors du feu.",
  "Ajoutez la crème et le jambon, mélangez et servez."
 ],
 "pates-lardons": [
   "Faites cuire les pâtes dans une grande casserole d'eau bouillante salée.",
   "Pendant ce temps, faites dorer les lardons et l'oignon émincé dans une poêle, sans matière grasse, 6 minutes.",
   "Ajoutez la crème et laissez frémir 2 minutes.",
   "Égouttez les pâtes, mélangez-les à la sauce et servez avec le fromage râpé."
 ],
 "gnocchi-tomate": [
   "Faites dorer les gnocchis dans l'huile chaude, 6 à 8 minutes, en remuant.",
   "Ajoutez l'ail haché et le coulis de tomate, puis laissez mijoter 5 minutes.",
   "Déposez la mozzarella en morceaux, couvrez 2 minutes pour la faire fondre.",
   "Parsemez de basilic et servez."
 ],
 "pizza-maison": [
   "Préchauffez le four à 230 °C.",
   "Déroulez la pâte sur la plaque et étalez le coulis de tomate.",
   "Ajoutez le jambon en morceaux, les champignons égouttés et la mozzarella.",
   "Enfournez 12 à 15 minutes, jusqu'à ce que la pâte soit dorée."
 ],
 "curry-coco-poulet": [
   "Lancez la cuisson du riz.",
   "Faites revenir l'oignon et l'ail dans l'huile, puis ajoutez le poulet coupé en morceaux et faites-le dorer 6 minutes.",
   "Saupoudrez de curry, mélangez 1 minute, puis versez le lait de coco.",
   "Laissez mijoter 15 minutes à feu doux et servez avec le riz."
 ],
 "saumon-brocoli": [
   "Préchauffez le four à 200 °C ou l'air fryer à 180 °C, et lancez la cuisson du riz.",
   "Déposez le saumon et les bouquets de brocoli sur la plaque, arrosez d'huile, salez et poivrez.",
   "Enfournez 15 minutes environ.",
   "Servez avec le riz et un filet de jus de citron."
 ],
 "nouilles-legumes": [
   "Faites cuire les nouilles selon le paquet, puis égouttez-les.",
   "Faites sauter la carotte en bâtonnets et le poivron émincé dans l'huile, 4 minutes, à feu vif.",
   "Poussez les légumes sur le côté, cassez les œufs et brouillez-les.",
   "Ajoutez les nouilles et la sauce soja, mélangez 2 minutes et servez."
 ],
 "soupe-poireaux": [
   "Lavez et émincez les poireaux, épluchez et coupez les pommes de terre en dés.",
   "Faites fondre les poireaux dans le beurre 5 minutes.",
   "Ajoutez les pommes de terre, le bouillon et de l'eau à hauteur, puis laissez cuire 25 minutes.",
   "Mixez avec la crème, rectifiez l'assaisonnement et servez chaud."
 ],
 "wraps-dinde": [
   "Faites dorer les émincés de dinde dans l'huile, 6 à 8 minutes, salez et poivrez.",
   "Lavez la salade et coupez la tomate en dés.",
   "Tiédissez les tortillas 20 secondes à la poêle.",
   "Garnissez de dinde, de crudités et d'une cuillère de yaourt, puis roulez."
 ],
 "gratin-pates-jambon": [
   "Préchauffez le four à 200 °C et faites cuire les pâtes 2 minutes de moins que le paquet.",
   "Préparez une béchamel : faites fondre le beurre, ajoutez la farine, puis le lait petit à petit en fouettant jusqu'à épaississement.",
   "Mélangez les pâtes, le jambon en dés et la béchamel dans un plat.",
   "Couvrez de fromage râpé et enfournez 15 minutes."
 ],
 "choufleur-pois": [
   "Préchauffez le four à 210 °C ou l'air fryer à 190 °C, et lancez la cuisson du riz.",
   "Détaillez le chou-fleur en petits bouquets, égouttez les pois chiches.",
   "Mélangez-les avec l'huile, le curry et une pincée de sel.",
   "Faites rôtir 25 minutes en remuant à mi-cuisson et servez avec le riz."
 ],
 "hachis-parmentier": [
   "Faites cuire les pommes de terre épluchées 20 minutes dans l'eau salée, puis écrasez-les avec le lait et le beurre.",
   "Faites revenir l'oignon et la viande hachée 8 minutes, salez et poivrez.",
   "Préchauffez le four à 200 °C. Étalez la viande dans un plat, couvrez de purée et de fromage.",
   "Enfournez 20 minutes, jusqu'à ce que le dessus soit doré."
 ],
 "midi-croque": [
   "Beurrez légèrement les tranches de pain de mie.",
   "Garnissez de jambon et de fromage, puis refermez.",
   "Faites dorer 8 minutes au four à 200 °C, à l'air fryer ou à la poêle en retournant.",
   "Servez avec un peu de salade."
 ],
 "chili-con-carne": ["Lancez la cuisson du riz.", "Faites revenir l'oignon et le poivron émincés dans l'huile 5 minutes, puis ajoutez la viande et faites-la dorer.", "Ajoutez les tomates pelées et les haricots rouges égouttés, salez, poivrez, épicez à votre goût.", "Laissez mijoter 25 minutes à feu doux en remuant de temps en temps.", "Servez avec le riz."],
 "chili-sin-carne": ["Lancez la cuisson du riz.", "Faites revenir l'oignon et le poivron dans l'huile 5 minutes.", "Ajoutez les tomates, les haricots rouges et le maïs égouttés, puis épicez à votre goût.", "Laissez mijoter 20 minutes à feu doux.", "Servez avec le riz."],
 "quiche-lorraine": ["Préchauffez le four à 200 °C et déroulez la pâte dans un moule.", "Faites dorer les lardons à la poêle 5 minutes, sans matière grasse.", "Battez les œufs avec la crème et le lait, salez peu et poivrez.", "Répartissez les lardons et le fromage sur la pâte, versez l'appareil.", "Enfournez 30 minutes et servez avec la salade."],
 "quiche-legumes": ["Préchauffez le four à 200 °C et déroulez la pâte dans un moule.", "Coupez la courgette et le poivron en petits dés et faites-les revenir 8 minutes.", "Battez les œufs avec la crème, salez et poivrez.", "Répartissez les légumes et le fromage sur la pâte, versez l'appareil.", "Enfournez 30 minutes."],
 "saucisses-lentilles": ["Rincez les lentilles. Coupez la carotte en rondelles et émincez l'oignon.", "Faites dorer les saucisses dans une cocotte 5 minutes, puis réservez-les.", "Faites revenir l'oignon et la carotte 3 minutes dans la même cocotte.", "Ajoutez les lentilles, le bouillon et de l'eau à hauteur, remettez les saucisses.", "Laissez cuire 30 minutes à feu doux, à couvert."],
 "porc-moutarde": ["Faites cuire les pommes de terre coupées en morceaux 20 minutes dans l'eau salée.", "Faites dorer le porc dans l'huile 5 minutes de chaque côté.", "Ajoutez la crème et la moutarde, mélangez et laissez frémir 3 minutes.", "Servez avec les pommes de terre et la sauce."],
 "porc-caramel": ["Lancez la cuisson du riz et coupez le porc en cubes.", "Faites dorer le porc et l'oignon émincé dans l'huile 6 minutes.", "Ajoutez le sucre, laissez caraméliser 2 minutes, puis versez la sauce soja et un peu d'eau.", "Laissez réduire 10 minutes jusqu'à ce que la sauce nappe la viande.", "Servez avec le riz."],
 "crevettes-ail-riz": ["Lancez la cuisson du riz.", "Faites chauffer l'huile avec l'ail haché 1 minute.", "Ajoutez les crevettes et faites-les sauter 4 minutes.", "Arrosez de jus de citron, parsemez de basilic et servez avec le riz."],
 "paella-simple": ["Faites dorer le poulet en morceaux et le chorizo en rondelles dans l'huile 6 minutes.", "Ajoutez l'oignon et le poivron émincés, puis les tomates.", "Versez le riz, mélangez, puis ajoutez le bouillon et deux fois le volume du riz en eau.", "Laissez cuire 18 minutes sans remuer, en ajoutant les crevettes et les petits pois à mi-cuisson.", "Couvrez et laissez reposer 5 minutes avant de servir."],
 "risotto-champignons": ["Préparez 300 ml de bouillon chaud par personne.", "Faites revenir l'oignon haché dans le beurre, puis ajoutez le riz et remuez 2 minutes.", "Versez le bouillon louche par louche en remuant, pendant 18 minutes.", "Ajoutez les champignons égouttés 5 minutes avant la fin.", "Hors du feu, incorporez le fromage et servez aussitôt."],
 "gratin-dauphinois": ["Préchauffez le four à 180 °C et frottez un plat avec l'ail.", "Épluchez les pommes de terre et coupez-les en fines rondelles.", "Disposez-les dans le plat, salez, poivrez, puis versez le lait et la crème mélangés.", "Parsemez de fromage et enfournez 50 minutes.", "Servez avec la salade."],
 "aubergines-parmigiana": ["Préchauffez le four à 200 °C. Coupez l'aubergine en tranches.", "Badigeonnez-les d'huile et faites-les dorer 15 minutes au four.", "Alternez dans un plat aubergines, coulis de tomate, mozzarella et basilic.", "Terminez par le fromage râpé et enfournez 25 minutes."],
 "ratatouille": ["Coupez tous les légumes en dés.", "Faites revenir l'oignon et l'ail dans l'huile, puis ajoutez l'aubergine et le poivron 10 minutes.", "Ajoutez la courgette et les tomates, salez, poivrez.", "Laissez mijoter 25 minutes à couvert, en remuant de temps en temps.", "Servez avec le riz."],
 "curry-patate-douce": ["Lancez la cuisson du riz. Épluchez la patate douce et coupez-la en cubes.", "Faites revenir l'oignon dans l'huile, ajoutez le curry et mélangez 1 minute.", "Ajoutez la patate douce, les pois chiches et le lait de coco.", "Laissez mijoter 20 minutes, jusqu'à ce que la patate douce soit tendre.", "Servez avec le riz."],
 "bowl-quinoa-feta": ["Faites cuire le quinoa 12 minutes dans l'eau salée, puis égouttez-le.", "Râpez la carotte et coupez le concombre en dés.", "Mélangez l'huile et le jus de citron pour la sauce.", "Disposez quinoa, pois chiches, légumes et feta émiettée dans les bols, arrosez de sauce."],
 "boulgour-feta": ["Faites cuire le boulgour 10 minutes dans l'eau salée.", "Faites revenir la courgette et le poivron en dés dans l'huile 8 minutes.", "Ajoutez la tomate en dés et laissez cuire 2 minutes.", "Mélangez avec le boulgour et parsemez de feta."],
 "pates-pesto-haricots": ["Coupez les pommes de terre en petits cubes.", "Faites cuire les pâtes avec les pommes de terre dans l'eau salée, et ajoutez les haricots verts 6 minutes avant la fin.", "Égouttez en gardant un peu d'eau de cuisson.", "Mélangez avec le pesto et un peu d'eau de cuisson, puis servez."],
 "pates-saumon": ["Faites cuire les pâtes dans l'eau bouillante salée.", "Coupez le saumon en cubes et faites-le cuire 4 minutes dans une poêle.", "Ajoutez la crème et le jus de citron, laissez frémir 2 minutes.", "Mélangez avec les pâtes égouttées et servez."],
 "lasagnes-bolo": ["Faites revenir l'oignon et la viande 8 minutes, ajoutez le coulis de tomate et laissez mijoter 10 minutes.", "Préparez une béchamel avec le beurre, la farine et le lait, en fouettant jusqu'à épaississement.", "Préchauffez le four à 190 °C. Alternez dans un plat feuilles de lasagnes, sauce à la viande et béchamel.", "Terminez par la béchamel et le fromage.", "Enfournez 35 minutes."],
 "omelette-champignons": ["Faites revenir les champignons égouttés dans le beurre 4 minutes.", "Battez les œufs avec le fromage, salez et poivrez.", "Versez sur les champignons et laissez cuire 4 minutes à feu moyen.", "Pliez l'omelette et servez avec la salade."],
 "tartines-tomate-mozza": ["Préchauffez le four à 220 °C ou l'air fryer à 200 °C.", "Coupez la baguette en deux dans la longueur, arrosez d'un filet d'huile.", "Garnissez de rondelles de tomate et de mozzarella.", "Faites gratiner 8 minutes et servez avec la salade et le basilic."],
 "soupe-legumes": ["Épluchez et coupez tous les légumes en morceaux.", "Mettez-les dans une casserole avec le bouillon et de l'eau à hauteur.", "Laissez cuire 30 minutes à feu moyen.", "Mixez, rectifiez l'assaisonnement et servez avec du pain."],
 "veloute-carotte-coco": ["Épluchez les carottes et coupez-les en rondelles.", "Faites revenir l'oignon, ajoutez les carottes, le curry, le bouillon et de l'eau à hauteur.", "Laissez cuire 20 minutes.", "Mixez avec le lait de coco et servez avec du pain."],
 "poulet-frites-airfryer": ["Coupez les pommes de terre en frites, rincez-les et séchez-les.", "Mélangez les frites avec la moitié de l'huile et le poulet avec le reste, salez et épicez.", "Faites cuire le poulet 25 minutes à 190 °C, puis les frites 20 minutes en secouant à mi-cuisson.", "Servez avec la salade."],
 "nuggets-maison": ["Coupez le poulet en morceaux et les pommes de terre en frites.", "Passez le poulet dans la farine, puis l'œuf battu, puis la chapelure.", "Faites cuire les frites avec l'huile 20 minutes à 190 °C.", "Faites cuire les nuggets 12 minutes, en les retournant à mi-cuisson."],
 "fish-and-chips": ["Coupez les pommes de terre en frites et mélangez-les avec l'huile.", "Passez le poisson dans la farine, l'œuf battu puis la chapelure.", "Faites cuire les frites 20 minutes à 190 °C.", "Faites cuire le poisson 10 à 12 minutes et servez avec le citron."],
 "pates-sardines": ["Faites cuire les pâtes dans l'eau bouillante salée.", "Faites revenir l'ail haché dans l'huile 1 minute.", "Ajoutez les sardines égouttées et écrasez-les grossièrement.", "Mélangez avec les pâtes et le jus de citron."],
 "lentilles-carottes": ["Rincez les lentilles. Coupez les carottes en rondelles et émincez l'oignon.", "Faites revenir l'oignon et les carottes dans l'huile 4 minutes.", "Ajoutez les lentilles, le bouillon et de l'eau à hauteur.", "Laissez cuire 30 minutes à feu doux, à couvert."],
 "fajitas-poulet": ["Coupez le poulet en lanières, le poivron et l'oignon en fines tranches.", "Faites sauter le tout dans l'huile 10 minutes, salez et épicez.", "Tiédissez les tortillas à la poêle.", "Garnissez-les de la préparation et d'une cuillère de yaourt."],
 "burger-maison": ["Coupez les pommes de terre en quartiers, mélangez-les avec l'huile et faites-les cuire 20 minutes à 200 °C.", "Formez les steaks avec la viande, salez et poivrez.", "Faites-les cuire 3 à 4 minutes par face à la poêle, ajoutez le fromage à la fin.", "Garnissez les pains de salade, de tomate et de steak."],
 "gratin-savoyard": ["Préchauffez le four à 200 °C et faites cuire les pommes de terre en rondelles 10 minutes dans l'eau salée.", "Faites dorer les lardons et l'oignon 6 minutes.", "Mélangez pommes de terre, lardons et crème dans un plat.", "Couvrez de fromage et enfournez 25 minutes."],
 "saute-porc-carottes": ["Coupez le porc en cubes, les carottes en rondelles et les pommes de terre en morceaux.", "Faites dorer le porc et l'oignon dans l'huile 6 minutes.", "Ajoutez les légumes, le bouillon et de l'eau à mi-hauteur.", "Laissez mijoter 40 minutes à couvert."],
 "poulet-teriyaki": ["Lancez la cuisson du riz et faites cuire le brocoli 6 minutes à la vapeur ou à l'eau.", "Faites dorer le poulet en morceaux dans l'huile 8 minutes.", "Ajoutez la sauce soja, le sucre et 2 cuillères d'eau, laissez réduire 3 minutes.", "Servez avec le riz et le brocoli."],
 "wok-crevettes": ["Faites cuire les nouilles selon le paquet, puis égouttez-les.", "Faites sauter le poivron et la carotte en lanières 4 minutes dans l'huile.", "Ajoutez les crevettes 3 minutes, puis les nouilles et la sauce soja.", "Mélangez 2 minutes à feu vif et servez."],
 "curry-tofu-coco": ["Lancez la cuisson du riz et coupez le tofu en cubes.", "Faites dorer le tofu dans l'huile 6 minutes.", "Ajoutez le curry, le lait de coco et les épinards.", "Laissez mijoter 10 minutes et servez avec le riz."],
 "gnocchi-pesto": ["Faites cuire les gnocchis 2 à 3 minutes dans l'eau bouillante, jusqu'à ce qu'ils remontent.", "Coupez les tomates en dés.", "Mélangez les gnocchis égouttés avec le pesto et les tomates.", "Parsemez de fromage et servez."],
 "salade-nicoise": ["Faites cuire les œufs 9 minutes, les pommes de terre 15 minutes et les haricots verts 8 minutes.", "Laissez refroidir et écalez les œufs.", "Disposez la salade, les légumes, le thon et les olives dans les assiettes.", "Ajoutez les œufs en quartiers et arrosez d'huile."],
 "crepes-jambon-fromage": ["Mélangez la farine, les œufs et le lait jusqu'à obtenir une pâte lisse.", "Faites cuire les crêpes dans une poêle beurrée, 1 minute par face.", "Garnissez chaque crêpe de jambon et de fromage, puis pliez-la.", "Repassez-les 1 minute à la poêle pour faire fondre le fromage."],
 "pizza-vege": ["Préchauffez le four à 230 °C.", "Déroulez la pâte et étalez le coulis de tomate.", "Ajoutez le poivron émincé, les champignons, les olives et la mozzarella.", "Enfournez 12 à 15 minutes."],
 "couscous-poulet": ["Faites dorer le poulet et l'oignon dans l'huile 6 minutes.", "Ajoutez les carottes et la courgette en morceaux, les pois chiches et le bouillon avec de l'eau à hauteur.", "Laissez mijoter 35 minutes.", "Versez de l'eau bouillante salée sur la semoule, couvrez 5 minutes, puis égrenez-la.", "Servez la semoule avec le bouillon, les légumes et le poulet."],
 "gratin-choufleur": ["Faites cuire les bouquets de chou-fleur 10 minutes dans l'eau salée.", "Préparez une béchamel avec le beurre, la farine et le lait.", "Préchauffez le four à 200 °C. Mettez le chou-fleur dans un plat et nappez de béchamel.", "Parsemez de fromage et enfournez 20 minutes."],
 "saumon-papillote": ["Préchauffez le four à 200 °C et faites cuire les pommes de terre 15 minutes dans l'eau salée.", "Déposez le saumon sur une feuille de papier cuisson avec la courgette en fines rondelles.", "Ajoutez une rondelle de citron et un filet d'huile, puis fermez la papillote.", "Enfournez 15 minutes et servez avec les pommes de terre."],
 "steak-haricots": ["Faites cuire les pommes de terre 15 minutes, puis écrasez-les avec le lait et le beurre.", "Faites cuire les haricots verts 8 minutes dans l'eau salée.", "Faites cuire les steaks 3 à 4 minutes par face.", "Servez le tout ensemble."],
 "shakshuka": ["Faites revenir l'oignon, l'ail et le poivron dans l'huile 6 minutes.", "Ajoutez les tomates pelées, salez, épicez et laissez mijoter 10 minutes.", "Creusez des puits et cassez-y les œufs.", "Couvrez et laissez cuire 6 minutes. Servez avec du pain."],
 "hachis-patate-douce": ["Faites cuire la patate douce en morceaux 20 minutes, puis écrasez-la avec le beurre.", "Faites cuire les lentilles corail 12 minutes avec les tomates et l'oignon.", "Préchauffez le four à 200 °C. Étalez les lentilles dans un plat et couvrez de purée.", "Parsemez de fromage et enfournez 20 minutes."],
 "riz-cantonais": ["Faites cuire le riz, idéalement la veille, et laissez-le refroidir.", "Faites une omelette fine, puis coupez-la en lanières.", "Faites sauter le riz dans l'huile avec les petits pois et le jambon en dés 5 minutes.", "Ajoutez l'omelette et la sauce soja, mélangez et servez."],
 "poulet-basquaise": ["Faites dorer le poulet dans l'huile 8 minutes, puis réservez-le.", "Faites revenir l'oignon, l'ail et les poivrons en lanières 8 minutes.", "Ajoutez les tomates et remettez le poulet.", "Laissez mijoter 25 minutes à couvert et servez avec le riz."],
 "midi-salade-quinoa": ["Faites cuire le quinoa 12 minutes, puis rincez-le à l'eau froide.", "Coupez le concombre et la tomate en dés.", "Mélangez avec la feta émiettée, le jus de citron et l'huile."],
 "midi-wrap-thon": ["Mélangez le thon émietté avec le yaourt.", "Garnissez la tortilla de salade, de tomate et de thon.", "Roulez bien serré et coupez en deux."],
 "midi-salade-pates": ["Faites cuire les pâtes, puis rincez-les à l'eau froide.", "Coupez les tomates et la mozzarella en dés.", "Mélangez le tout avec le pesto."],
 "midi-omelette-fromage": ["Battez les œufs avec le fromage, salez et poivrez.", "Faites cuire dans le beurre 3 minutes à feu moyen.", "Pliez l'omelette et servez avec la salade."],
 "midi-bowl-boulgour": ["Faites cuire le boulgour 10 minutes, puis laissez-le tiédir.", "Râpez la carotte et coupez le concombre.", "Mélangez avec les pois chiches, le jus de citron et l'huile."],
 "midi-croque-legumes": ["Faites revenir la courgette en fines rondelles 5 minutes dans l'huile.", "Garnissez le pain de tomate, de courgette et de feta.", "Faites dorer 6 minutes au four, à l'air fryer ou à la poêle couverte."]
};

const DAYS_FR = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];

function allowedByDiet(recipe, diet) {
  const animals = new Set(recipe.ings.map(([k]) => INGREDIENTS[k].animal).filter(Boolean));
  if (diet === 'none') return true;
  if (diet === 'pesc') return !animals.has('meat');
  if (diet === 'veg') return !animals.has('meat') && !animals.has('fish');
  if (diet === 'vegan') return animals.size === 0;
  return false;
}

/* Aliments exclus par l'utilisateur -> ingrédients concernés */
const EXCLUSIONS = {
  boeuf: ['boeuf'],
  poulet: ['poulet', 'dinde'],
  poisson: ['cabillaud', 'saumon', 'sardines', 'thon', 'crevettes'],
  porc: ['porc', 'lardons', 'jambon', 'saucisses', 'chorizo'],
  tofu: ['tofu'],
  oeuf: ['oeuf'],
  laitier: ['fromage', 'creme', 'mozzarella', 'beurre', 'lait', 'yaourt', 'feta', 'pesto']
};

function allowedByExclusions(recipe, excluded) {
  return !recipe.ings.some(([k]) => excluded.some(e => (EXCLUSIONS[e] || []).includes(k)));
}

function allowedByAppliances(recipe, appliances) {
  return recipe.needs.length === 0 || recipe.needs.some(a => appliances.includes(a));
}

function recipeCost(recipe, people) {
  return recipe.ings.reduce((sum, [k, q]) => sum + q * people * INGREDIENTS[k].price, 0);
}

/* Recettes compatibles avec les réponses de l'utilisateur */
function getPool(answers) {
  const { diet, appliances, excluded = [], maxTime = '60' } = answers;
  return RECIPES.filter(r => (r.meal || 'dinner') === 'dinner' && allowedByDiet(r, diet) && allowedByAppliances(r, appliances)
    && allowedByExclusions(r, excluded) && r.time <= Number(maxTime));
}

/* Recettes de midi compatibles (mêmes régime, appareils et exclusions ; pas de limite de temps) */
function getLunchPool(answers) {
  const { diet, appliances, excluded = [] } = answers;
  return RECIPES.filter(r => r.meal === 'lunch' && allowedByDiet(r, diet) && allowedByAppliances(r, appliances)
    && allowedByExclusions(r, excluded));
}

/* Génère un plan de dîners. dinners[i] = nombre de convives au dîner du jour i (demi-portions possibles). */
function buildPlan(answers, options = {}) {
  const rng = options.rng || Math.random;
  const startDay = options.startDay !== undefined ? options.startDay : new Date().getDay();
  const { budget, prefs = [] } = answers;
  const dinners = (answers.dinners && answers.dinners.length === 7)
    ? answers.dinners.map(Number)
    : Array(7).fill(Number(answers.people) || 2);
  const lunches = (answers.lunches && answers.lunches.length === 7) ? answers.lunches.map(Number) : Array(7).fill(0);

  const pool = getPool(answers);
  if (pool.length === 0) {
    return { error: 'Aucune recette ne correspond à toutes vos réponses. Essayez un temps de préparation plus long, moins d’exclusions ou un autre régime.' };
  }

  /* Le stock (frigo, placards) favorise les recettes qui l'utilisent */
  const pantry = new Set(answers.pantry || []);
  const pantryShare = r => r.ings.filter(([k]) => pantry.has(k)).length / r.ings.length;
  const ranked = pool
    .map(r => ({ r, s: 1 + 2 * prefs.filter(p => r.tags.includes(p)).length + 3 * pantryShare(r) + rng() * 0.5 }))
    .sort((a, b) => b.s - a.s)
    .map(x => x.r);

  const repeats = ranked.length < 7;
  const picks = [];
  for (let i = 0; i < 7; i++) picks.push(ranked[i % ranked.length]);

  const lunchPool = getLunchPool(answers);
  const lunchRanked = lunchPool.map(r => ({ r, s: rng() })).sort((a, b) => a.s - b.s).map(x => x.r);
  const lunchPicks = lunches.map((n, i) => (n > 0 && lunchRanked.length) ? lunchRanked[i % lunchRanked.length] : null);
  const lunchWarning = lunches.some(n => n > 0) && !lunchRanked.length
    ? 'Aucune recette de midi ne correspond à vos choix : les midis restent à titre indicatif.' : null;

  const costOf = (r, i) => recipeCost(r, dinners[i]);
  const totalOf = () => picks.reduce((sum, r, i) => sum + costOf(r, i), 0);
  let total = totalOf();
  for (let guard = 0; guard < 50 && total > budget; guard++) {
    const order = picks
      .map((r, i) => ({ i, c: costOf(r, i) }))
      .sort((a, b) => b.c - a.c);
    let swapped = false;
    for (const { i, c } of order) {
      const cands = pool
        .filter(x => costOf(x, i) < c && (repeats || !picks.includes(x)))
        .sort((a, b) => costOf(a, i) - costOf(b, i));
      if (cands.length) {
        picks[i] = cands[0];
        swapped = true;
        break;
      }
    }
    if (!swapped) break;
    total = totalOf();
  }

  return {
    id: undefined,
    budget,
    total,
    over: Math.max(0, total - budget),
    warning: [repeats
      ? `Avec vos choix, seules ${ranked.length} recettes de dîner sont disponibles : certaines reviennent dans la semaine.`
      : null, lunchWarning].filter(Boolean).join(' ') || null,
    days: picks.map((recipe, i) => ({
      label: DAYS_FR[(startDay + i) % 7],
      recipe,
      dinner: dinners[i],
      cost: costOf(recipe, i),
      lunch: lunches[i],
      lunchRecipe: lunchPicks[i],
      lunchCost: lunchPicks[i] ? recipeCost(lunchPicks[i], lunches[i]) : 0
    })),
    lunchTotal: lunches.reduce((sum, n, i) => sum + (lunchPicks[i] ? recipeCost(lunchPicks[i], n) : 0), 0)
  };
}

/* Recalcule le coût total et le dépassement après une modification manuelle */
function refreshPlan(plan) {
  plan.days.forEach(d => {
    d.cost = d.dinner > 0 ? recipeCost(d.recipe, d.dinner) : 0;
    d.lunchCost = (d.lunch > 0 && d.lunchRecipe) ? recipeCost(d.lunchRecipe, d.lunch) : 0;
  });
  plan.total = plan.days.reduce((sum, d) => sum + d.cost, 0);
  plan.lunchTotal = plan.days.reduce((sum, d) => sum + d.lunchCost, 0);
  plan.over = Math.max(0, plan.total - plan.budget);
  return plan;
}

/* Agrège les ingrédients de tous les dîners prévus */
function buildList(plan) {
  const map = new Map();
  const add = (recipe, people) => recipe.ings.forEach(([k, q]) => {
    const ing = INGREDIENTS[k];
    const item = map.get(k) || { key: k, label: ing.label, aisle: ing.aisle, unit: ing.unit, price: ing.price, qty: 0 };
    item.qty += q * people;
    map.set(k, item);
  });
  plan.days.forEach(d => {
    if (d.dinner > 0) add(d.recipe, d.dinner);
    if (d.lunch > 0 && d.lunchRecipe) add(d.lunchRecipe, d.lunch);
  });
  return [...map.values()].sort((a, b) =>
    AISLES.indexOf(a.aisle) - AISLES.indexOf(b.aisle) || a.label.localeCompare(b.label, 'fr'));
}

function fmtNum(n) {
  return n.toFixed(2).replace(/\.?0+$/, '').replace('.', ',');
}

function formatQty(qty, unit) {
  if (unit === 'g') return qty >= 1000 ? fmtNum(qty / 1000) + ' kg' : Math.ceil(qty / 10) * 10 + ' g';
  if (unit === 'ml') return qty >= 1000 ? fmtNum(qty / 1000) + ' L' : Math.ceil(qty / 10) * 10 + ' ml';
  const n = Math.ceil(qty - 1e-9);
  if (unit === 'gousse') return n + (n > 1 ? ' gousses' : ' gousse');
  return n + (n > 1 ? ' pièces' : ' pièce');
}

function fmtEur(n) {
  return n.toFixed(2).replace('.', ',') + ' €';
}
/*LOGIC-END*/
