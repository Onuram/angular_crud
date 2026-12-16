import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { LoginService } from '../services/login.service';
import { PageService } from '../services/page.service';
import { ClienteModel } from '../models/cliente.model';

@Component({
    selector: 'app-login',
    styleUrl: '../../../../assets/css/app.css',
    templateUrl: '../views/login.html',
    imports: [ReactiveFormsModule, RouterLink],
})


export class LoginComponent {
    private loginService = inject(LoginService);
    private page = inject(PageService);
    private router = inject(Router);
    private route = inject(ActivatedRoute);
    public btnCadastro = '/cadastro';
    public btnEsqueci = '';
    public btnLogin = '';
    public data?: ClienteModel;
    public form = new FormGroup({
        formEmail: new FormControl(''),
        formPassword: new FormControl(''),
    })
    error = signal('');

    constructor() {
        this.page.logout;
    }

    login() {
        this.error.set('');

        this.loginService.login(
            String(this.form.value.formEmail),
            String(this.form.value.formPassword)
        ).subscribe(res => {
            if (res.token && res.pessoa.length) {
                this.page.setToken(res.token);
                this.page.setUser(res.pessoa[0]);
                this.router.navigate(['/home']);
            } else {
                this.error.set('Verifique se o email e senha estão corretos');
            }
        });        

    }


}
