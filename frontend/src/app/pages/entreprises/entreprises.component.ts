import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ContactForm } from '../../shared/components/contact-form/contact-form.component';
import { Faq } from '../../shared/components/faq/faq.component';
import { Icon } from '../../shared/components/icon/icon.component';
import { Metiers } from '../../shared/components/metiers/metiers.component';
import { Steps } from '../../shared/components/steps/steps.component';
import {
  ATOUTS_ENTREPRISE,
  ENGAGEMENTS_ENTREPRISE,
  ETAPES_ENTREPRISE,
  FAQ_ENTREPRISE,
} from './entreprises.content';

/** Page dédiée aux entreprises (thème clair). */
@Component({
  selector: 'app-entreprises',
  imports: [RouterLink, Icon, Steps, Metiers, Faq, ContactForm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './entreprises.component.html',
  styleUrl: './entreprises.component.css',
})
export class Entreprises {
  protected readonly atouts = ATOUTS_ENTREPRISE;
  protected readonly etapes = ETAPES_ENTREPRISE;
  protected readonly engagements = ENGAGEMENTS_ENTREPRISE;
  protected readonly faq = FAQ_ENTREPRISE;
}
