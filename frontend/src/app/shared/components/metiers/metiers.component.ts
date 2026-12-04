import { ChangeDetectionStrategy, Component } from '@angular/core';

import { FAMILLES_METIERS } from '../../data/metiers.data';
import { Icon } from '../icon/icon.component';

/** Liste des métiers couverts (Génie électrique / BTP). */
@Component({
  selector: 'app-metiers',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './metiers.component.html',
  styleUrl: './metiers.component.css',
})
export class Metiers {
  protected readonly familles = FAMILLES_METIERS;
}
