import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'ds-card',
  imports: [MatCardModule],
  templateUrl: './ds-card.html',
  styleUrl: './ds-card.scss',
})
export class DsCard {
  @Input() title = '';
}
