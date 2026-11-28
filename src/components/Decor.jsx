import { ARC_SHAPES } from '../data/decorShapes';
import { DECOR } from '../data/decor';
import './Decor.css';

const FRAME_W = 1440;

// Hover iz Figme: luk se zarotira oko središta (Smart animate 150 ms).
// Vrijednosti su u CSS smjeru (pozitivno = u smjeru kazaljke).
const HOVER_ROT = { E: -32, D: -61, A: -77, C: 59, B: -61 };
const HOVER_ROT_MIRRORED = { A: 46, B: 42, D: 61, C: -59, E: 32 };

/** Dekorativne točkice i lukovi za zadanu sekciju, pozicionirani u postocima okvira iz Figme. */
export default function Decor({ section }) {
  const cfg = DECOR[section];
  if (!cfg) return null;
  return (
    <div className="decor" aria-hidden="true">
      {cfg.items.map(([shape, color, x, y, w, h, mirror], i) => {
        const style = {
          left: `${(x / FRAME_W) * 100}%`,
          top: `${(y / cfg.h) * 100}%`,
          width: `${(w / FRAME_W) * 100}%`,
          aspectRatio: `${w} / ${h}`,
          color,
          '--flip': mirror ? -1 : 1,
          '--rot': `${(mirror ? HOVER_ROT_MIRRORED : HOVER_ROT)[shape] || 0}deg`,
        };
        // elementi u sredini okvira skrivaju se na mobitelu da ne prekrivaju tekst
        const mid = x / FRAME_W > 0.08 && (x + w) / FRAME_W < 0.88 ? ' decor--mid' : '';
        if (shape === 'dot') return <span key={i} className={`decor__dot${mid}`} style={style} />;
        const s = ARC_SHAPES[shape];
        return (
          <svg key={i} className={`decor__arc${mid}`} style={style} viewBox={s.vb} preserveAspectRatio="none">
            <path d={s.d} fill="currentColor" stroke="currentColor" strokeMiterlimit="10" />
          </svg>
        );
      })}
    </div>
  );
}
