import { FamilleMetiers } from './models';

/** Métiers couverts — partagés entre les pages Entreprises et Professionnels. */
export const FAMILLES_METIERS: FamilleMetiers[] = [
  {
    icon: 'bolt',
    titre: 'Génie électrique',
    perimetre: 'Courants forts & courants faibles — tertiaire, industrie, logement, réseaux',
    metiers: [
      'Électricien CFO / CFA',
      "Chef d'équipe électricité",
      'Chef de chantier électricité',
      'Conducteur de travaux électricité',
      "Chargé d'affaires électricité",
      'Technicien de maintenance électrique',
      'Dessinateur-projeteur électricité',
      "Ingénieur d'études génie électrique",
    ],
  },
  {
    icon: 'helmet',
    titre: 'BTP',
    perimetre: 'Bâtiment, gros œuvre, second œuvre, génie climatique, travaux publics',
    metiers: [
      'Chef de chantier',
      'Conducteur de travaux',
      'Ingénieur travaux',
      "Chargé d'affaires CVC / plomberie",
      'Technicien CVC',
      'Métreur / économiste de la construction',
      "Chef d'équipe gros œuvre / second œuvre",
      "Responsable d'exploitation",
    ],
  },
];
