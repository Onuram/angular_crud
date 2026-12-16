import { Component, inject, effect, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, switchMap } from 'rxjs';
import { PerfilService } from '../services/perfil.service';
import { PageService } from '../services/page.service';
import { LayoutComponent } from './layout.component';
import { ValidationService } from '../services/validation.service';

@Component({
  selector: 'app-badge',
  styleUrl: '../../../public/assets/css/app.css',
  templateUrl: '../views/perfil.html',
  imports: [ReactiveFormsModule, RouterLink],
})

export class PerfilComponent {
  private route = inject(ActivatedRoute);
  private perfilService = inject(PerfilService);
  private page = inject(PageService);
  private router = inject(Router);
  private layout = inject(LayoutComponent);
  private validator = inject(ValidationService)

  public btnBack = '/..'
  public isDisabled = false;
  public erro = signal('');

  private id = signal(0);
  private myAccount = signal(true);
  public data = toSignal(this.route.paramMap.pipe(
    map(params => Number(params.get('id'))),
    switchMap(id => this.perfilService.getData(id)),
    map(resposta => resposta.pessoa[0])));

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
    ]),
  })

  constructor() {
    this.page.title.set('Perfil');
    this.page.sub.set('');
    this.layout.showSearchBar(false);

    effect(() => {
      const c = this.data();
      if (c) {
        if (c.id != this.page.getUser()?.id)
          this.myAccount.set(false);
        this.id.set(Number(c.id));
        this.form.setValue({
          formEmail: String(c.email),
          formPassword: String(c.senha),
          formTelefone: String(c.telefone),
          formNome: String(c.nome)
        })
        this.form.controls.formEmail.disable();
        if (this.myAccount() || this.page.getUser()?.is_admin == 1) {
          this.form.controls.formNome.enable();
          this.form.controls.formTelefone.enable();
        } else {
          this.form.controls.formNome.disable();
          this.form.controls.formTelefone.disable();
        }
      }
    });
  };

  editar() {
    this.erro.set('');
    const error = this.validator.validar(this.form);
    const nome = String(this.form.value.formNome);
    const telefone = String(this.form.value.formTelefone);
    const senha = String(this.form.value.formPassword);
    if (error == '') {
      this.perfilService.editar(
        this.id(),
        nome,
        telefone,
        senha,
      ).subscribe((resposta) => {
        if (Boolean(resposta.success)) {
          const atual = this.page.getUser();
          if (atual && Number(atual.id) === this.id())
            this.page.setUser({ ...atual, nome, telefone });
          this.erro.set('Dados atualizados com sucessos');
          this.router.navigate(['/home']);
        } else
          this.erro.set('Falha ao atualizar dados');
      });
    } else
      this.erro.set(error);
  }

  deletar() {
    this.perfilService.deletar(this.id()).subscribe((resposta) => {
      if (Boolean(resposta.success)) {
        this.erro.set('Dados deletados com sucessos');
        if (this.myAccount()){
          this.page.logout();
          this.router.navigate(['']);
        }
        else
          this.router.navigate(['/..'])
      } else
        this.erro.set('Falha ao deletar dados');
    });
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