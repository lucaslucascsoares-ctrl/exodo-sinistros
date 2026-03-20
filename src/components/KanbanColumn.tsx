import React from 'react';
import { Card } from '../types';
import KanbanCard from './KanbanCard';

interface Props {
  id: string;
  label: string;
  cor: string;
  cards: Card[];
  onCardClick: (card: Card) => void;
}

export default function KanbanColumn({ label, cor, cards, onCardClick }: Props) {
  return (
    <div style={{
      minWidth: 230,
      maxWidth: 260,
      flex: '0 0 240px',
      display: 'flex',
      flexDirection: 'column',
      gap: 0,
    }}>
      {/* Header da coluna */}
      <div style={{
        padding: '8px 12px',
        borderRadius: '6px 6px 0 0',
        background: cor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 1,
      }}>
        <span style={{ color: '#fff', fontSize: 12, fontWeight: 700 }}>{label}</span>
        <span style={{
          background: 'rgba(255,255,255,0.25)',
          color: '#fff', fontSize: 11, fontWeight: 700,
          padding: '1px 8px', borderRadius: 20,
        }}>{cards.length}</span>
      </div>

      {/* Cards */}
      <div style={{
        flex: 1,
        background: '#f4f5f7',
        borderRadius: '0 0 6px 6px',
        padding: 8,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        minHeight: 120,
      }}>
        {cards.map(card => (
          <KanbanCard
            key={card.id}
            card={card}
            onClick={() => onCardClick(card)}
          />
        ))}
        {cards.length === 0 && (
          <div style={{
            fontSize: 11, color: '#bbb', textAlign: 'center',
            padding: '20px 0', fontStyle: 'italic',
          }}>nenhum encontrado</div>
        )}
      </div>
    </div>
  );
}
