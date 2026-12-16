import { AfterViewInit, Component, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterOutlet } from '@angular/router';

declare global {
  interface Window {
    initializeDashboard?: () => void;
  }
}

@Component({
  selector: 'app-root',
  styleUrl: '../../public/assets/css/app.css',
  templateUrl: './app.html',
  imports: [RouterOutlet],

})
export class App implements AfterViewInit {
  private readonly platformId = inject(PLATFORM_ID);

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => window.initializeDashboard?.());
    }
  }
}

