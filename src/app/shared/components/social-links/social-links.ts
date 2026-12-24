import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
@Component({
  selector: 'app-social-links',
  imports: [ButtonModule, TooltipModule, TranslateModule],
  templateUrl: './social-links.html',
  styleUrl: './social-links.css',
})
export class SocialLinks {}
