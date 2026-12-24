import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import de from '../../../../assets/i18n/de.json';
import hu from '../../../../assets/i18n/hu.json';
import { Footer } from './footer';

describe('Footer', () => {
  let component: Footer;
  let fixture: ComponentFixture<Footer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: [provideZonelessChangeDetection(), provideTranslateService()],
    }).compileComponents();

    fixture = TestBed.createComponent(Footer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('states the rights in the chosen language', async () => {
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('de', de);
    translate.setTranslation('hu', hu);

    for (const [language, rights] of [
      ['de', 'Alle Rechte vorbehalten.'],
      ['hu', 'Minden jog fenntartva.'],
    ]) {
      translate.use(language);
      await fixture.whenStable();
      expect(fixture.nativeElement.textContent).toContain(rights);
    }
  });
});
