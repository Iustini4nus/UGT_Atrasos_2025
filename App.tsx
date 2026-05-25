import React, { useState, useMemo } from 'react';
import {
  DIET_PLAN, DAY_NAMES, DAY_ABBR, WEEK_NAMES, MEAL_NAMES, MEAL_KEYS, MEAL_EMOJIS, MEAL_KCAL,
  LAB_RESULTS, FOODS_RECOMMENDED, FOODS_AVOID, SUPPLEMENTS, OBJECTIVES,
  type DayMeals,
} from './dietaConstants';

// ─── PALETTE ──────────────────────────────────────────
const C = {
  primary:     '#16a34a',
  primaryDark: '#15803d',
  primaryLight:'#22c55e',
  primaryBg:   '#f0fdf4',
  amber:       '#d97706',
  amberBg:     '#fffbeb',
  danger:      '#dc2626',
  dangerBg:    '#fef2f2',
  blue:        '#2563eb',
  blueBg:      '#eff6ff',
  purple:      '#7c3aed',
  purpleBg:    '#fdf4ff',
  text:        '#111827',
  textMd:      '#374151',
  textSm:      '#6b7280',
  border:      '#e5e7eb',
  card:        '#ffffff',
  bg:          '#f0fdf4',
};

// ─── REUSABLE COMPONENTS ─────────────────────────────

const Card = ({ children, style = {} }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <div style={{
    background: C.card, borderRadius: 16, padding: 16, marginBottom: 12,
    boxShadow: '0 1px 8px rgba(0,0,0,0.07)', ...style,
  }}>{children}</div>
);

const SectionTitle = ({ icon, title }: { icon: string; title: string }) => (
  <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 700, color: C.text, marginBottom: 12 }}>
    <span style={{ fontSize: 18 }}>{icon}</span>
    <span style={{ fontSize: 16 }}>{title}</span>
  </div>
);

const Chip = ({ label, color = C.primary }: { label: string; color?: string }) => (
  <span style={{
    background: color + '18', color, borderRadius: 100,
    padding: '3px 10px', fontSize: 11, fontWeight: 700, display: 'inline-block',
  }}>{label}</span>
);

const PillButton = ({
  active, onClick, children, activeColor = C.primary,
}: {
  active: boolean; onClick: () => void; children: React.ReactNode; activeColor?: string;
}) => (
  <button onClick={onClick} style={{
    padding: '8px 16px', borderRadius: 100, border: 'none', cursor: 'pointer',
    fontWeight: 600, fontSize: 13, whiteSpace: 'nowrap', flexShrink: 0,
    background: active ? activeColor : '#e5e7eb',
    color: active ? '#fff' : C.textMd,
    transition: 'background 0.15s, color 0.15s',
  }}>{children}</button>
);

// ─── GRADIENT HEADER CARD ─────────────────────────────

const GradCard = ({
  from, to, children, style = {},
}: { from: string; to: string; children: React.ReactNode; style?: React.CSSProperties }) => (
  <div style={{
    background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)`,
    borderRadius: 20, padding: 20, color: '#fff',
    boxShadow: `0 4px 20px ${from}55`, marginBottom: 16, ...style,
  }}>{children}</div>
);

// ─── HOME SCREEN ──────────────────────────────────────

function HomeScreen() {
  return (
    <div style={{ padding: '16px 16px 0' }}>
      {/* Patient banner */}
      <GradCard from={C.primaryDark} to={C.primaryLight}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            width: 54, height: 54, background: 'rgba(255,255,255,0.22)',
            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
          }}>👩</div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.3px' }}>Luisa María Gutiérrez</div>
            <div style={{ fontSize: 13, opacity: 0.85 }}>60 años · Plan personalizado 4 semanas</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          {[
            { label: 'Peso actual', value: '80 kg', icon: '⚖️' },
            { label: 'IMC', value: '31,25', icon: '📊' },
            { label: 'Objetivo', value: '72–76 kg', icon: '🎯' },
          ].map(it => (
            <div key={it.label} style={{
              background: 'rgba(255,255,255,0.16)', borderRadius: 12, padding: '10px 6px', textAlign: 'center',
            }}>
              <div style={{ fontSize: 20 }}>{it.icon}</div>
              <div style={{ fontSize: 15, fontWeight: 800, marginTop: 2 }}>{it.value}</div>
              <div style={{ fontSize: 10, opacity: 0.82, marginTop: 1 }}>{it.label}</div>
            </div>
          ))}
        </div>
      </GradCard>

      {/* Caloric target */}
      <Card>
        <SectionTitle icon="🔥" title="Objetivo calórico diario" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 30, fontWeight: 900, color: C.primary, letterSpacing: '-1px' }}>
              1.400–1.500
            </div>
            <div style={{ fontSize: 12, color: C.textSm, marginTop: 2 }}>kcal/día — déficit de –400/–500 kcal</div>
          </div>
          <div style={{
            background: C.primaryBg, borderRadius: 12, padding: '10px 14px', textAlign: 'center', flexShrink: 0,
          }}>
            <div style={{ fontSize: 11, color: C.textSm }}>Mantenimiento</div>
            <div style={{ fontSize: 17, fontWeight: 800, color: C.primary }}>~1.940</div>
            <div style={{ fontSize: 10, color: C.textSm }}>kcal/día</div>
          </div>
        </div>

        <div style={{ marginTop: 14, borderTop: `1px solid ${C.border}`, paddingTop: 12 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.textMd, marginBottom: 8 }}>
            Distribución de macronutrientes
          </div>
          {[
            { label: 'HC complejos (bajo IG)', pct: 47, g: '160–190 g', color: '#f59e0b' },
            { label: 'Proteínas', pct: 22, g: '70–90 g', color: '#ef4444' },
            { label: 'Grasas saludables (MUFA/PUFA)', pct: 31, g: '47–58 g', color: C.primary },
          ].map(m => (
            <div key={m.label} style={{ marginBottom: 7 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                <span style={{ fontSize: 12, color: C.textMd }}>{m.label}</span>
                <span style={{ fontSize: 11, color: C.textSm }}>{m.g}</span>
              </div>
              <div style={{ height: 6, background: '#f3f4f6', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${m.pct}%`, background: m.color, borderRadius: 4 }} />
              </div>
            </div>
          ))}
          <div style={{ fontSize: 11, color: C.textSm, marginTop: 6 }}>Fibra ≥ 30 g/día</div>
        </div>
      </Card>

      {/* Hydration */}
      <div style={{
        background: C.blueBg, border: `1px solid #bfdbfe`, borderRadius: 14,
        padding: '14px 16px', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <span style={{ fontSize: 32 }}>💧</span>
        <div>
          <div style={{ fontWeight: 700, color: C.blue, fontSize: 14 }}>Hidratación: 2–2,5 L/día</div>
          <div style={{ fontSize: 12, color: '#3b82f6', marginTop: 2 }}>
            + 1–2 tazas infusión arándano rojo · 1–2 tés verdes
          </div>
        </div>
      </div>

      {/* Objectives */}
      <Card>
        <SectionTitle icon="🎯" title="Objetivos terapéuticos" />
        {OBJECTIVES.map((obj, i) => (
          <div key={i} style={{
            display: 'flex', gap: 10, alignItems: 'flex-start',
            padding: '8px 0', borderBottom: i < OBJECTIVES.length - 1 ? `1px solid ${C.border}` : 'none',
          }}>
            <div style={{
              width: 22, height: 22, background: C.primaryBg, borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, fontWeight: 800, color: C.primary, flexShrink: 0,
            }}>{obj.priority}</div>
            <span style={{ fontSize: 16 }}>{obj.icon}</span>
            <span style={{ fontSize: 13, color: C.textMd, lineHeight: 1.5 }}>{obj.text}</span>
          </div>
        ))}
      </Card>

      {/* Clinical alerts */}
      <div style={{
        background: C.amberBg, border: `1px solid #fcd34d`, borderRadius: 14,
        padding: '14px 16px', marginBottom: 12,
      }}>
        <div style={{ fontWeight: 700, color: '#92400e', marginBottom: 8, fontSize: 14 }}>
          ⚠️ Condiciones clínicas activas
        </div>
        {[
          'Dislipemia — Colesterol 245 mg/dl, LDL 151',
          'Hígado graso (esteatosis) — GGT 115 U/L ❌',
          'HTA frontera — 137/100 mmHg en consulta',
          'Obesidad grado I — IMC 31,25',
          'ITU de repetición (E. coli)',
          'Vitamina D insuficiente — 26 ng/ml',
          'Artritis reactiva en estudio',
        ].map((c, i) => (
          <div key={i} style={{ fontSize: 12, color: '#78350f', padding: '2px 0' }}>
            <span style={{ color: C.amber }}>• </span>{c}
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div style={{
        background: '#f8fafc', border: `1px solid ${C.border}`, borderRadius: 12,
        padding: 12, marginBottom: 16,
      }}>
        <div style={{ fontSize: 11, color: C.textSm, lineHeight: 1.6 }}>
          ⚕️ Este plan es orientativo y no sustituye la consulta médica ni la intervención de un dietista-nutricionista colegiado. Consulte con su médico responsable antes de realizar cambios significativos.
        </div>
      </div>
    </div>
  );
}

// ─── DIET PLAN SCREEN ─────────────────────────────────

function DietPlanScreen() {
  const [week, setWeek]       = useState(0);
  const [day, setDay]         = useState(0);
  const [open, setOpen]       = useState<number | null>(null);

  const dayData = DIET_PLAN[week][day];

  const toggle = (i: number) => setOpen(prev => (prev === i ? null : i));

  return (
    <div style={{ padding: '16px 16px 0' }}>
      {/* Week pills */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4, marginBottom: 14 }}>
        {WEEK_NAMES.map((name, i) => (
          <PillButton key={i} active={week === i} onClick={() => { setWeek(i); setOpen(null); }}>
            {name}
          </PillButton>
        ))}
      </div>

      {/* Day strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4, marginBottom: 14 }}>
        {DAY_ABBR.map((abbr, i) => (
          <button key={i} onClick={() => { setDay(i); setOpen(null); }} style={{
            padding: '9px 4px', borderRadius: 10, border: 'none', cursor: 'pointer',
            fontWeight: 700, fontSize: 13,
            background: day === i ? C.primary : '#f3f4f6',
            color: day === i ? '#fff' : C.textMd,
          }}>{abbr}</button>
        ))}
      </div>

      {/* Day banner */}
      <div style={{
        background: `linear-gradient(135deg, ${C.primaryDark}, ${C.primary})`,
        borderRadius: 14, padding: '14px 18px', color: '#fff',
        marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 800 }}>{DAY_NAMES[day]}</div>
          <div style={{ fontSize: 12, opacity: 0.85, marginTop: 2 }}>Semana {week + 1} · 5 comidas · ~1.450 kcal</div>
        </div>
        <span style={{ fontSize: 34 }}>📅</span>
      </div>

      {/* Meal accordion */}
      {MEAL_KEYS.map((key, i) => {
        const isOpen = open === i;
        const isMainMeal = i === 2;
        return (
          <div key={key} style={{
            background: C.card, borderRadius: 14, marginBottom: 10,
            overflow: 'hidden', boxShadow: '0 1px 8px rgba(0,0,0,0.07)',
          }}>
            <button onClick={() => toggle(i)} style={{
              width: '100%', background: 'none', border: 'none',
              padding: '14px 16px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{
                width: 44, height: 44, flexShrink: 0, borderRadius: 12,
                background: isMainMeal ? C.primaryBg : '#f9fafb',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
              }}>{MEAL_EMOJIS[i]}</div>
              <div style={{ flex: 1, textAlign: 'left' }}>
                <div style={{ fontWeight: 700, color: C.text, fontSize: 15 }}>{MEAL_NAMES[i]}</div>
                <div style={{ fontSize: 12, color: C.textSm }}>{MEAL_KCAL[i]}</div>
              </div>
              <span style={{ color: C.textSm, fontSize: 20, lineHeight: 1 }}>
                {isOpen ? '▲' : '▼'}
              </span>
            </button>
            {isOpen && (
              <div style={{
                padding: '0 16px 16px 72px',
                borderTop: `1px solid ${C.border}`,
                fontSize: 14, color: C.textMd, lineHeight: 1.7,
              }}>
                <div style={{ paddingTop: 12 }}>{dayData[key]}</div>
              </div>
            )}
          </div>
        );
      })}

      {/* Distribution note */}
      <div style={{
        background: C.blueBg, border: `1px solid #bfdbfe`, borderRadius: 12,
        padding: 12, marginBottom: 16, fontSize: 12, color: '#1e40af', lineHeight: 1.6,
      }}>
        📌 Beba al menos 2 vasos de agua antes de cada comida principal.
        Reparta las 5 tomas a lo largo del día para evitar picos glucémicos.
      </div>
    </div>
  );
}

// ─── FOOD GUIDE SCREEN ────────────────────────────────

function FoodGuideScreen() {
  const [tab, setTab] = useState<'rec' | 'avoid'>('rec');
  const categories = useMemo(() => Array.from(new Set(FOODS_RECOMMENDED.map(f => f.category))), []);
  const [cat, setCat] = useState<string | null>(null);

  const filtered = cat ? FOODS_RECOMMENDED.filter(f => f.category === cat) : FOODS_RECOMMENDED;

  return (
    <div style={{ padding: '16px 16px 0' }}>
      {/* Tab switch */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', background: '#f3f4f6',
        borderRadius: 12, padding: 4, marginBottom: 16,
      }}>
        {[
          { key: 'rec',   label: '✅ Recomendados', color: C.primary },
          { key: 'avoid', label: '❌ Evitar',        color: C.danger  },
        ].map(t => (
          <button key={t.key} onClick={() => setTab(t.key as 'rec' | 'avoid')} style={{
            padding: '10px 6px', borderRadius: 10, border: 'none', cursor: 'pointer',
            fontWeight: 700, fontSize: 13,
            background: tab === t.key ? t.color : 'transparent',
            color: tab === t.key ? '#fff' : C.textMd,
          }}>{t.label}</button>
        ))}
      </div>

      {tab === 'rec' ? (
        <>
          {/* Category filter */}
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 6, marginBottom: 12 }}>
            <PillButton active={cat === null} onClick={() => setCat(null)}>Todos</PillButton>
            {categories.map(c => (
              <PillButton key={c} active={cat === c} onClick={() => setCat(cat === c ? null : c)}>{c}</PillButton>
            ))}
          </div>

          {filtered.map((food, i) => (
            <div key={i} style={{
              background: C.card, borderRadius: 14, padding: 14, marginBottom: 8,
              boxShadow: '0 1px 6px rgba(0,0,0,0.06)', display: 'flex', gap: 12, alignItems: 'flex-start',
            }}>
              <div style={{
                width: 44, height: 44, background: C.primaryBg, borderRadius: 12, flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
              }}>{food.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, color: C.text, fontSize: 14, marginBottom: 3 }}>{food.name}</div>
                <div style={{ fontSize: 12, color: C.textSm, lineHeight: 1.55, marginBottom: 6 }}>{food.description}</div>
                <Chip label={food.category} />
              </div>
            </div>
          ))}
        </>
      ) : (
        <>
          <div style={{
            background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 12,
            padding: 12, marginBottom: 12, fontSize: 12, color: '#92400e', lineHeight: 1.6,
          }}>
            🚫 Estos alimentos interfieren con sus condiciones clínicas. Evítelos o limítelos al máximo para conseguir los objetivos del plan.
          </div>

          {FOODS_AVOID.map((food, i) => (
            <div key={i} style={{
              background: C.card, borderRadius: 14, padding: 14, marginBottom: 8,
              boxShadow: '0 1px 6px rgba(0,0,0,0.06)', display: 'flex', gap: 12, alignItems: 'flex-start',
              borderLeft: `4px solid ${food.critical ? C.danger : C.amber}`,
            }}>
              <div style={{
                width: 44, height: 44, flexShrink: 0, borderRadius: 12,
                background: food.critical ? C.dangerBg : C.amberBg,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
              }}>{food.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontWeight: 800, fontSize: 13, marginBottom: 4,
                  color: food.critical ? C.danger : '#92400e',
                }}>
                  {food.critical ? '⛔ ' : '⚠️ '}{food.name}
                </div>
                <div style={{ fontSize: 12, color: C.textSm, lineHeight: 1.55 }}>{food.reason}</div>
              </div>
            </div>
          ))}
        </>
      )}
      <div style={{ height: 16 }} />
    </div>
  );
}

// ─── LAB RESULTS SCREEN ───────────────────────────────

function LabResultsScreen() {
  const STATUS = {
    good:    { color: C.primary,  bg: '#f0fdf4', border: '#bbf7d0', icon: '✅' },
    warning: { color: C.amber,    bg: C.amberBg, border: '#fde68a', icon: '⚠️' },
    bad:     { color: C.danger,   bg: C.dangerBg,border: '#fecaca', icon: '❌' },
  };

  return (
    <div style={{ padding: '16px 16px 0' }}>
      {/* Patient card */}
      <GradCard from="#1e40af" to="#2563eb" style={{ marginBottom: 16 }}>
        <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 14 }}>👩‍⚕️ Perfil clínico</div>
        {[
          ['Nombre', 'Luisa María Gutiérrez Porcel'],
          ['F. nacimiento', '29/09/1964 · 60 años'],
          ['Peso / Talla', '80 kg · 160 cm'],
          ['IMC', '31,25 kg/m² — Obesidad grado I'],
          ['No fumadora / Sin diabetes', '✓ / ✓'],
          ['Médico responsable', 'Dra. Elena Tapia Moral (Med. Interna)'],
        ].map(([k, v], i) => (
          <div key={i} style={{
            display: 'flex', gap: 8, padding: '6px 0',
            borderBottom: i < 5 ? '1px solid rgba(255,255,255,0.15)' : 'none',
          }}>
            <div style={{ width: 140, fontSize: 12, opacity: 0.78, flexShrink: 0 }}>{k}</div>
            <div style={{ fontSize: 12, fontWeight: 600 }}>{v}</div>
          </div>
        ))}
      </GradCard>

      {/* Lab results */}
      <SectionTitle icon="🧪" title="Analítica — Mayo/Junio 2025" />
      {LAB_RESULTS.map((lab, i) => {
        const cfg = STATUS[lab.status];
        return (
          <div key={i} style={{
            background: cfg.bg, border: `1px solid ${cfg.border}`,
            borderRadius: 12, padding: '12px 14px', marginBottom: 8,
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <span style={{ fontSize: 20 }}>{cfg.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, color: C.text, fontSize: 14 }}>{lab.param}</div>
              <div style={{ fontSize: 11, color: C.textSm }}>Valor normal: {lab.normal}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 800, color: cfg.color, fontSize: 15 }}>{lab.value}</div>
              <div style={{ fontSize: 11, color: cfg.color }}>{lab.label}</div>
            </div>
          </div>
        );
      })}

      {/* Pathologies */}
      <div style={{ marginTop: 8 }}>
        <SectionTitle icon="📋" title="Diagnósticos activos relevantes" />
        {[
          { icon: '🩺', label: 'Dislipemia', sub: 'Sin tratamiento farmacológico actualmente' },
          { icon: '🫀', label: 'Hígado graso (esteatosis hepática)', sub: 'GGT y FA muy elevadas. Antecedente familiar de cirrosis.' },
          { icon: '💓', label: 'HTA frontera', sub: '137/100 mmHg. Media Holter activa 135/88.' },
          { icon: '⚖️', label: 'Obesidad grado I', sub: 'IMC 31,25. Aumento posmenopáusico.' },
          { icon: '🦴', label: 'Artritis reactiva (E. coli)', sub: 'Rodillas, tobillos y codos. Con mejoría actual.' },
          { icon: '🧫', label: 'ITU de repetición', sub: 'E. coli — enero y abril 2025.' },
          { icon: '☀️', label: 'Vitamina D insuficiente', sub: '26 ng/ml (óptimo >30).' },
          { icon: '🖐️', label: 'Túnel carpiano mano dcha.', sub: 'Intervenida julio 2025. Fase de recuperación.' },
          { icon: '🦵', label: 'Varices en MMII', sub: 'Tendencia a edemas con el calor.' },
        ].map((p, i) => (
          <div key={i} style={{
            display: 'flex', gap: 10, alignItems: 'flex-start',
            padding: '9px 0', borderBottom: i < 8 ? `1px solid ${C.border}` : 'none',
          }}>
            <span style={{ fontSize: 18 }}>{p.icon}</span>
            <div>
              <div style={{ fontWeight: 600, color: C.text, fontSize: 13 }}>{p.label}</div>
              <div style={{ fontSize: 12, color: C.textSm, marginTop: 2 }}>{p.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Follow-up */}
      <div style={{
        background: C.blueBg, border: '1px solid #bfdbfe', borderRadius: 12,
        padding: 14, marginTop: 12, marginBottom: 16,
      }}>
        <div style={{ fontWeight: 700, color: C.blue, marginBottom: 6, fontSize: 14 }}>
          📆 Control analítico a los 3 meses
        </div>
        <div style={{ fontSize: 12, color: '#3b82f6', lineHeight: 1.6 }}>
          Evaluar: colesterol total / LDL / HDL / triglicéridos ·
          GGT / FA / GOT / GPT · Vitamina D · Peso e IMC.
        </div>
      </div>
    </div>
  );
}

// ─── INFO SCREEN ──────────────────────────────────────

type InfoTab = 'suplementos' | 'hidratacion' | 'estilo';

function InfoScreen() {
  const [tab, setTab] = useState<InfoTab>('suplementos');

  return (
    <div style={{ padding: '16px 16px 0' }}>
      {/* Tab strip */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4, marginBottom: 16 }}>
        {[
          { key: 'suplementos', label: '💊 Suplementos' },
          { key: 'hidratacion', label: '💧 Hidratación' },
          { key: 'estilo',      label: '🏃 Estilo de vida' },
        ].map(t => (
          <PillButton key={t.key} active={tab === t.key} onClick={() => setTab(t.key as InfoTab)}>
            {t.label}
          </PillButton>
        ))}
      </div>

      {tab === 'suplementos' && (
        <>
          <div style={{
            background: C.amberBg, border: `1px solid #fcd34d`, borderRadius: 12,
            padding: 12, marginBottom: 12, fontSize: 12, color: '#92400e', lineHeight: 1.6,
          }}>
            ⚕️ Todos los suplementos deben ser aprobados por su médico antes de tomarlos.
            La vitamina D requiere control analítico. El cardo mariano, consultar con hepatólogo.
          </div>
          {SUPPLEMENTS.map((s, i) => (
            <div key={i} style={{
              background: C.card, borderRadius: 14, padding: 14, marginBottom: 10,
              boxShadow: '0 1px 6px rgba(0,0,0,0.06)', display: 'flex', gap: 12, alignItems: 'flex-start',
            }}>
              <div style={{
                width: 48, height: 48, background: C.primaryBg, borderRadius: 12, flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26,
              }}>{s.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, color: C.text, fontSize: 14, marginBottom: 3 }}>{s.name}</div>
                <div style={{ fontSize: 12, color: C.primary, fontWeight: 600, marginBottom: 4 }}>{s.dose}</div>
                <div style={{ fontSize: 12, color: C.textSm, lineHeight: 1.5 }}>{s.reason}</div>
              </div>
            </div>
          ))}
        </>
      )}

      {tab === 'hidratacion' && (
        <>
          {[
            {
              emoji: '💧', title: 'Agua mineral',
              desc: 'Mínimo 2–2,5 litros/día. Fundamental para prevenir ITU y mejorar la función renal y hepática. Beber 2 vasos antes de cada comida principal.',
              bg: C.blueBg, border: '#bfdbfe', textColor: C.blue,
            },
            {
              emoji: '🫐', title: 'Infusión de arándano rojo',
              desc: '1–2 tazas/día sin azúcar. Profilaxis de ITU de repetición por proantocianidinas tipo A.',
              bg: C.purpleBg, border: '#e9d5ff', textColor: C.purple,
            },
            {
              emoji: '🍵', title: 'Té verde',
              desc: '1–2 tazas/día. Antioxidante, mejora el perfil lipídico y la función hepática.',
              bg: C.primaryBg, border: '#bbf7d0', textColor: C.primaryDark,
            },
            {
              emoji: '☕', title: 'Café',
              desc: 'Máximo 2 tazas/día. El café filtrado puede ser hepatoprotector en dosis moderadas.',
              bg: '#fafaf9', border: '#e7e5e4', textColor: '#44403c',
            },
            {
              emoji: '⛔', title: 'Bebidas a eliminar',
              desc: 'Refrescos, zumos industriales, bebidas azucaradas: impactan en el hígado graso. ALCOHOL: eliminación total, contraindicado por esteatosis y antecedente de cirrosis.',
              bg: C.dangerBg, border: '#fecaca', textColor: C.danger,
            },
          ].map((item, i) => (
            <div key={i} style={{
              background: item.bg, border: `1px solid ${item.border}`,
              borderRadius: 14, padding: 14, marginBottom: 10,
              display: 'flex', gap: 12, alignItems: 'flex-start',
            }}>
              <span style={{ fontSize: 30, flexShrink: 0 }}>{item.emoji}</span>
              <div>
                <div style={{ fontWeight: 700, color: item.textColor, fontSize: 14, marginBottom: 4 }}>{item.title}</div>
                <div style={{ fontSize: 12, color: item.textColor, opacity: 0.85, lineHeight: 1.6 }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </>
      )}

      {tab === 'estilo' && (
        <>
          {[
            {
              emoji: '🚶‍♀️', title: 'Ejercicio físico gradual',
              desc: 'Caminar 30 minutos al día, 5 días/semana. Fundamental para reducir el IMC, mejorar el perfil lipídico y revertir el hígado graso. Adaptar a la recuperación del túnel carpiano (julio 2025).',
              bg: C.primaryBg, border: '#bbf7d0',
            },
            {
              emoji: '🧂', title: 'Control del sodio',
              desc: 'No añadir sal en la cocción ni en el plato. Sazonar con hierbas aromáticas: orégano, tomillo, romero, albahaca, perejil, cúrcuma.',
              bg: C.amberBg, border: '#fde68a',
            },
            {
              emoji: '⏰', title: 'Fraccionar las comidas (5 tomas)',
              desc: 'Desayuno → media mañana → comida → merienda → cena. Evitar ayunos prolongados y picos glucémicos. Mejora el metabolismo hepático.',
              bg: C.blueBg, border: '#bfdbfe',
            },
            {
              emoji: '☀️', title: 'Exposición solar moderada',
              desc: '15–20 minutos diarios en brazos y piernas (sin quemarse), entre las 10:00 y las 13:00 h, para estimular la síntesis de vitamina D.',
              bg: '#fefce8', border: '#fef08a',
            },
            {
              emoji: '🛋️', title: 'Piernas elevadas en reposo',
              desc: 'Al sentarse o descansar, elevar las piernas por encima del nivel del corazón para mejorar el retorno venoso y reducir los edemas en MMII.',
              bg: C.purpleBg, border: '#e9d5ff',
            },
            {
              emoji: '🥗', title: 'Patrón mediterráneo',
              desc: 'Aceite de oliva virgen extra como grasa principal · pescado azul 3–4 veces/semana · legumbres 3–4 veces/semana · verduras en cada comida · fruta 2–3 piezas/día · frutos secos un puñado/día.',
              bg: C.primaryBg, border: '#bbf7d0',
            },
          ].map((item, i) => (
            <div key={i} style={{
              background: item.bg, border: `1px solid ${item.border}`,
              borderRadius: 14, padding: 14, marginBottom: 10,
              display: 'flex', gap: 12, alignItems: 'flex-start',
            }}>
              <span style={{ fontSize: 28, flexShrink: 0 }}>{item.emoji}</span>
              <div>
                <div style={{ fontWeight: 700, color: C.text, fontSize: 14, marginBottom: 4 }}>{item.title}</div>
                <div style={{ fontSize: 12, color: C.textMd, lineHeight: 1.6 }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </>
      )}
      <div style={{ height: 16 }} />
    </div>
  );
}

// ─── APP SHELL ────────────────────────────────────────

type Tab = 'home' | 'plan' | 'alimentos' | 'datos' | 'info';

const TABS: { key: Tab; label: string; emoji: string }[] = [
  { key: 'home',      label: 'Inicio',    emoji: '🏠' },
  { key: 'plan',      label: 'Dieta',     emoji: '📅' },
  { key: 'alimentos', label: 'Alimentos', emoji: '🥗' },
  { key: 'datos',     label: 'Análisis',  emoji: '🧪' },
  { key: 'info',      label: 'Info',      emoji: 'ℹ️'  },
];

const SCREEN_TITLES: Record<Tab, string> = {
  home:      'Mi Dieta',
  plan:      'Plan mensual',
  alimentos: 'Guía de alimentos',
  datos:     'Datos clínicos',
  info:      'Suplementos e info',
};

export default function App() {
  const [tab, setTab] = useState<Tab>('home');

  const Screen = () => {
    switch (tab) {
      case 'home':      return <HomeScreen />;
      case 'plan':      return <DietPlanScreen />;
      case 'alimentos': return <FoodGuideScreen />;
      case 'datos':     return <LabResultsScreen />;
      case 'info':      return <InfoScreen />;
    }
  };

  return (
    <div style={{
      maxWidth: 430, margin: '0 auto', height: '100dvh',
      display: 'flex', flexDirection: 'column',
      background: C.bg, fontFamily: "'Inter', sans-serif",
      overflow: 'hidden',
    }}>
      {/* ── Header ── */}
      <div style={{
        background: `linear-gradient(135deg, ${C.primaryDark}, ${C.primary})`,
        padding: '14px 18px',
        paddingTop: 'max(14px, env(safe-area-inset-top))',
        color: '#fff', flexShrink: 0,
        boxShadow: '0 2px 12px rgba(0,0,0,0.18)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.3px' }}>
            {SCREEN_TITLES[tab]}
          </div>
          <div style={{ fontSize: 11, opacity: 0.85, marginTop: 1 }}>
            Luisa María G.P. · Plan 4 semanas
          </div>
        </div>
        <div style={{
          width: 38, height: 38, background: 'rgba(255,255,255,0.2)',
          borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
        }}>🥗</div>
      </div>

      {/* ── Content ── */}
      <div style={{ flex: 1, overflowY: 'auto', WebkitOverflowScrolling: 'touch' } as React.CSSProperties}>
        <Screen />
      </div>

      {/* ── Bottom nav ── */}
      <div style={{
        background: '#fff', borderTop: `1px solid ${C.border}`,
        display: 'flex', flexShrink: 0,
        paddingBottom: 'env(safe-area-inset-bottom)',
        boxShadow: '0 -2px 12px rgba(0,0,0,0.07)',
      }}>
        {TABS.map(t => {
          const active = tab === t.key;
          return (
            <button key={t.key} onClick={() => setTab(t.key)} style={{
              flex: 1, padding: '10px 4px 8px', border: 'none', background: 'none',
              cursor: 'pointer', display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: 3,
            }}>
              <div style={{
                width: 38, height: 38, borderRadius: 12,
                background: active ? C.primaryBg : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, transition: 'background 0.15s',
              }}>{t.emoji}</div>
              <span style={{
                fontSize: 10, fontWeight: active ? 800 : 400,
                color: active ? C.primary : C.textSm,
              }}>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
