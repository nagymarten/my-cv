import { Component, inject } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { TimelineModule } from 'primeng/timeline';
import { CardModule } from 'primeng/card';
import { ScrollTop } from 'primeng/scrolltop';
import { RevealOnScroll } from '../reveal-on-scroll';
import { focusPageTop } from '../../focus-page-top';

interface CvEventKeys {
  nameKey?: string;
  dateKey?: string;
  descKey?: string;
  icon?: string;
  color?: string;
  image?: string;
}

interface CvEventResolved {
  name?: string;
  date?: string;
  description?: string;
  icon?: string;
  color?: string;
  image?: string;
}

@Component({
  selector: 'app-handball',
  standalone: true,
  imports: [TranslateModule, TimelineModule, CardModule, ScrollTop, RevealOnScroll],
  templateUrl: './handball.html',
  styleUrl: './handball.css',
})
export class Handball {
  protected readonly focusPageTop = focusPageTop;
  private translate = inject(TranslateService);

  private readonly handballEventsKeys: CvEventKeys[] = [
    {
      nameKey: 'HOME.HANDBALL.EVENTS.VALUR.NAME',
      dateKey: 'HOME.HANDBALL.EVENTS.VALUR.DATE',
      descKey: 'HOME.HANDBALL.EVENTS.VALUR.DESC',
      icon: 'pi pi-trophy',
      color: '#06b6d4',
      image: 'assets/images/valur.jpg',
    },
    {
      nameKey: 'HOME.HANDBALL.EVENTS.GUMMERSBACH.NAME',
      dateKey: 'HOME.HANDBALL.EVENTS.GUMMERSBACH.DATE',
      descKey: 'HOME.HANDBALL.EVENTS.GUMMERSBACH.DESC',
      icon: 'pi pi-star',
      color: '#3b82f6',
    },
    {
      nameKey: 'HOME.HANDBALL.EVENTS.SZEGED.NAME',
      dateKey: 'HOME.HANDBALL.EVENTS.SZEGED.DATE',
      descKey: 'HOME.HANDBALL.EVENTS.SZEGED.DESC',
      icon: 'pi pi-flag',
      color: '#8b5cf6',
    },
    {
      nameKey: 'HOME.HANDBALL.EVENTS.FREDERICIA.NAME',
      dateKey: 'HOME.HANDBALL.EVENTS.FREDERICIA.DATE',
      descKey: 'HOME.HANDBALL.EVENTS.FREDERICIA.DESC',
      icon: 'pi pi-send',
      color: '#ef4444',
    },
    {
      nameKey: 'HOME.HANDBALL.EVENTS.OV_HELSINGBORG.NAME',
      dateKey: 'HOME.HANDBALL.EVENTS.OV_HELSINGBORG.DATE',
      icon: 'pi pi-shield',
      color: '#16a34a',
    },
  ];

  handballEvents: CvEventResolved[] = [];

  constructor() {
    this.resolveAll();
    this.translate.onLangChange.subscribe(() => this.resolveAll());
  }

  private tin(optKey?: string): string | undefined {
    if (!optKey) return undefined;
    const value = this.translate.instant(optKey);
    return value && value !== optKey ? value : undefined;
  }

  private resolveAll(): void {
    this.handballEvents = this.handballEventsKeys
      .map((event) => this.resolveOne(event))
      .filter(this.notEmpty);
  }

  private resolveOne(event: CvEventKeys): CvEventResolved {
    const name = this.tin(event.nameKey);
    const date = this.tin(event.dateKey);
    const description = this.tin(event.descKey);

    return {
      ...(name ? { name } : {}),
      ...(date ? { date } : {}),
      ...(description ? { description } : {}),
      ...(event.icon ? { icon: event.icon } : {}),
      ...(event.color ? { color: event.color } : {}),
      ...(event.image ? { image: event.image } : {}),
    };
  }

  private notEmpty(event: CvEventResolved): boolean {
    return !!(event.name || event.date || event.description || event.image);
  }
}
