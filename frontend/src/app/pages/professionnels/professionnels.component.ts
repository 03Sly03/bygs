import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ContactForm } from '../../shared/components/contact-form/contact-form.component';
import { Faq } from '../../shared/components/faq/faq.component';
import { Icon } from '../../shared/components/icon/icon.component';
import { Metiers } from '../../shared/components/metiers/metiers.component';
import { Steps } from '../../shared/components/steps/steps.component';
import {
  CRITERES_PRO,
  ENGAGEMENTS_PRO,
  ETAPES_PRO,
  FAQ_PRO,
  SITUATIONS,
  Situation,
} from './professionnels.content';

/** Page dédiée aux professionnels, en poste ou disponibles (thème bleu). */
@Component({
  selector: 'app-professionnels',
  imports: [RouterLink, Icon, Steps, Metiers, Faq, ContactForm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'theme-dark' },
  templateUrl: './professionnels.component.html',
  styleUrl: './professionnels.component.css',
})
export class Professionnels {
  protected readonly situation = signal<Situation>('en-poste');
  protected readonly contenuSituation = computed(() => SITUATIONS[this.situation()]);

  protected readonly engagements = ENGAGEMENTS_PRO;
  protected readonly etapes = ETAPES_PRO;
  protected readonly criteres = CRITERES_PRO;
  protected readonly faq = FAQ_PRO;
}
