import { OnDestroy, signal, computed, effect, Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { DatePipe, DOCUMENT } from '@angular/common';
import { PageService } from '../services/page.service';
import { FormControl, FormGroup, ɵInternalFormsSharedModule } from '@angular/forms';
import { HomeService } from '../services/home.service';

declare global {
  interface Window {
    initializeDashboard?: () => void;
  }
}
@Component({
  selector: 'app-layout',
  styleUrl: '../../../public/assets/css/app.css',
  templateUrl: '../views/layout.html',
  imports: [MatBadgeModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    RouterOutlet,
    RouterLink,
    DatePipe,
    RouterLinkActive, ɵInternalFormsSharedModule],
})

export class LayoutComponent implements OnDestroy {
  public page = inject(PageService);
  private document = inject(DOCUMENT);
  public home = inject(HomeService);
  public date: number = Date.now();
  public mobileOpen = signal(false);
  public searchBarDisplay = signal(false);

  public btnCliente = '/home/perfil';
  public btnHome = '/home';
  public btnLogout = '';
  public btnPerfil = computed(
    () => '/home/perfil/' + (this.page.user()?.id ?? '')
  );

  public userNome = computed(() => this.page.user()?.nome ?? '');
  public userEmail = computed(() => this.page.user()?.email ?? '');

  public busca = signal('');
  public form = new FormGroup({
    formBusca: new FormControl(''),
  });


  constructor() {
    effect(() =>
      this.document.body.classList.toggle(
        'sidebar-minimized',
        this.page.minimized()
      )
    );
  }

  showSearchBar(value: boolean) {
    this.searchBarDisplay.set(value);
  }

  buscar() {
    if (this.form.value.formBusca != null)
      this.home.busca.set(this.form.value.formBusca);
    else
      this.home.busca.set('');
  }

  ngOnDestroy() {
    this.document.body.classList.remove('sidebar-minimized');
  }
}