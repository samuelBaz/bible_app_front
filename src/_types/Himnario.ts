export interface EstrofaType {
    id: number;
    numero: number;
    texto: string;
    es_coro: boolean;
}

export interface HimnoType {
    id: number;
    titulo: string;
    numero: number;
    himnario: string;
    estrofas: EstrofaType[];
} 