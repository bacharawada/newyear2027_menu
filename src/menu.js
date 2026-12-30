// TOUT le contenu du menu est ici.
// `id` d'un plat = nom de son image : images/<id>.png (ou .jpg / .webp).
// Les prompts des images sont dans PROMPTS.md, avec les mêmes `id`.

export const menu = {
  titre: 'Menu du réveillon',
  annee: '2027',
  brouillon: null,
  final: 'Bonne année 2027',
  services: [
    {
      id: 'amuse-bouches',
      nom: 'Les amuse-bouches',
      plats: [
        { id: 'cuvee-minuit', nom: 'La Cuvée Minuit', description: 'Fromage frais aux figues, noix et orange, à tartiner sur crackers.' },
        { id: 'carpaccio', nom: 'Le Rouge et le Vert', description: 'Carpaccio de bœuf, pesto, tomates séchées, roquette et parmesan.' },
        { id: 'foie-gras', nom: 'Le Foie gras en habit d’épices', description: 'Sur pain d’épices, confiture de figue et confit d’oignon.' },
        { id: 'salade-shirazi', nom: 'Les Jardins de Shiraz', description: 'Salade de concombre, tomate, menthe et citron, en coupelle de tortilla croustillante.' },
        { id: 'tatins-oignon', nom: 'Les Rosaces d’oignon doré', description: 'Tatins feuilletées, miel, balsamique et crème de chèvre.' },
      ],
    },
    {
      id: 'miniatures',
      nom: 'Les plats en miniature',
      plats: [
        { id: 'galette-saumon', nom: 'Le Disque d’or au saumon', description: 'Galette de riz croustillant, saumon fumé, avocat, mayonnaise épicée et sauce teriyaki.' },
        { id: 'gua-bao', nom: 'Le Nuage de Pékin', description: 'Gua bao au magret de canard, sauce hoisin, concombre, carotte et cébette.' },
        { id: 'brochettes-poulet', nom: 'Le Poulet en habit vert', description: 'Brochettes marinées à la coriandre, au citron vert et au gingembre, sauce crémeuse.' },
        { id: 'crostinis-boeuf', nom: 'Le Bœuf Paris – Buenos Aires', description: 'Crostinis de steak, béarnaise et chimichurri.' },
        { id: 'soujouk', nom: 'Escale à Beyrouth', description: 'Soujouk roulé en bouchées, bœuf au fenugrec et à la cardamome, cornichons et tomate.' },
        { id: 'mille-feuilles', nom: 'Les Mille et Une Feuilles', description: 'Pommes de terre et patates douces en fines couches, ail, thym et parmesan.' },
      ],
    },
    {
      id: 'desserts-boissons',
      nom: 'Desserts et boissons',
      plats: [
        { id: 'desserts', nom: 'Le Bouquet final', description: 'Sélection de desserts.' },
        { id: 'boissons', nom: 'À la vôtre', description: 'Sélection de boissons.' },
      ],
    },
  ],
}
