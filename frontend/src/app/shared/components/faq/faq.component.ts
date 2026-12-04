import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { QuestionReponse } from '../../data/models';

/** FAQ en accordéon natif (<details>) : accessible au clavier, sans JS. */
@Component({
  selector: 'app-faq',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.css',
})
export class Faq {
  readonly questions = input.required<QuestionReponse[]>();
}
