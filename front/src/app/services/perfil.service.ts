import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { ClienteModel } from '../models/cliente.model';

@Service()
export class PerfilService {
    private url = 'http://localhost/index.php/'
    private http = inject(HttpClient);

    getData(id: number) {
        return this.http.get<{ pessoa: ClienteModel[] }>(this.url + 'api/getCliente/' + id);
    }

    editar(id: number, nome: string, telefone:string, senha:string) {
        return this.http.get<{ success: boolean }>(this.url + 'api/editar/'+ id + '/' + nome + '/' 
             + telefone + '/' + senha);
    } 

    deletar(id: number) {
        return this.http.get<{ success: boolean }>(this.url + 'api/deletar/'+ id);
    }
}
