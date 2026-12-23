import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import { Projects } from './projects';

describe('Projects', () => {
  it('says that there are no projects in the current language', async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
      providers: [provideZonelessChangeDetection(), provideTranslateService()],
    }).compileComponents();
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('de', { PROJECTS: { EMPTY: 'Noch keine Projekte' } });
    translate.use('de');

    const fixture = TestBed.createComponent(Projects);
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('h1').textContent.trim()).toBe(
      'Noch keine Projekte',
    );
  });
});
