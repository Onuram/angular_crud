import { Service } from '@angular/core';
import { AbstractControl, FormGroup, ValidationErrors, ValidatorFn } from '@angular/forms';

@Service()
export class ValidationService {

    validar(form: FormGroup) {
        var erro = '';
        //Nome
        if (form.controls['formNome']) {
            if (form.controls['formNome'].hasError('minlength')) {
                erro = erro + 'Nome deve ter no minimo 4 caracteres\n';
            }
            if (form.controls['formNome'].hasError('required')) {
                erro = erro + 'Nome deve ser informado\n';
            }
        }

        //Email
        if (form.controls['formEmail']) {
            if (form.controls['formEmail'].hasError('required')) {
                erro = erro + 'Email deve ser informado\n';
            }
            if (form.controls['formEmail'].hasError('email')) {
                erro = erro + 'Email invalido\n';
            }

            //Telefone
            if (form.controls['formTelefone'].hasError('required')) {
                erro = erro + 'Telefone deve ser informado\n';
            }
        }

        //Senha
        if (form.controls['formPassword']) {
            if (form.controls['formPassword'].hasError('minlength')) {
                erro = erro + ' Senha deve ter no minimo 8 caracteres\n';
            }
            if (form.controls['formPassword'].hasError('required')) {
                erro = erro + ' Senha deve ser informada\n';
            }
            if (form.controls['formPassword'].hasError('uppercase')) {
                erro = erro + ' Senha deve conter ao menos uma letra maiuscula\n';
            }
            if (form.controls['formPassword'].hasError('lowercase')) {
                erro = erro + ' Senha deve conter ao menos uma letra minuscula\n';
            }
            if (form.controls['formPassword'].hasError('number')) {
                erro = erro + ' Senha deve conter ao menos um numero\n';
            }
        }

        //Confirmar Senha
        if (form.controls['formConfirmPassword']) {
            if (form.controls['formConfirmPassword'].hasError('matching')) {
                erro = erro + ' Senhas devem coincidir\n';
            }
        }

        return erro;
    }

    hasUppercase(control: AbstractControl) {
        const value = control.value;
        if (value && !/[A-Z]/.test(value)) {
            return { uppercase: true };
        }
        return null;
    }

    hasLowercase(control: AbstractControl) {
        const value = control.value;
        if (value && !/[a-z]/.test(value)) {
            return { lowercase: true };
        }
        return null;
    }

    hasNumber(control: AbstractControl) {
        const value = control.value;
        if (value && !/\d/.test(value)) {
            return { number: true };
        }
        return null;
    }

    hasSpecialCharacter(control: AbstractControl) {
        const value = control.value;
        if (value && !/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
            return { specialCharacter: true };
        }
        return null;
    }

    matchValidator(matchTo: string, reverse?: boolean): ValidatorFn {
        return (control: AbstractControl):
            ValidationErrors | null => {
            if (control.parent && reverse) {
                const c = (control.parent?.controls as any)[matchTo];
                if (c) {
                    c.updateValueAndValidity();
                }
                return null;
            }
            return !!control.parent &&
                !!control.parent.value &&
                control.value ===
                (control.parent?.controls as any)[matchTo].value
                ? null
                : { matching: true };
        };
    }
}
