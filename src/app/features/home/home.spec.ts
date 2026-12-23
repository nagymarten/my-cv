import { PLATFORM_ID, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import { Home } from './home';

describe('Home', () => {
  it('renders the button labels and icons on the server too', async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        provideTranslateService(),
        { provide: PLATFORM_ID, useValue: 'server' },
      ],
    }).compileComponents();
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', {
      HOME: { BUTTONS: { SEE_IT: 'See CV', SEE_HANDBALL: 'See handball CV' } },
    });
    translate.use('en');

    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();

    const links = [...fixture.nativeElement.querySelectorAll('a')] as HTMLAnchorElement[];
    expect(links.map((link) => link.textContent!.trim())).toEqual(['See CV', 'See handball CV']);
    expect(links.map((link) => !!link.querySelector('i.pi'))).toEqual([true, true]);
  });
});
