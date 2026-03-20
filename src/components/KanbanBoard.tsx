import React, { useState } from 'react';
import { Card, ColunaTipo } from '../types';
import { COLUNAS_CONFIG, MOCK_CARDS } from '../data/mock';
import KanbanColumn from './KanbanColumn';
import CardModal from './CardModal';
import { Search, Bell, ChevronDown } from 'lucide-react';

export default function KanbanBoard() {
  const [cards] = useState<Card[]>(MOCK_CARDS);
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [busca, setBusca] = useState('');
  const [filtroTipo, setFiltroTipo] = useState('todos');

  const filtrados = cards.filter(card => {
    const matchBusca = busca === '' ||
      card.beneficiario.toLowerCase().includes(busca.toLowerCase()) ||
      card.placa.toLowerCase().includes(busca.toLowerCase()) ||
      card.veiculo.toLowerCase().includes(busca.toLowerCase());
    const matchTipo = filtroTipo === 'todos' || card.tipoEvento === filtroTipo;
    return matchBusca && matchTipo;
  });

  const cardsByColuna = (coluna: ColunaTipo) =>
    filtrados.filter(c => c.coluna === coluna);

  return (
    <div style={{ fontFamily: 'Segoe UI, system-ui, sans-serif', minHeight: '100vh', background: '#f0f2f5' }}>

      {/* Header — igual ao CRM Êxodo */}
      <div style={{
        background: '#c0392b',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        height: 52,
        gap: 32,
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>
        {/* Logo */}
        <div style={{
          background: 'rgba(255,255,255,0.15)',
          borderRadius: 6,
          padding: '4px 12px',
          color: '#fff',
          fontWeight: 800,
          fontSize: 14,
          letterSpacing: 1,
          border: '1px solid rgba(255,255,255,0.25)',
        }}>ÊXODO</div>

        {/* Nav */}
        {['Pipeline', 'Contatos', 'Atividades', 'Minha conta', 'Relatórios', 'Financeiro', 'Minha empresa', 'Ferramentas'].map(item => (
          <span key={item} style={{
            color: 'rgba(255,255,255,0.85)',
            fontSize: 13,
            cursor: 'pointer',
            fontWeight: item === 'Pipeline' ? 700 : 400,
            borderBottom: item === 'Pipeline' ? '2px solid #fff' : 'none',
            paddingBottom: item === 'Pipeline' ? 2 : 0,
            display: item === 'Relatórios' ? 'flex' : 'block',
            alignItems: 'center',
            gap: 3,
          }}>
            {item}
            {item === 'Relatórios' && <ChevronDown size={12} />}
          </span>
        ))}

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
          <Bell size={18} color="rgba(255,255,255,0.8)" />
          <div style={{
            width: 30, height: 30, borderRadius: '50%',
            background: 'rgba(255,255,255,0.25)',
            color: '#fff', fontWeight: 700, fontSize: 13,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>JL</div>
        </div>
      </div>

      {/* Sub-header: título + busca + botão */}
      <div style={{
        background: '#fff',
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        borderBottom: '1px solid #e8e8e8',
      }}>
        <div>
          <h1 style={{ fontSize: 18, fontWeight: 700, color: '#2c3e50', margin: 0 }}>
            Gestão de Sinistros
          </h1>
          <div style={{ fontSize: 11, color: '#aaa', marginTop: 1 }}>
            {filtrados.length} protocolo{filtrados.length !== 1 ? 's' : ''} encontrado{filtrados.length !== 1 ? 's' : ''}
          </div>
        </div>

        {/* Busca */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: '#f8f9fa', border: '1px solid #e0e0e0',
          borderRadius: 6, padding: '6px 12px', flex: 1, maxWidth: 340,
        }}>
          <Search size={14} color="#aaa" />
          <input
            value={busca}
            onChange={e => setBusca(e.target.value)}
            placeholder="Buscar por nome, placa ou veículo..."
            style={{
              border: 'none', background: 'none', outline: 'none',
              fontSize: 13, color: '#2c3e50', width: '100%',
            }}
          />
        </div>

        {/* Filtro tipo */}
        <select
          value={filtroTipo}
          onChange={e => setFiltroTipo(e.target.value)}
          style={{
            border: '1px solid #e0e0e0', borderRadius: 6, padding: '6px 12px',
            fontSize: 13, color: '#2c3e50', background: '#f8f9fa', cursor: 'pointer',
          }}
        >
          <option value="todos">Todos os tipos</option>
          <option value="colisao">Colisão</option>
          <option value="pane">Pane</option>
          <option value="terceiro">Terceiro</option>
          <option value="roubo">Roubo/Furto</option>
        </select>

        <button style={{
          background: '#c0392b', color: '#fff',
          border: 'none', borderRadius: 6,
          padding: '8px 20px', fontSize: 13, fontWeight: 700,
          cursor: 'pointer', marginLeft: 'auto',
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          + Novo Evento
        </button>
      </div>

      {/* Kanban */}
      <div style={{
        display: 'flex',
        gap: 12,
        padding: '16px 24px',
        overflowX: 'auto',
        minHeight: 'calc(100vh - 116px)',
        alignItems: 'flex-start',
      }}>
        {COLUNAS_CONFIG.map(col => (
          <KanbanColumn
            key={col.id}
            id={col.id}
            label={col.label}
            cor={col.cor}
            cards={cardsByColuna(col.id as ColunaTipo)}
            onCardClick={card => setSelectedCard(card)}
          />
        ))}
      </div>

      {/* Modal */}
      {selectedCard && (
        <CardModal
          card={selectedCard}
          onClose={() => setSelectedCard(null)}
        />
      )}
    </div>
  );
}
