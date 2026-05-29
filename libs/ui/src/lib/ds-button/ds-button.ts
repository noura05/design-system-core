import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'ds-button',
  imports: [NgClass, RouterOutlet],
  templateUrl: './ds-button.html',
  styleUrl: './ds-button.scss',
})
export class DsButton {
  @Input() variant: 'primary' | 'secondary' = 'primary';
}
