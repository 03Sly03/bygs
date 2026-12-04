import { IconName } from '../components/icon/icons';

export interface Atout {
  icon: IconName;
  titre: string;
  texte: string;
}

export interface Etape {
  titre: string;
  texte: string;
}

export interface QuestionReponse {
  question: string;
  reponse: string;
}

export interface FamilleMetiers {
  icon: IconName;
  titre: string;
  perimetre: string;
  metiers: string[];
}
