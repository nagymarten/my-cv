import { Component, OnInit, inject, DestroyRef, viewChild } from '@angular/core';
import { Menubar } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';
import { TranslateService, TranslateModule } from '@ngx-translate/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { LanguageSwicherButton } from '../language-swicher-button/language-swicher-button';
import { DarkModeButton } from './dark-mode-button/dark-mode-button';
import { AvatarModule } from 'primeng/avatar';
import { InputTextModule } from 'primeng/inputtext';
import { SocialLinks } from '../social-links/social-links';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    Menubar,
    TranslateModule,
    LanguageSwicherButton,
    AvatarModule,
    DarkModeButton,
    InputTextModule,
    SocialLinks,
  ],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
  // PrimeNG removes its own outside-click listener right after the phone menu opens.
  host: { '(document:click)': 'closeMenuOnOutsideClick($event.target)' },
})
export class Header implements OnInit {
  private translate = inject(TranslateService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly menubar = viewChild.required(Menubar);

  items: MenuItem[] = [];

  ngOnInit(): void {
    this.buildItems();
    this.translate.onLangChange
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.buildItems());
  }

  protected closeMenuOnOutsideClick(target: EventTarget | null) {
    const menubar = this.menubar();
    const inMenu = (target as Element).closest('.p-menubar-button, .p-menubar-root-list');
    if (menubar.mobileActive && !inMenu) {
      // A new event, so that toggle's preventDefault does not cancel the real click.
      menubar.toggle(new MouseEvent('click'));
      menubar.cd.markForCheck();
    }
  }

  private buildItems() {
    this.items = [
      { label: this.t('NAV.HOME'), icon: 'pi pi-home', routerLink: '/' },
      { label: this.t('HOME.BUTTONS.SEE_IT'), icon: 'pi pi-code', routerLink: '/it' },
      { label: this.t('HOME.BUTTONS.SEE_HANDBALL'), icon: 'pi pi-globe', routerLink: '/handball' },
      { label: this.t('NAV.PROJECTS'), icon: 'pi pi-code', routerLink: '/projects' },
    ];
  }

  private t(key: string) {
    return this.translate.instant(key);
  }
}
