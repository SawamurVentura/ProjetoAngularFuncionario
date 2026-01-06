export interface Response<T> {
    dados: T;
    Mensagem: string;
    Sucesso: boolean;
}