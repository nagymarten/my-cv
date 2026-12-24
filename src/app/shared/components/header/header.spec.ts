import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import hu from '../../../../assets/i18n/hu.json';
import { Header } from './header';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideZonelessChangeDetection(), provideRouter([]), provideTranslateService()],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('closes the phone menu on a click outside it', async () => {
    const button: HTMLElement = fixture.nativeElement.querySelector('.p-menubar-button');
    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');

    document.body.click();
    await fixture.whenStable();

    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(fixture.nativeElement.querySelector('.p-menubar-mobile-active')).toBeNull();
  });

  it('names the menu and the language list in the chosen language', async () => {
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('hu', hu);
    translate.use('hu');
    await fixture.whenStable();
    const select: HTMLElement = fixture.nativeElement.querySelector('p-select');

    select.click();
    await new Promise((resolve) => setTimeout(resolve, 300));

    const menuButton = fixture.nativeElement.querySelector('.p-menubar-button');
    expect(menuButton.getAttribute('aria-label')).toBe('Navigáció');
    expect(select.querySelector('[role="listbox"]')!.getAttribute('aria-label')).toBe('Nyelvek');
    expect(select.querySelector('.p-select-dropdown')!.getAttribute('aria-hidden')).toBe('true');
  });

  describe('with the phone menu open', () => {
    let button: HTMLElement;
    let list: HTMLElement;

    // PrimeNG moves focus in timeouts.
    const settle = async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));
      await fixture.whenStable();
    };
    const press = async (target: HTMLElement, code: string) => {
      target.dispatchEvent(new KeyboardEvent('keydown', { key: code, code, bubbles: true }));
      await settle();
    };

    beforeEach(async () => {
      button = fixture.nativeElement.querySelector('.p-menubar-button');
      list = fixture.nativeElement.querySelector('.p-menubar-root-list');
      button.click();
      await settle();
    });

    it('closes on Escape and leaves focus on the button', async () => {
      await press(list, 'Escape');

      expect(button.getAttribute('aria-expanded')).toBe('false');
      expect(document.activeElement).toBe(button);
    });

    it('closes on Tab without pulling focus back to the button', async () => {
      const next: HTMLElement = fixture.nativeElement.querySelector('app-social-links a');

      list.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', code: 'Tab', bubbles: true }));
      // What the browser does next with a real Tab.
      next.focus();
      await settle();

      expect(button.getAttribute('aria-expanded')).toBe('false');
      expect(document.activeElement).toBe(next);
    });

    it('moves through the items with the up and down arrows', async () => {
      const focused = () => list.querySelector('.p-menubar-item.p-focus');
      const items = () => [...list.querySelectorAll('.p-menubar-item')];

      await press(list, 'ArrowDown');
      expect(focused()).toBe(items()[1]);

      await press(list, 'ArrowUp');
      expect(focused()).toBe(items()[0]);
    });
  });
});
