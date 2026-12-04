import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
  input,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { Audience, ContactService, DemandeContact } from '../../../core/services/contact.service';

type Statut = 'saisie' | 'envoi' | 'envoye' | 'erreur';

const CHAMPS_ENTREPRISE = ['societe', 'fonction', 'poste', 'contrat', 'lieu'] as const;
const CHAMPS_PROFESSIONNEL = ['metier', 'situation', 'region', 'creneau'] as const;

/** Téléphone FR ou international : chiffres, espaces, points, tirets, + et parenthèses. */
const TELEPHONE = /^\+?[0-9\s.\-()]{10,20}$/;

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.css',
})
export class ContactForm implements OnInit {
  readonly audience = input.required<Audience>();

  private readonly fb = inject(FormBuilder);
  private readonly contact = inject(ContactService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly statut = signal<Statut>('saisie');
  protected readonly soumis = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    // Communs
    nom: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    telephone: ['', [Validators.required, Validators.pattern(TELEPHONE)]],
    message: ['', [Validators.maxLength(2000)]],
    consentement: [false, [Validators.requiredTrue]],
    /** Champ piège anti-robot : invisible pour un humain, doit rester vide. */
    siteWeb: [''],
    // Entreprise
    societe: ['', [Validators.required, Validators.maxLength(120)]],
    fonction: ['', [Validators.maxLength(100)]],
    poste: ['', [Validators.required, Validators.maxLength(120)]],
    contrat: ['CDI' as 'CDI' | 'CDD'],
    lieu: ['', [Validators.maxLength(120)]],
    // Professionnel
    metier: ['', [Validators.required, Validators.maxLength(120)]],
    situation: ['en-poste' as 'en-poste' | 'disponible'],
    region: ['', [Validators.maxLength(120)]],
    creneau: ['indifferent' as 'matin' | 'midi' | 'soir' | 'indifferent'],
  });

  ngOnInit(): void {
    // Les champs de l'autre public sont désactivés : ni validés, ni envoyés.
    const inutiles: readonly string[] =
      this.audience() === 'entreprise' ? CHAMPS_PROFESSIONNEL : CHAMPS_ENTREPRISE;
    inutiles.forEach((champ) => this.form.get(champ)?.disable());
  }

  /** Vrai si le champ doit afficher son message d'erreur. */
  protected erreur(champ: string): boolean {
    const control = this.form.get(champ);
    return !!control && control.invalid && (control.touched || this.soumis());
  }

  protected envoyer(): void {
    this.soumis.set(true);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    if (v.siteWeb) {
      // Robot détecté : on simule un succès sans rien transmettre.
      this.statut.set('envoye');
      return;
    }

    // Liste blanche explicite des champs envoyés selon le public.
    const communs = {
      nom: v.nom.trim(),
      email: v.email.trim(),
      telephone: v.telephone.trim(),
      message: v.message.trim(),
      consentement: v.consentement,
    };
    const demande: DemandeContact =
      this.audience() === 'entreprise'
        ? {
            audience: 'entreprise',
            ...communs,
            societe: v.societe.trim(),
            fonction: v.fonction.trim(),
            poste: v.poste.trim(),
            contrat: v.contrat,
            lieu: v.lieu.trim(),
          }
        : {
            audience: 'professionnel',
            ...communs,
            metier: v.metier.trim(),
            situation: v.situation,
            region: v.region.trim(),
            creneau: v.creneau,
          };

    this.statut.set('envoi');
    this.contact
      .envoyer(demande)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => this.statut.set('envoye'),
        error: () => this.statut.set('erreur'),
      });
  }

  protected recommencer(): void {
    this.form.reset();
    this.soumis.set(false);
    this.statut.set('saisie');
  }
}
