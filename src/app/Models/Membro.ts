export interface MembroListar {
    id?:number;
    nome: string;
    sobrenome: string;
    departamento: string;
    ativo: boolean;
    turno: string;
    dataDeCriacao?: string;
    dataDeAlteracao?: string;
}