export interface ApiResponse<T> {
    dados: T;
    mensagem: string;
    sucesso: boolean;
}