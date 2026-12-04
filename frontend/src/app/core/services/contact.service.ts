import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';

export type Audience = 'entreprise' | 'professionnel';

export interface DemandeContact {
  audience: Audience;
  nom: string;
  email: string;
  telephone: string;
  message: string;
  consentement: boolean;
  // Entreprise
  societe?: string;
  fonction?: string;
  poste?: string;
  contrat?: 'CDI' | 'CDD';
  lieu?: string;
  // Professionnel
  metier?: string;
  situation?: 'en-poste' | 'disponible';
  region?: string;
  creneau?: 'matin' | 'midi' | 'soir' | 'indifferent';
}

/**
 * Envoi des demandes de contact.
 *
 * ÉBAUCHE : aucune donnée n'est transmise pour l'instant.
 * À brancher sur l'API ASP.NET Core (ex. POST /api/contact) avec HttpClient :
 *  - validation serveur systématique (ne jamais faire confiance au front),
 *  - protection anti-spam (rate limiting + champ « piège » déjà prévu côté front),
 *  - HTTPS uniquement, journalisation sans données personnelles.
 */
@Injectable({ providedIn: 'root' })
export class ContactService {
  envoyer(_demande: DemandeContact): Observable<void> {
    return of(undefined).pipe(delay(500));
  }
}
