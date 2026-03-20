export type EventoTipo = 'colisao' | 'pane' | 'terceiro' | 'roubo';
export type StatusAprovacao = 'pendente' | 'visualizado' | 'aprovado' | 'reprovado';
export type ColunaTipo =
  | 'evento_aberto'
  | 'vistoria_inicial'
  | 'orcamento'
  | 'regulagem'
  | 'execucao'
  | 'negociacao_minuta'
  | 'avaliacao_final';

export interface Aprovacao {
  nivel: 'vistoriador' | 'gestor' | 'supervisor';
  responsavel: string;
  status: StatusAprovacao;
  data?: string;
  obs?: string;
}

export interface ItemChecklist {
  id: string;
  descricao: string;
  marcado: boolean;
  peca?: string;
  valorPeca?: number;
  valorMaoDeObra?: number;
}

export interface Foto {
  id: string;
  url: string;
  legenda: string;
  tipo: 'antes' | 'durante' | 'depois' | 'vistoria';
}

export interface ItemOrcamento {
  id: string;
  descricao: string;
  tipo: 'peca' | 'servico';
  valorUnitario: number;
  valorMaoDeObra?: number;
  quantidade: number;
}

export interface NotaMinuta {
  data: string;
  responsavel: string;
  propostaOficina: number;
  contrapropostaAssociacao: number;
  resultado?: string;
  status: 'em_andamento' | 'acordo' | 'sem_acordo';
}

export interface AvaliacaoGestor {
  agilidade?: number;
  negociacao?: number;
  controleProcesso?: number;
  qualidadeAcompanhamento?: number;
  aprovado?: boolean;
  observacao?: string;
  avaliador?: string;
}

export interface Card {
  id: string;
  protocolo: string;
  beneficiario: string;
  placa: string;
  veiculo: string;
  tipoEvento: EventoTipo;
  dataEvento: string;
  coluna: ColunaTipo;
  aprovacoes: Aprovacao[];
  checklist: ItemChecklist[];
  fotos: Foto[];
  orcamento: ItemOrcamento[];
  notaMinuta?: NotaMinuta;
  avaliacao?: AvaliacaoGestor;
  oficina?: string;
  prazoServico?: string;
  observacoes?: string;
  valor?: number;
}
