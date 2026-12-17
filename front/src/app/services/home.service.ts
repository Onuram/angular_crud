import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { ClienteModel } from '../models/cliente.model';

@Service()
export class HomeService {
    private url = 'http://localhost/index.php/'
    private http = inject(HttpClient);
    public busca = signal('');
    public displayCard = signal(false);

    buscar(){
        if(this.busca() == ''){
            return this.getData();
        }else
            return this.getBusca(this.busca());
    }
    
    getData() { 
        return this.http.get<{ pessoa: ClienteModel[] }>(this.url + 'api/getData');
    }

    getBusca(busca: string){
        return this.http.get<{ pessoa: ClienteModel[] }>(this.url + 'api/listarBusca/' + busca);
    }
} 