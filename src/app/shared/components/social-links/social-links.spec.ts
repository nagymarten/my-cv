import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SocialLinks } from './social-links';

describe('SocialLinks', () => {
  let component: SocialLinks;
  let fixture: ComponentFixture<SocialLinks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SocialLinks],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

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

  it('links LinkedIn to the real profile', () => {
    const linkedIn = fixture.nativeElement.querySelector('a[aria-label="LinkedIn"]');

    expect(linkedIn.getAttribute('href')).toBe('https://www.linkedin.com/in/nagymarten/');
  });
});
