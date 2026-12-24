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
}

interface CvEventResolved {
  name?: string;
  date?: string;
  description?: string;
  icon?: string;
  color?: string;
}

@Component({
  selector: 'app-it',
  standalone: true,
  imports: [TranslateModule, TimelineModule, CardModule, ScrollTop, RevealOnScroll],
  templateUrl: './it.html',
  styleUrl: './it.css',
})
export class It {
  protected readonly focusPageTop = focusPageTop;
  private translate = inject(TranslateService);

  private readonly itEventsKeys: CvEventKeys[] = [
    {
      nameKey: 'HOME.IT.EVENTS.DRIVING.NAME',
      dateKey: 'HOME.IT.EVENTS.DRIVING.DATE',
      descKey: 'HOME.IT.EVENTS.DRIVING.DESC',
      icon: 'pi pi-id-card',
      color: '#94a3b8',
    },
    {
      nameKey: 'HOME.IT.EVENTS.ENGLISH.NAME',
      dateKey: 'HOME.IT.EVENTS.ENGLISH.DATE',
      descKey: 'HOME.IT.EVENTS.ENGLISH.DESC',
      icon: 'pi pi-comments',
      color: '#10b981',
    },
    {
      nameKey: 'HOME.IT.EVENTS.BSC.NAME',
      dateKey: 'HOME.IT.EVENTS.BSC.DATE',
      descKey: 'HOME.IT.EVENTS.BSC.DESC',
      icon: 'pi pi-book',
      color: '#a855f7',
    },
    {
      nameKey: 'HOME.IT.EVENTS.INTERNSHIP.NAME',
      dateKey: 'HOME.IT.EVENTS.INTERNSHIP.DATE',
      descKey: 'HOME.IT.EVENTS.INTERNSHIP.DESC',
      icon: 'pi pi-cog',
      color: '#f59e0b',
    },
    {
      nameKey: 'HOME.IT.EVENTS.INGENIMIND.NAME',
      dateKey: 'HOME.IT.EVENTS.INGENIMIND.DATE',
      descKey: 'HOME.IT.EVENTS.INGENIMIND.DESC',
      icon: 'pi pi-briefcase',
      color: '#2563eb',
    },
  ];

  itEvents: CvEventResolved[] = [];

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
    this.itEvents = this.itEventsKeys.map((event) => this.resolveOne(event)).filter(this.notEmpty);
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
    };
  }

  private notEmpty(event: CvEventResolved): boolean {
    return !!(event.name || event.date || event.description);
  }
}
