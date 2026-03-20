import React, { useState } from 'react';
import { Card, ItemChecklist, ItemOrcamento } from '../types';
import {
  X, FileText, Car, Calendar, Hash, Building2, Clock,
  CheckSquare, Square, Camera, DollarSign, MessageSquare,
  Star, ChevronDown, ChevronUp, AlertTriangle, User, Shield
} from 'lucide-react';

interface Props {
  card: Card;
  onClose: () => void;
}

const TIPO_LABEL: Record<string, { label: string; cor: string }> = {
  colisao:  { label: 'Colisão',       cor: '#c0392b' },
  pane:     { label: 'Pane',          cor: '#2980b9' },
  terceiro: { label: 'Terceiro',      cor: '#16a085' },
  roubo:    { label: 'Roubo/Furto',   cor: '#8e44ad' },
};

const STATUS_APROVACAO: Record<string, { label: string; cor: string; bg: string }> = {
  pendente:    { label: 'Pendente',              cor: '#888',    bg: '#f0f0f0' },
  visualizado: { label: 'Visualizado',           cor: '#e67e22', bg: '#fef3e2' },
  aprovado:    { label: 'Aprovado',              cor: '#27ae60', bg: '#eafaf1' },
  reprovado:   { label: 'Reprovado / Revisão',   cor: '#c0392b', bg: '#fdf0ef' },
};

const NIVEL_LABEL: Record<string, string> = {
  vistoriador: 'Vistoriador',
  gestor:      'Gestor',
  supervisor:  'Supervisor / Gerente',
};

function Section({ title, icon, children, defaultOpen = true }: {
  title: string; icon: React.ReactNode; children: React.ReactNode; defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ borderBottom: '1px solid #eee', marginBottom: 0 }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: 8,
          padding: '12px 0', background: 'none', border: 'none', cursor: 'pointer',
          fontWeight: 600, fontSize: 13, color: '#2c3e50',
        }}
      >
        <span style={{ color: '#c0392b' }}>{icon}</span>
        {title}
        <span style={{ marginLeft: 'auto', color: '#aaa' }}>
          {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </span>
      </button>
      {open && <div style={{ paddingBottom: 16 }}>{children}</div>}
    </div>
  );
}

function Badge({ label, cor, bg }: { label: string; cor: string; bg: string }) {
  return (
    <span style={{
      display: 'inline-block', padding: '3px 10px', borderRadius: 20,
      fontSize: 11, fontWeight: 600, color: cor, background: bg,
    }}>{label}</span>
  );
}

function Stars({ value }: { value?: number }) {
  return (
    <span style={{ display: 'flex', gap: 2 }}>
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={13} fill={i <= (value||0) ? '#f39c12' : 'none'} color={i <= (value||0) ? '#f39c12' : '#ddd'} />
      ))}
    </span>
  );
}

export default function CardModal({ card, onClose }: Props) {
  const tipo = TIPO_LABEL[card.tipoEvento];
  const totalOrcamento = card.orcamento.reduce(
    (acc, i) => acc + i.valorUnitario * i.quantidade + (i.valorMaoDeObra || 0), 0
  );
  const checklistConcluidos = card.checklist.filter(c => c.marcado).length;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)',
        zIndex: 1000, display: 'flex', justifyContent: 'flex-end',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: 520, height: '100vh', background: '#fff',
          overflowY: 'auto', boxShadow: '-4px 0 24px rgba(0,0,0,0.15)',
          display: 'flex', flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div style={{
          background: '#c0392b', color: '#fff', padding: '16px 20px',
          display: 'flex', alignItems: 'flex-start', gap: 12, flexShrink: 0,
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{
                background: 'rgba(255,255,255,0.2)', padding: '2px 10px',
                borderRadius: 20, fontSize: 11, fontWeight: 600,
              }}>{card.protocolo}</span>
              <span style={{
                background: tipo.cor === '#c0392b' ? 'rgba(255,255,255,0.25)' : tipo.cor,
                padding: '2px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700,
              }}>{tipo.label}</span>
              {card.tipoEvento === 'colisao' && (
                <span style={{
                  background: '#fff', color: '#c0392b',
                  padding: '2px 8px', borderRadius: 20, fontSize: 10, fontWeight: 800,
                  display: 'flex', alignItems: 'center', gap: 4,
                }}>
                  <AlertTriangle size={10} /> GESTOR OBRIGATÓRIO
                </span>
              )}
            </div>
            <div style={{ fontSize: 17, fontWeight: 700 }}>{card.beneficiario}</div>
            <div style={{ fontSize: 13, opacity: 0.85, marginTop: 2 }}>
              {card.placa} · {card.veiculo}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.2)', border: 'none', color: '#fff',
              borderRadius: '50%', width: 30, height: 30, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          ><X size={16} /></button>
        </div>

        {/* Body */}
        <div style={{ padding: '0 20px', flex: 1 }}>

          {/* Dados gerais */}
          <Section title="Dados do evento" icon={<FileText size={15} />}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                { icon: <Calendar size={13}/>, label: 'Data', value: card.dataEvento },
                { icon: <Hash size={13}/>, label: 'Protocolo', value: card.protocolo },
                { icon: <Car size={13}/>, label: 'Placa', value: card.placa },
                { icon: <Car size={13}/>, label: 'Veículo', value: card.veiculo },
                card.oficina ? { icon: <Building2 size={13}/>, label: 'Oficina', value: card.oficina } : null,
                card.prazoServico ? { icon: <Clock size={13}/>, label: 'Prazo', value: card.prazoServico } : null,
              ].filter(Boolean).map((item: any, i) => (
                <div key={i} style={{
                  background: '#f8f9fa', borderRadius: 8, padding: '8px 12px',
                }}>
                  <div style={{ fontSize: 10, color: '#888', marginBottom: 3, display: 'flex', alignItems: 'center', gap: 4 }}>
                    {item.icon}{item.label}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#2c3e50' }}>{item.value}</div>
                </div>
              ))}
            </div>
            {card.observacoes && (
              <div style={{
                marginTop: 10, background: '#fffbf0', border: '1px solid #fdebd0',
                borderRadius: 8, padding: '8px 12px', fontSize: 12, color: '#7d6608',
              }}>
                {card.observacoes}
              </div>
            )}
          </Section>

          {/* Aprovações */}
          <Section title="Aprovações" icon={<Shield size={15} />}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {card.aprovacoes.map((ap, i) => {
                const s = STATUS_APROVACAO[ap.status];
                return (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '8px 12px', borderRadius: 8, background: s.bg,
                    border: `1px solid ${s.cor}33`,
                  }}>
                    <User size={14} color={s.cor} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: '#2c3e50' }}>
                        {NIVEL_LABEL[ap.nivel]}
                        {ap.responsavel && <span style={{ fontWeight: 400, color: '#666' }}> — {ap.responsavel}</span>}
                      </div>
                      {ap.obs && <div style={{ fontSize: 11, color: '#888', marginTop: 2 }}>{ap.obs}</div>}
                    </div>
                    <Badge label={s.label} cor={s.cor} bg={s.bg} />
                    {ap.data && <span style={{ fontSize: 10, color: '#aaa' }}>{ap.data}</span>}
                  </div>
                );
              })}
            </div>
          </Section>

          {/* Checklist de vistoria */}
          <Section title={`Checklist de vistoria (${checklistConcluidos}/${card.checklist.length})`} icon={<CheckSquare size={15} />} defaultOpen={card.checklist.length > 0}>
            {card.checklist.length === 0 ? (
              <div style={{ fontSize: 12, color: '#aaa', fontStyle: 'italic' }}>Checklist ainda não preenchido pelo técnico.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {card.checklist.map((item: ItemChecklist) => (
                  <div key={item.id} style={{
                    display: 'flex', alignItems: 'flex-start', gap: 10,
                    padding: '8px 12px', borderRadius: 8,
                    background: item.marcado ? '#eafaf1' : '#f8f9fa',
                    border: `1px solid ${item.marcado ? '#a9dfbf' : '#eee'}`,
                  }}>
                    {item.marcado
                      ? <CheckSquare size={15} color="#27ae60" style={{ flexShrink: 0, marginTop: 1 }} />
                      : <Square size={15} color="#bbb" style={{ flexShrink: 0, marginTop: 1 }} />
                    }
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: '#2c3e50' }}>{item.descricao}</div>
                      {item.peca && (
                        <div style={{ fontSize: 11, color: '#666', marginTop: 2 }}>
                          {item.peca}
                          {item.valorPeca !== undefined && item.valorPeca > 0 && (
                            <span style={{ marginLeft: 6, color: '#27ae60', fontWeight: 600 }}>
                              Peça: R$ {item.valorPeca.toLocaleString('pt-BR')}
                            </span>
                          )}
                          {item.valorMaoDeObra !== undefined && item.valorMaoDeObra > 0 && (
                            <span style={{ marginLeft: 6, color: '#2980b9', fontWeight: 600 }}>
                              M.O: R$ {item.valorMaoDeObra.toLocaleString('pt-BR')}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Section>

          {/* Fotos e vídeos */}
          <Section title={`Fotos e vídeos (${card.fotos.length})`} icon={<Camera size={15} />} defaultOpen={false}>
            {card.fotos.length === 0 ? (
              <div style={{ fontSize: 12, color: '#aaa', fontStyle: 'italic' }}>Nenhuma foto anexada ainda.</div>
            ) : (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {card.fotos.map(f => (
                  <div key={f.id} style={{
                    width: 100, height: 80, borderRadius: 8, overflow: 'hidden',
                    background: '#f0f0f0', border: '1px solid #e0e0e0',
                    display: 'flex', flexDirection: 'column', alignItems: 'center',
                    justifyContent: 'center', gap: 4,
                  }}>
                    <Camera size={18} color="#bbb" />
                    <span style={{ fontSize: 9, color: '#aaa', textAlign: 'center', padding: '0 4px' }}>{f.legenda}</span>
                    <span style={{
                      fontSize: 9, padding: '1px 6px', borderRadius: 10,
                      background: f.tipo === 'antes' ? '#fdebd0' : f.tipo === 'depois' ? '#eafaf1' : '#e8eaf6',
                      color: f.tipo === 'antes' ? '#ca6f1e' : f.tipo === 'depois' ? '#27ae60' : '#5c6bc0',
                    }}>{f.tipo}</span>
                  </div>
                ))}
                <div style={{
                  width: 100, height: 80, borderRadius: 8,
                  border: '2px dashed #e0e0e0', display: 'flex',
                  flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  gap: 4, cursor: 'pointer', color: '#bbb', fontSize: 10,
                }}>
                  <span style={{ fontSize: 20 }}>+</span>
                  Adicionar
                </div>
              </div>
            )}
          </Section>

          {/* Orçamento */}
          <Section title={`Orçamento inicial${totalOrcamento > 0 ? ` — R$ ${totalOrcamento.toLocaleString('pt-BR')}` : ''}`} icon={<DollarSign size={15} />} defaultOpen={card.orcamento.length > 0}>
            {card.orcamento.length === 0 ? (
              <div style={{ fontSize: 12, color: '#aaa', fontStyle: 'italic' }}>Orçamento ainda não gerado.</div>
            ) : (
              <>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                  <thead>
                    <tr style={{ background: '#f8f9fa' }}>
                      {['Item', 'Tipo', 'Peça/Mat.', 'M.O.', 'Total'].map(h => (
                        <th key={h} style={{ padding: '6px 8px', textAlign: 'left', color: '#666', fontWeight: 600, fontSize: 11, borderBottom: '1px solid #eee' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {card.orcamento.map((item: ItemOrcamento, i) => {
                      const total = item.valorUnitario * item.quantidade + (item.valorMaoDeObra || 0);
                      return (
                        <tr key={item.id} style={{ borderBottom: '1px solid #f0f0f0', background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                          <td style={{ padding: '7px 8px', color: '#2c3e50', fontWeight: 500 }}>{item.descricao}</td>
                          <td style={{ padding: '7px 8px' }}>
                            <span style={{
                              fontSize: 10, padding: '2px 6px', borderRadius: 10,
                              background: item.tipo === 'peca' ? '#e8f4fd' : '#fef9e7',
                              color: item.tipo === 'peca' ? '#2980b9' : '#ca6f1e',
                            }}>{item.tipo === 'peca' ? 'Peça' : 'Serviço'}</span>
                          </td>
                          <td style={{ padding: '7px 8px', color: '#27ae60', fontWeight: 600 }}>
                            {item.valorUnitario > 0 ? `R$ ${item.valorUnitario.toLocaleString('pt-BR')}` : '—'}
                          </td>
                          <td style={{ padding: '7px 8px', color: '#2980b9', fontWeight: 600 }}>
                            {item.valorMaoDeObra && item.valorMaoDeObra > 0 ? `R$ ${item.valorMaoDeObra.toLocaleString('pt-BR')}` : '—'}
                          </td>
                          <td style={{ padding: '7px 8px', fontWeight: 700, color: '#2c3e50' }}>
                            R$ {total.toLocaleString('pt-BR')}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr style={{ background: '#f8f9fa', borderTop: '2px solid #e0e0e0' }}>
                      <td colSpan={4} style={{ padding: '8px', fontWeight: 700, color: '#2c3e50', fontSize: 13 }}>Total geral</td>
                      <td style={{ padding: '8px', fontWeight: 800, color: '#c0392b', fontSize: 14 }}>
                        R$ {totalOrcamento.toLocaleString('pt-BR')}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </>
            )}
          </Section>

          {/* Negociação de minuta */}
          {card.notaMinuta && (
            <Section title="Negociação de minuta" icon={<MessageSquare size={15} />}>
              <div style={{ background: '#f0f4ff', border: '1px solid #c5cae9', borderRadius: 10, padding: 14 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
                  {[
                    { label: 'Data', value: card.notaMinuta.data },
                    { label: 'Responsável', value: card.notaMinuta.responsavel },
                    { label: 'Proposta oficina', value: `R$ ${card.notaMinuta.propostaOficina.toLocaleString('pt-BR')}`, cor: '#c0392b' },
                    { label: 'Contraproposta', value: `R$ ${card.notaMinuta.contrapropostaAssociacao.toLocaleString('pt-BR')}`, cor: '#27ae60' },
                  ].map((d, i) => (
                    <div key={i} style={{ background: '#fff', borderRadius: 8, padding: '8px 10px' }}>
                      <div style={{ fontSize: 10, color: '#888' }}>{d.label}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: (d as any).cor || '#2c3e50' }}>{d.value}</div>
                    </div>
                  ))}
                </div>
                {card.notaMinuta.resultado && (
                  <div style={{
                    background: card.notaMinuta.status === 'acordo' ? '#eafaf1' : '#fdf0ef',
                    border: `1px solid ${card.notaMinuta.status === 'acordo' ? '#a9dfbf' : '#f5c6c6'}`,
                    borderRadius: 8, padding: '8px 12px', fontSize: 13, fontWeight: 600,
                    color: card.notaMinuta.status === 'acordo' ? '#1e8449' : '#c0392b',
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}>
                    <span>{card.notaMinuta.status === 'acordo' ? '✓' : '✗'}</span>
                    {card.notaMinuta.resultado}
                  </div>
                )}
              </div>
            </Section>
          )}

          {/* Avaliação final */}
          {card.avaliacao && (
            <Section title="Avaliação da atuação" icon={<Star size={15} />}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { label: 'Agilidade', value: card.avaliacao.agilidade },
                  { label: 'Negociação', value: card.avaliacao.negociacao },
                  { label: 'Controle do processo', value: card.avaliacao.controleProcesso },
                  { label: 'Qualidade do acompanhamento', value: card.avaliacao.qualidadeAcompanhamento },
                ].map((crit, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #f0f0f0' }}>
                    <span style={{ fontSize: 12, color: '#555' }}>{crit.label}</span>
                    <Stars value={crit.value} />
                  </div>
                ))}
                {card.avaliacao.observacao && (
                  <div style={{ marginTop: 8, background: '#f8f9fa', borderRadius: 8, padding: '8px 12px', fontSize: 12, color: '#555' }}>
                    {card.avaliacao.observacao}
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
                  <span style={{ fontSize: 12, color: '#888' }}>Avaliado por: {card.avaliacao.avaliador}</span>
                  <Badge
                    label={card.avaliacao.aprovado ? 'Aprovado' : 'Revisão necessária'}
                    cor={card.avaliacao.aprovado ? '#27ae60' : '#c0392b'}
                    bg={card.avaliacao.aprovado ? '#eafaf1' : '#fdf0ef'}
                  />
                </div>
              </div>
            </Section>
          )}

          <div style={{ height: 24 }} />
        </div>
      </div>
    </div>
  );
}
