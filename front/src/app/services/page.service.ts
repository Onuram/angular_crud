import { Service, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ClienteModel } from '../models/cliente.model';
import { HomeService } from '../services/home.service'

@Service()
export class PageService {
    private isBrowser: boolean = isPlatformBrowser(inject(PLATFORM_ID));
    title = signal('');
    sub = signal('');
    busca = signal('');
    home = inject(HomeService);

    private _user = signal<ClienteModel | null>(this.load());
    readonly user = this._user.asReadonly();
    private _minimized = signal<boolean>(this.loadMinimized());
    readonly minimized = this._minimized.asReadonly();

    private load(): ClienteModel | null {
        if (!this.isBrowser) return null;
        const s = localStorage.getItem('user');
        return s ? JSON.parse(s) : null;
    }

    private loadMinimized(): boolean {
        return this.isBrowser && localStorage.getItem('sidebar-minimized') === '1';
    }

    setUser(u: ClienteModel) {
        const usuario = { ...u, senha: '' };
        this._user.set(usuario);
        if (this.isBrowser) localStorage.setItem('user', JSON.stringify(usuario));
    }

    getUser(): ClienteModel | null {
        return this._user();
    }

    toggleSidebar() {
        this._minimized.update(v => !v);
        if (this.isBrowser)
            localStorage.setItem('sidebar-minimized', this._minimized() ? '1' : '0');
    }

    setToken(t: string) {
        if (this.isBrowser) localStorage.setItem('token', t);
    }
    
    getToken(): string | null {
        return this.isBrowser ? localStorage.getItem('token') : null;
    }

    logout() {
        this._user.set(null);
        if (this.isBrowser) {
            localStorage.removeItem('user');
            localStorage.removeItem('token');
        }
    }
}