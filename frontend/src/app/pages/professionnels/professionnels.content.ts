import { Atout, Etape, QuestionReponse } from '../../shared/data/models';

export type Situation = 'en-poste' | 'disponible';

export interface ContenuSituation {
  titre: string;
  intro: string;
  points: string[];
}

export const SITUATIONS: Record<Situation, ContenuSituation> = {
  'en-poste': {
    titre: "Vous n'êtes pas en recherche active ? C'est justement vous que nous cherchons.",
    intro:
      "La plupart des professionnels que nous plaçons étaient en poste et satisfaits. Ils ont simplement saisi une opportunité meilleure.",
    points: [
      'Nous échangeons à votre rythme, en dehors de vos heures de travail',
      "Votre employeur n'est jamais contacté et votre CV n'est jamais transmis sans votre accord",
      'Vous comparez sereinement : rémunération, responsabilités, projets, temps de trajet',
      'Aucune obligation : vous pouvez dire non à tout moment',
    ],
  },
  disponible: {
    titre: 'Fin de chantier, fin de contrat, envie de changer de région ?',
    intro:
      'Nous vous aidons à rebondir vite, sur un poste qui correspond vraiment à votre expérience et à vos attentes.',
    points: [
      'Un point complet sur votre parcours, vos habilitations et vos attentes',
      'Des postes ciblés, pas des candidatures envoyées en masse',
      'Préparation aux entretiens et retour après chaque étape',
      'Des opportunités en CDI comme en CDD, selon votre projet',
    ],
  },
};

export const ENGAGEMENTS_PRO: Atout[] = [
  {
    icon: 'gift',
    titre: '100 % gratuit',
    texte:
      "Notre accompagnement ne vous coûte rien, à aucun moment. C'est l'entreprise qui recrute qui rémunère le cabinet.",
  },
  {
    icon: 'lock',
    titre: 'Confidentialité absolue',
    texte:
      "Vos démarches restent entre nous. Aucune candidature n'est envoyée sans votre feu vert, poste par poste.",
  },
  {
    icon: 'star',
    titre: 'Des postes non publiés',
    texte:
      "Une partie des recrutements qui nous sont confiés ne font l'objet d'aucune annonce. Vous y avez accès en priorité.",
  },
  {
    icon: 'scale',
    titre: 'Négociation à vos côtés',
    texte:
      "Salaire, primes, véhicule, statut, date d'entrée : nous défendons vos intérêts jusqu'à la signature.",
  },
];

export const ETAPES_PRO: Etape[] = [
  {
    titre: 'Premier échange',
    texte: 'Un appel court, au moment qui vous arrange, pour faire connaissance.',
  },
  {
    titre: 'Votre projet',
    texte: 'Compétences, habilitations, salaire visé, mobilité : nous définissons ensemble ce que vous voulez vraiment.',
  },
  {
    titre: 'Opportunités ciblées',
    texte: 'Nous vous présentons des postes détaillés. Vous décidez lesquels vous intéressent.',
  },
  {
    titre: 'Entretiens préparés',
    texte: "Brief sur l'entreprise et le poste avant chaque entretien, débrief après.",
  },
  {
    titre: 'Offre & intégration',
    texte: "Négociation de l'offre, puis suivi pendant vos premières semaines dans l'entreprise.",
  },
];

export const CRITERES_PRO: Atout[] = [
  { icon: 'euro', titre: 'Rémunération', texte: 'Salaire, primes, paniers, véhicule, intéressement.' },
  { icon: 'building', titre: 'Projets', texte: 'Type de chantiers, taille des affaires, secteur.' },
  { icon: 'pin', titre: 'Mobilité', texte: 'Zone géographique, grands déplacements ou non.' },
  { icon: 'trending', titre: 'Évolution', texte: "Responsabilités, encadrement, montée en compétences." },
  { icon: 'clock', titre: 'Équilibre', texte: 'Horaires, temps de trajet, vie personnelle.' },
];

export const FAQ_PRO: QuestionReponse[] = [
  {
    question: 'Est-ce que vos services sont payants ?',
    reponse:
      "Non, jamais. L'accompagnement est entièrement gratuit pour les candidats : c'est l'entreprise qui recrute qui rémunère le cabinet.",
  },
  {
    question: 'Mon employeur actuel peut-il être au courant ?',
    reponse:
      "Non. Nous ne contactons jamais votre employeur et votre dossier n'est présenté à une entreprise qu'avec votre accord explicite, pour un poste précis.",
  },
  {
    question: "Je ne suis pas sûr de vouloir changer. Ça vaut le coup d'en parler ?",
    reponse:
      "Oui. Un échange ne vous engage à rien et vous donne une vision claire de votre valeur sur le marché. Vous restez libre de donner suite ou non.",
  },
  {
    question: "Je n'ai pas de CV à jour, est-ce un problème ?",
    reponse:
      "Pas du tout. Un premier échange téléphonique suffit pour commencer. Nous pourrons ensuite mettre en valeur votre parcours ensemble.",
  },
  {
    question: 'Que faites-vous de mes données personnelles ?',
    reponse:
      "Elles servent uniquement à vous proposer des opportunités adaptées. Elles ne sont jamais cédées à des tiers, et vous pouvez en demander la consultation ou la suppression à tout moment.",
  },
];
