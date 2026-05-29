import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DsButton } from '@ds/ui/button';
import { DsCard } from '@ds/ui/button';
import { ThemeFacade } from './services/theme-facade';
import { ThemeEngine } from './services/theme-engine';

@Component({
  imports: [RouterModule, DsButton, DsCard],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly facade = inject(ThemeFacade);
  private readonly themeEngine = inject(ThemeEngine);
  protected title = 'design-system-core';

  mode = this.facade.mode;


  toggle() {
    console.log(this.facade.mode());
    this.facade.toggleTheme();
  }
}
