import { Atout, Etape, QuestionReponse } from '../../shared/data/models';

export const ATOUTS_ENTREPRISE: Atout[] = [
  {
    icon: 'target',
    titre: 'Approche directe',
    texte:
      "Les meilleurs profils sont déjà en poste et ne répondent pas aux annonces. Nous identifions et approchons directement les professionnels qui correspondent à votre besoin.",
  },
  {
    icon: 'euro',
    titre: 'Paiement au succès',
    texte:
      "Aucun frais d'engagement : nos honoraires ne sont dus que si vous embauchez le candidat présenté. Pas d'embauche, pas de facture.",
  },
  {
    icon: 'bolt',
    titre: 'Spécialiste du métier',
    texte:
      "Courants forts et faibles, habilitations électriques, lots techniques, conduite de chantier : nous parlons le même langage que vos équipes et évaluons les compétences réelles.",
  },
  {
    icon: 'user',
    titre: 'Un interlocuteur unique',
    texte:
      "Un consultant dédié du brief jusqu'à l'intégration : réactivité, points d'étape réguliers et retour honnête sur le marché (salaires, disponibilité des profils).",
  },
];

export const ETAPES_ENTREPRISE: Etape[] = [
  {
    titre: 'Analyse du besoin',
    texte: "Poste, équipe, chantiers, rémunération, culture d'entreprise : nous construisons ensemble le profil idéal.",
  },
  {
    titre: 'Chasse ciblée',
    texte: 'Cartographie des entreprises du secteur et approche directe des professionnels en poste.',
  },
  {
    titre: 'Évaluation',
    texte: 'Entretien technique et comportemental, vérification des habilitations, diplômes et références.',
  },
  {
    titre: 'Présentation',
    texte: 'Une sélection courte de candidats motivés, avec une synthèse claire de chaque profil.',
  },
  {
    titre: 'Embauche & suivi',
    texte: "Accompagnement jusqu'à l'offre, puis suivi de l'intégration pendant la période d'essai.",
  },
];

export const ENGAGEMENTS_ENTREPRISE: string[] = [
  'Honoraires définis avant le démarrage, sans surprise',
  "Facturation uniquement à l'embauche du candidat",
  "Garantie de remplacement si le candidat quitte le poste pendant la période d'essai",
  'Confidentialité totale de votre recherche (remplacement discret possible)',
  'Compte rendu régulier de l’avancement de la mission',
];

export const FAQ_ENTREPRISE: QuestionReponse[] = [
  {
    question: "Que dois-je payer si aucun candidat n'est retenu ?",
    reponse:
      "Rien. Nos honoraires sont exclusivement liés au succès : ils ne sont facturés qu'à l'embauche d'un candidat que nous vous avons présenté.",
  },
  {
    question: 'Comment sont calculés les honoraires ?',
    reponse:
      "Ils correspondent à un pourcentage de la rémunération brute annuelle du candidat recruté. Le taux est fixé avec vous avant le lancement de la mission, en fonction du poste et de la rareté du profil.",
  },
  {
    question: "Pourquoi l'approche directe plutôt qu'une annonce ?",
    reponse:
      "Dans le génie électrique et le BTP, les profils qualifiés sont très demandés et rarement en recherche active. L'approche directe permet d'atteindre ces candidats « passifs » que les annonces ne touchent pas.",
  },
  {
    question: 'Intervenez-vous pour des CDD ?',
    reponse:
      "Oui. Nous recrutons en CDI comme en CDD, par exemple pour un chantier ou un remplacement. Nous ne faisons pas de travail temporaire : le salarié est embauché directement par votre entreprise.",
  },
  {
    question: 'Combien de temps dure un recrutement ?',
    reponse:
      "Cela dépend du poste et de la tension du marché. Le calendrier est fixé ensemble au démarrage et vous recevez des points d'étape réguliers jusqu'à la présentation des candidats.",
  },
  {
    question: 'Mon recrutement peut-il rester confidentiel ?',
    reponse:
      "Oui. Lorsque vous remplacez un collaborateur en poste ou lancez une nouvelle activité, le nom de votre entreprise n'est communiqué qu'aux candidats sérieux, au moment opportun.",
  },
];
