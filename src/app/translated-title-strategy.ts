import { inject, Injectable } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';

const SITE_NAME = 'Martin Nagy';

/** Route titles are translation keys; the page title follows the chosen language. */
@Injectable()
export class TranslatedTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly translate = inject(TranslateService);
  private subscription?: Subscription;

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.subscription?.unsubscribe();
    const key = this.buildTitle(snapshot);
    if (!key) {
      this.title.setTitle(SITE_NAME);
      return;
    }
    this.subscription = this.translate
      .stream(key)
      .subscribe((page) => this.title.setTitle(`${page} | ${SITE_NAME}`));
  }
}
