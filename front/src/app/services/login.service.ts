import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { ClienteModel } from '../models/cliente.model';

@Service()
export class LoginService {
    private url = 'http://localhost/index.php/'
    private http = inject(HttpClient);

    login(email: string, senha: string) {
        return this.http.get<{ pessoa: ClienteModel[]; token?: string }>
            (this.url + 'apiopen/login/' + email + '/' + senha);
    }
}
