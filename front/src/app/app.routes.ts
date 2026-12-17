import { Routes } from '@angular/router';
import { HomeComponent } from './components/home.component';
import { PerfilComponent } from './components/perfil.component';
import { LayoutComponent } from './components/layout.component';
import { LoginComponent } from './components/login.component';
import { CadastroComponent } from './components/cadastro.component';
import { logged, unlogged } from './security/guards/auth.guard';

export const routes: Routes = [
    {
        path: 'home', component: LayoutComponent,
        canActivate: [logged],
        children: [
            { path: '', component: HomeComponent, title: 'Home', data: { title: 'Home' } },
            { path: 'perfil/:id', component: PerfilComponent, data: { title: 'Perfil' } },
        ]
    },
    
    { 
        path: '', 
        component: LoginComponent, 
        canActivate: [unlogged], 
        data: { title: 'Login' } 
    },

    { 
        path: 'cadastro', 
        component: CadastroComponent,
        canActivate: [unlogged], 
        data: { title: 'Cadastro' } 
    },
];