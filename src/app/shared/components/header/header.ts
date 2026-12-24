import {
  Component,
  OnInit,
  inject,
  DestroyRef,
  viewChild,
  ElementRef,
  Renderer2,
} from '@angular/core';
import { Menubar } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';
import { PrimeNG } from 'primeng/config';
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
  host: { tabindex: '-1', '(document:click)': 'closeMenuOnOutsideClick($event.target)' },
})
export class Header implements OnInit {
  private translate = inject(TranslateService);
  private readonly primeng = inject(PrimeNG);
  private readonly destroyRef = inject(DestroyRef);
  private readonly menubar = viewChild.required(Menubar);

  items: MenuItem[] = [];

  constructor() {
    // Capture: these keys are handled before PrimeNG's own handlers on the list.
    inject(Renderer2).listen(
      inject(ElementRef).nativeElement,
      'keydown',
      (event: KeyboardEvent) => this.onPhoneMenuKey(event),
      { capture: true },
    );
  }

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
      this.closeMenu();
    }
  }

  // PrimeNG keeps the phone menu open on Escape and Tab, and ignores Up and Down in it.
  private onPhoneMenuKey(event: KeyboardEvent) {
    const menubar = this.menubar();
    if (!menubar.mobileActive) {
      return;
    }
    const inList = !!(event.target as Element).closest('.p-menubar-root-list');
    if (event.key === 'Escape') {
      event.stopPropagation();
      this.closeMenu();
      menubar.menubutton?.nativeElement.focus();
    } else if (inList && event.key === 'Tab') {
      // Closed before PrimeNG sees the key, so it does not pull focus back to the button.
      this.closeMenu();
    } else if (inList && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.stopPropagation();
      if (event.key === 'ArrowDown') {
        menubar.onArrowRightKey(event);
      } else {
        menubar.onArrowLeftKey(event);
      }
      menubar.cd.markForCheck();
    }
  }

  private closeMenu() {
    const menubar = this.menubar();
    // A new event, so that toggle's preventDefault does not cancel the real one.
    menubar.toggle(new MouseEvent('click'));
    menubar.cd.markForCheck();
  }

  // PrimeNG's own screen reader names; "aria" is replaced as a whole.
  private translatePrimeNgNames() {
    this.primeng.setTranslation({
      aria: {
        ...this.primeng.translation.aria,
        navigation: this.t('A11Y.NAVIGATION'),
        listLabel: this.t('A11Y.LANGUAGE_LIST'),
      },
    });
  }

  private buildItems() {
    this.translatePrimeNgNames();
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
