import { Component, inject, computed, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { HomeService } from '../services/home.service';
import { RouterLink } from '@angular/router';
import { PageService } from '../services/page.service';
import { LayoutComponent } from './layout.component';
import { MatTableModule } from '@angular/material/table'

@Component({
    selector: 'app-home',
    styleUrl: '../../../public/assets/css/app.css',
    templateUrl: '../views/home.html',
    imports: [MatButtonModule, MatCardModule, AsyncPipe, RouterLink, MatTableModule],
})

export class HomeComponent {
    home = inject(HomeService);
    page = inject(PageService);
    layout = inject(LayoutComponent);
    data = computed(() => {
        return this.home.buscar();
    });
    displayedColumns: string[] = ['nome', 'email' , 'telefone'];

    constructor() {
        this.page.title.set('Home');
        this.page.sub.set('Usuários cadastrados');
        this.layout.showSearchBar(true);
    }

}



