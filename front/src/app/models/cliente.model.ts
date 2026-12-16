export class ClienteModel {
        constructor(
                public id: number,
                public nome: string,
                public email: string,
                public telefone: string,
                public senha: string,
                public criado_em: string,
                public edit: number,
                public is_admin: number,
                public is_active: number,
        ) { }
}
