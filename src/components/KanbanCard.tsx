import React from 'react';
import { Card } from '../types';
import { AlertTriangle, CheckSquare, Camera, DollarSign } from 'lucide-react';

interface Props {
  card: Card;
  onClick: () => void;
}

const TIPO_CONFIG: Record<string, { label: string; cor: string; bg: string }> = {
  colisao:  { label: 'Colisão',     cor: '#c0392b', bg: '#fdf0ef' },
  pane:     { label: 'Pane',        cor: '#2980b9', bg: '#e8f4fd' },
  terceiro: { label: 'Terceiro',    cor: '#16a085', bg: '#e8f8f5' },
  roubo:    { label: 'Roubo/Furto', cor: '#8e44ad', bg: '#f5eef8' },
};

const APROVACAO_COR: Record<string, string> = {
  pendente:    '#ccc',
  visualizado: '#e67e22',
  aprovado:    '#27ae60',
  reprovado:   '#c0392b',
};

export default function KanbanCard({ card, onClick }: Props) {
  const tipo = TIPO_CONFIG[card.tipoEvento];
  const checkDone = card.checklist.filter(c => c.marcado).length;
  const totalOrcamento = card.orcamento.reduce(
    (acc, i) => acc + i.valorUnitario * i.quantidade + (i.valorMaoDeObra || 0), 0
  );

  return (
    <div
      onClick={onClick}
      style={{
        background: '#fff',
        border: '1px solid #e8e8e8',
        borderLeft: card.tipoEvento === 'colisao' ? '3px solid #c0392b' : '1px solid #e8e8e8',
        borderRadius: 6,
        padding: '12px 14px',
        cursor: 'pointer',
        transition: 'box-shadow 0.15s, transform 0.1s',
        userSelect: 'none',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = '0 3px 12px rgba(0,0,0,0.12)';
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
        (e.currentTarget as HTMLElement).style.transform = 'none';
      }}
    >
      {/* Cabeçalho */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#2c3e50', lineHeight: 1.3, flex: 1 }}>
          {card.beneficiario}
        </div>
        <span style={{
          fontSize: 10, padding: '2px 8px', borderRadius: 20,
          background: tipo.bg, color: tipo.cor, fontWeight: 700, marginLeft: 6, flexShrink: 0,
        }}>{tipo.label}</span>
      </div>

      {/* Data */}
      <div style={{ fontSize: 11, color: '#aaa', marginBottom: 6 }}>{card.dataEvento}</div>

      {/* Placa + veículo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
        <span style={{
          fontFamily: 'monospace', fontSize: 11, fontWeight: 700,
          background: '#f0f0f0', padding: '2px 7px', borderRadius: 4, color: '#2c3e50',
        }}>{card.placa}</span>
        <span style={{ fontSize: 11, color: '#666', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {card.veiculo}
        </span>
      </div>

      {/* Alerta colisão */}
      {card.tipoEvento === 'colisao' && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 5,
          background: '#fdf0ef', border: '1px solid #f5c6c6',
          borderRadius: 5, padding: '4px 8px', marginBottom: 8,
          fontSize: 10, color: '#c0392b', fontWeight: 600,
        }}>
          <AlertTriangle size={11} />
          Gestor obrigatório
        </div>
      )}

      {/* Indicadores */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
        {card.checklist.length > 0 && (
          <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 10, color: checkDone === card.checklist.length ? '#27ae60' : '#888' }}>
            <CheckSquare size={11} />
            {checkDone}/{card.checklist.length}
          </span>
        )}
        {card.fotos.length > 0 && (
          <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 10, color: '#888' }}>
            <Camera size={11} />
            {card.fotos.length}
          </span>
        )}
        {totalOrcamento > 0 && (
          <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 10, color: '#27ae60', fontWeight: 600 }}>
            <DollarSign size={11} />
            R$ {totalOrcamento.toLocaleString('pt-BR')}
          </span>
        )}
      </div>

      {/* Aprovações dots */}
      <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
        {card.aprovacoes.map((ap, i) => (
          <div
            key={i}
            title={`${ap.nivel}: ${ap.status}${ap.responsavel ? ' — ' + ap.responsavel : ''}`}
            style={{
              width: 9, height: 9, borderRadius: '50%',
              background: APROVACAO_COR[ap.status],
            }}
          />
        ))}
        {card.notaMinuta && (
          <span style={{
            fontSize: 9, padding: '1px 6px', borderRadius: 10,
            background: '#e8eaf6', color: '#5c6bc0', fontWeight: 600, marginLeft: 4,
          }}>MINUTA</span>
        )}
        {card.avaliacao && (
          <span style={{
            fontSize: 9, padding: '1px 6px', borderRadius: 10,
            background: card.avaliacao.aprovado ? '#eafaf1' : '#fdf0ef',
            color: card.avaliacao.aprovado ? '#27ae60' : '#c0392b',
            fontWeight: 600, marginLeft: 4,
          }}>{card.avaliacao.aprovado ? '✓ APROVADO' : '⚠ REVISÃO'}</span>
        )}
      </div>
    </div>
  );
}
