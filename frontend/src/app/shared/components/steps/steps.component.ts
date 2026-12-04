import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { Etape } from '../../data/models';

/** Frise d'étapes numérotées (méthode / parcours). */
@Component({
  selector: 'app-steps',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './steps.component.html',
  styleUrl: './steps.component.css',
})
export class Steps {
  readonly etapes = input.required<Etape[]>();
}
