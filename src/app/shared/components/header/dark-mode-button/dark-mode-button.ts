import { afterNextRender, Component, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TranslateModule } from '@ngx-translate/core';
import { readSetting, saveSetting } from '../../../saved-setting';

@Component({
  selector: 'app-dark-mode-button',
  imports: [ButtonModule, TranslateModule],
  templateUrl: './dark-mode-button.html',
  styleUrl: './dark-mode-button.css',
  // Browsers print the theme's text colors but not its dark background.
  host: {
    '(window:beforeprint)': 'showDark(false)',
    '(window:afterprint)': 'showDark(isDark())',
  },
})
export class DarkModeButton {
  protected readonly title = signal('my_cv');
  isDark = signal(false);

  constructor() {
    // Read the theme only after hydration, or the server's icon class stays on the element.
    afterNextRender(() => this.restoreTheme());
  }

  private restoreTheme(): void {
    const saved = readSetting('isDarkMode');
    if (saved !== null) {
      this.isDark.set(saved === 'true');
    } else {
      this.isDark.set(window.matchMedia('(prefers-color-scheme: dark)').matches);
    }

    document.documentElement.classList.toggle('my-app-dark', this.isDark());
  }

  protected showDark(dark: boolean): void {
    document.documentElement.classList.toggle('my-app-dark', dark);
  }

  toggleDark() {
    const newValue = !this.isDark();
    this.isDark.set(newValue);
    saveSetting('isDarkMode', String(newValue));
    document.documentElement.classList.toggle('my-app-dark', newValue);
  }
}
