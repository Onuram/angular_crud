import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, FormGroup, Validators } from '@angular/forms';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { CadastroService } from '../services/cadastro.service';
import { PageService } from '../services/page.service';
import { HttpUrlEncodingCodec } from '@angular/common/http';
import { ValidationService } from '../services/validation.service';

@Component({
    selector: 'app-cadastro',
    styleUrl: '../../../public/assets/css/app.css',
    templateUrl: '../views/cadastro.html',
    imports: [ReactiveFormsModule, RouterLink],
})

export class CadastroComponent {
    private cadastroService = inject(CadastroService);
    private page = inject(PageService);
    private router = inject(Router);
    private route = inject(ActivatedRoute);
    private validator = inject(ValidationService)
    public btnCadastro = '/cadastro';
    public btnVoltar = '';
    codec = new HttpUrlEncodingCodec;

    public form = new FormGroup({
        formEmail: new FormControl('', [
            Validators.required,
            Validators.email,
        ]),
        formTelefone: new FormControl('', [
            Validators.required,
        ]),
        formNome: new FormControl('', [
            Validators.required,
            Validators.minLength(4),
        ]),
        formPassword: new FormControl('', [
            Validators.required,
            Validators.minLength(8),
            this.validator.hasUppercase,
            this.validator.hasLowercase,
            this.validator.hasNumber,
            this.validator.matchValidator('formConfirmPassword',true)
        ]),
        formConfirmPassword: new FormControl('',[
            Validators.required,
            this.validator.matchValidator('formPassword')
        ]),
    })
    erro = signal('');

    cadastrar() {
        this.erro.set('');
        const error = this.validator.validar(this.form);

        if (error == '') {
            this.cadastroService.cadastrar(
                this.ngEncode(String(this.form.value.formNome)),
                this.ngEncode(String(this.form.value.formEmail)),
                this.ngEncode(String(this.form.value.formTelefone)),
                this.ngEncode(String(this.form.value.formPassword))
            ).subscribe((resposta) => {
                if (Boolean(resposta.isValid)) {
                    this.router.navigate(['..'], { relativeTo: this.route });
                } else
                    this.erro.set('Email ja cadastrado');
            });
        } else
            this.erro.set(error);
    } 

    ngEncode(param: string) {
        return encodeURIComponent(param);
    }

    mascaraTelefone(event: Event) {
        const input = event.target as HTMLInputElement;
        let v = input.value.replace(/\D/g, '').slice(0, 11);
        if (v.length > 10) v = v.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, '($1)$2-$3');
        else if (v.length > 6) v = v.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1)$2-$3');
        else if (v.length > 2) v = v.replace(/^(\d{2})(\d{0,5}).*/, '($1)$2');
        else if (v.length > 0) v = '(' + v;
        this.form.controls.formTelefone.setValue(v);
    }

}
