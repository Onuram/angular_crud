import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class CadastroService {
    private url = 'http://localhost/index.php/'
    private http = inject(HttpClient);

    cadastrar(nome: string, email: string, telefone:string, senha:string) {
        return this.http.get<{ isValid: boolean }>(this.url + 'apiOpen/cadastrar/' + nome + '/' 
            + email + '/' + telefone + '/' + senha);
    }
} 