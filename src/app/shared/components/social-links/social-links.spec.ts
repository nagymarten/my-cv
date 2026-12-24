import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import de from '../../../../assets/i18n/de.json';
import en from '../../../../assets/i18n/en.json';
import hu from '../../../../assets/i18n/hu.json';
import { SocialLinks } from './social-links';

describe('SocialLinks', () => {
  let component: SocialLinks;
  let fixture: ComponentFixture<SocialLinks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SocialLinks],
      providers: [provideZonelessChangeDetection(), provideTranslateService()],
    }).compileComponents();

    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', en);
    translate.setTranslation('de', de);
    translate.setTranslation('hu', hu);
    translate.use('en');

    fixture = TestBed.createComponent(SocialLinks);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('has three named links, none of them wrapping a button', () => {
    const links = [...fixture.nativeElement.querySelectorAll('a')] as HTMLAnchorElement[];

    expect(links.map((link) => link.getAttribute('aria-label'))).toEqual([
      'GitHub',
      'LinkedIn',
      'Email',
    ]);
    expect(fixture.nativeElement.querySelector('a button')).toBeNull();
  });

  it('names the mail button in the chosen language', async () => {
    const mail: HTMLElement = fixture.nativeElement.querySelector('a[href^="mailto:"]');

    for (const [language, name] of [
      ['de', 'E-Mail'],
      ['hu', 'E-mail'],
    ]) {
      TestBed.inject(TranslateService).use(language);
      await fixture.whenStable();
      expect(mail.getAttribute('aria-label')).toBe(name);
    }
  });

  it('links LinkedIn to the real profile', () => {
    const linkedIn = fixture.nativeElement.querySelector('a[aria-label="LinkedIn"]');

    expect(linkedIn.getAttribute('href')).toBe('https://www.linkedin.com/in/nagymarten/');
  });
});
