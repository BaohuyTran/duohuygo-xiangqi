import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { fileOf, findGeneral, rankOf, squareName, type Piece, type Position, type Square } from '../engine';
import { useI18n } from '../i18n/I18nProvider';
import { sideFileNumber } from '../notation/format';

const CELL = 10;
const MARGIN = 5.5;
/** Extra band above and below the grid for the per-side file numbers (`fileNumbers`). */
const NUMBER_BAND = 4.5;
const WIDTH = CELL * 8 + MARGIN * 2;
const GRID_HEIGHT = CELL * 9 + MARGIN * 2;

/** The side drawn at the bottom of the board. */
export type BoardOrientation = 'red' | 'black';

const LABELS: Record<Piece['color'], Record<Piece['type'], string>> = {
  red: { general: '帥', advisor: '仕', elephant: '相', horse: '傌', chariot: '俥', cannon: '炮', soldier: '兵' },
  black: { general: '將', advisor: '士', elephant: '象', horse: '馬', chariot: '車', cannon: '砲', soldier: '卒' },
};

/**
 * zone: a highlighted area · target: a point to move to · pick: chosen by the user ·
 * good: correct · missed: should have been chosen · wrong: should not have been chosen ·
 * hint: a piece or point revealed by a hint · flight: where the enemy General could go, drawn like a zone but
 * never under the colour of the last move (the General often can go back to the point it has just left).
 */
export type MarkTone = 'zone' | 'target' | 'pick' | 'good' | 'missed' | 'wrong' | 'hint' | 'flight';

export interface BoardProps {
  position: Position;
  selected?: Square | null;
  /** Legal-move dots (rings on occupied points). */
  dots?: readonly Square[];
  marks?: ReadonlyMap<Square, MarkTone>;
  lastMove?: { from: Square; to: Square } | null;
  checkedGeneral?: Square | null;
  /** Slide the piece now standing on `to` in from `from`. */
  animateMove?: { from: Square; to: Square } | null;
  /** A piece just captured on `at`: drawn once, fading out under the arriving piece. */
  captured?: { at: Square; piece: Piece } | null;
  /** A move the opponent threatens, drawn as an arrow over the pieces. Decoration only: the screen must also name the move in text. */
  threat?: { from: Square; to: Square } | null;
  onSquareClick?: (sq: Square) => void;
  /**
   * The side at the bottom (default Red). With Black at the bottom the board is turned 180°: a point
   * (file, rank) is drawn at grid x = 8 − file, y = rank; the river labels swap sides too.
   */
  orientation?: BoardOrientation;
  /** Show each side's file numbers 1–9 along its own edge (bottom side's numbers at the bottom). */
  fileNumbers?: boolean;
}

export function Board({
  position,
  selected = null,
  dots = [],
  marks,
  lastMove,
  checkedGeneral,
  animateMove,
  captured,
  threat,
  onSquareClick,
  orientation = 'red',
  fileNumbers = false,
}: BoardProps) {
  const { t } = useI18n();
  const flipped = orientation === 'black';
  const band = fileNumbers ? NUMBER_BAND : 0;
  const height = GRID_HEIGHT + band * 2;
  // Red at the bottom: x = file, y = 9 − rank (grid units). Black at the bottom: turned 180°.
  const point = (file: number, rank: number) => ({
    x: MARGIN + (flipped ? 8 - file : file) * CELL,
    y: band + MARGIN + (flipped ? rank : 9 - rank) * CELL,
  });
  const at = (sq: Square) => point(fileOf(sq), rankOf(sq));
  const line = (f1: number, r1: number, f2: number, r2: number, key: string) => {
    const a = point(f1, r1);
    const b = point(f2, r2);
    return <line key={key} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
  };

  const gridLines = [
    ...Array.from({ length: 10 }, (_, r) => line(0, r, 8, r, `h${r}`)),
    // Outer files run the full length; inner files stop at the river.
    line(0, 0, 0, 9, 'v0'),
    line(8, 0, 8, 9, 'v8'),
    ...Array.from({ length: 7 }, (_, i) => [line(i + 1, 0, i + 1, 4, `vb${i}`), line(i + 1, 5, i + 1, 9, `vt${i}`)]).flat(),
    line(3, 0, 5, 2, 'p1'),
    line(5, 0, 3, 2, 'p2'),
    line(3, 7, 5, 9, 'p3'),
    line(5, 7, 3, 9, 'p4'),
  ];

  const dotSet = new Set(dots);
  const riverY = band + MARGIN + 4.5 * CELL;
  const top: BoardOrientation = flipped ? 'red' : 'black';
  const interactive = Boolean(onSquareClick);

  // Keyboard (S2.19 W2): an interactive board is ONE tab stop with a roving tabIndex. Arrow keys move the focus point
  // in the screen direction (so they follow the turned board for Black), Enter / Space tap it. A tap or click moves
  // the tab stop to that point too. The stop starts on the selected point, else on the mover's General.
  const [focusSq, setFocusSq] = useState<Square | null>(null);
  const cells = useRef<(SVGGElement | null)[]>([]);
  const general = findGeneral(position.board, position.turn);
  const tabStop: Square = focusSq ?? selected ?? (general >= 0 ? general : 4);
  const onCellKey = (sq: Square) => (e: KeyboardEvent<SVGGElement>) => {
    if (!onSquareClick) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSquareClick(sq);
      return;
    }
    // Screen steps (column right, row down) -> board steps; turned 180° for Black.
    const step: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const d = step[e.key];
    if (!d) return;
    e.preventDefault();
    const file = fileOf(sq) + (flipped ? -d[0] : d[0]);
    const rank = rankOf(sq) + (flipped ? d[1] : -d[1]);
    if (file < 0 || file > 8 || rank < 0 || rank > 9) return;
    const next = rank * 9 + file;
    setFocusSq(next);
    cells.current[next]?.focus();
  };

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${height}`}
      className="block h-auto w-full touch-manipulation select-none"
      role="grid"
      aria-label={t(flipped ? 'board.labelBlack' : 'board.label')}
      data-orientation={orientation}
    >
      <rect x="0" y="0" width={WIDTH} height={height} rx="2" fill="#e8c38a" />

      {/* Area highlights sit under the grid lines. */}
      {marks &&
        [...marks].map(([sq, tone]) => {
          if (tone !== 'zone' && tone !== 'flight') return null;
          const { x, y } = at(sq);
          return <rect key={`z${sq}`} x={x - 4.6} y={y - 4.6} width="9.2" height="9.2" rx="2" fill="#f59e0b" opacity="0.35" />;
        })}
      {lastMove &&
        [lastMove.from, lastMove.to].map((sq) => {
          if (marks?.get(sq) === 'flight') return null;
          const { x, y } = at(sq);
          return <rect key={`lm${sq}`} x={x - 4.8} y={y - 4.8} width="9.6" height="9.6" rx="1.5" fill="#2563eb" opacity="0.18" />;
        })}

      <g stroke="#5b3a1a" strokeWidth="0.35" strokeLinecap="square">
        {gridLines}
      </g>
      <g fill="#5b3a1a" fontSize="4.2" fontFamily="'Noto Serif SC', 'Songti SC', serif" dominantBaseline="central" opacity="0.7">
        {/* Placed by hand, so they swap sides explicitly when the board is turned. */}
        <text x={MARGIN + 1.5 * CELL} y={riverY} textAnchor="middle" data-testid="river-left">
          {flipped ? '漢 界' : '楚 河'}
        </text>
        <text x={MARGIN + 6.5 * CELL} y={riverY} textAnchor="middle" data-testid="river-right">
          {flipped ? '楚 河' : '漢 界'}
        </text>
      </g>
      {fileNumbers &&
        ([
          [top, band / 2 + 0.6],
          [orientation, height - band / 2 - 0.6],
        ] as const).map(([side, y]) => (
          <g
            key={side}
            data-edge={side === orientation ? 'bottom' : 'top'}
            data-side={side}
            aria-hidden
            fill={side === 'red' ? '#b91c1c' : '#1c1917'}
            fontSize="3.4"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
            textAnchor="middle"
            dominantBaseline="central"
          >
            {Array.from({ length: 9 }, (_, file) => (
              <text key={file} x={point(file, 0).x} y={y}>
                {sideFileNumber(side, file)}
              </text>
            ))}
          </g>
        ))}

      {Array.from({ length: 90 }, (_, sq) => {
        const p = position.board[sq];
        const { x, y } = at(sq);
        const tone = marks?.get(sq);
        const isDot = dotSet.has(sq);
        const isSelected = sq === selected;
        const color = p?.color === 'red' ? '#b91c1c' : '#1c1917';
        const description = [
          squareName(sq),
          p ? `${t(`color.${p.color}`)} ${t(`piece.${p.type}`)}` : t('board.empty'),
          isDot && t('board.legal'),
          (isSelected || tone === 'pick') && t('board.picked'),
          tone === 'target' && t('board.target'),
          tone === 'hint' && t('board.hint'),
        ]
          .filter(Boolean)
          .join(', ');
        return (
          <g
            key={sq}
            ref={(el) => {
              cells.current[sq] = el;
            }}
            role="gridcell"
            aria-label={description}
            aria-selected={isSelected || tone === 'pick'}
            onClick={onSquareClick ? () => onSquareClick(sq) : undefined}
            tabIndex={interactive ? (sq === tabStop ? 0 : -1) : undefined}
            onKeyDown={interactive ? onCellKey(sq) : undefined}
            onFocus={interactive ? () => setFocusSq(sq) : undefined}
            className={interactive ? 'board-point cursor-pointer' : undefined}
          >
            {/* Full-cell invisible hit area so taps land even between lines. */}
            <rect x={x - CELL / 2} y={y - CELL / 2} width={CELL} height={CELL} fill="transparent" />
            {tone === 'target' && (
              <circle cx={x} cy={y} r="4.6" fill="#fbbf24" fillOpacity="0.35" stroke="#d97706" strokeWidth="0.6" strokeDasharray="1.2 0.8" />
            )}
            {tone === 'hint' && (
              <circle className="motion-safe:animate-pulse" cx={x} cy={y} r="5" fill="#a855f7" fillOpacity="0.3" stroke="#9333ea" strokeWidth="0.8" />
            )}
            {captured?.at === sq && (
              <g key={`captured-${captured.piece.color}-${captured.piece.type}`} className="piece-captured" aria-hidden>
                <circle cx={x} cy={y} r="4.4" fill="#fdf6e3" stroke={captured.piece.color === 'red' ? '#b91c1c' : '#1c1917'} strokeWidth="0.5" />
                <text
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="4.6"
                  fontFamily="'Noto Serif SC', 'Songti SC', 'SimSun', serif"
                  fontWeight="700"
                  fill={captured.piece.color === 'red' ? '#b91c1c' : '#1c1917'}
                >
                  {LABELS[captured.piece.color][captured.piece.type]}
                </text>
              </g>
            )}
            {p && (
              <g
                key={animateMove?.to === sq ? `${animateMove.from}-${sq}` : 'still'}
                className={animateMove?.to === sq ? 'piece-slide' : undefined}
                style={
                  animateMove?.to === sq
                    ? ({ '--dx': `${at(animateMove.from).x - x}px`, '--dy': `${at(animateMove.from).y - y}px` } as CSSProperties)
                    : undefined
                }
              >
                {sq === checkedGeneral && <circle cx={x} cy={y} r="5" fill="#dc2626" opacity="0.55" />}
                <circle cx={x} cy={y} r="4.4" fill="#fdf6e3" stroke={color} strokeWidth="0.5" />
                <circle cx={x} cy={y} r="3.6" fill="none" stroke={color} strokeWidth="0.2" />
                <text
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="4.6"
                  fontFamily="'Noto Serif SC', 'Songti SC', 'SimSun', serif"
                  fontWeight="700"
                  fill={color}
                >
                  {LABELS[p.color][p.type]}
                </text>
              </g>
            )}
            {isSelected && <circle cx={x} cy={y} r="4.9" fill="none" stroke="#2563eb" strokeWidth="0.8" />}
            {isDot &&
              (p ? (
                <circle cx={x} cy={y} r="4.9" fill="none" stroke="#16a34a" strokeWidth="0.8" strokeDasharray="1.4 0.8" />
              ) : (
                <circle cx={x} cy={y} r="1.5" fill="#16a34a" opacity="0.85" />
              ))}
            {tone === 'pick' &&
              (p ? (
                <circle cx={x} cy={y} r="4.9" fill="none" stroke="#2563eb" strokeWidth="0.9" />
              ) : (
                <circle cx={x} cy={y} r="2.4" fill="#2563eb" opacity="0.9" />
              ))}
            {tone === 'good' && <circle cx={x} cy={y} r="4.6" fill="#16a34a" fillOpacity={p ? 0 : 0.5} stroke="#16a34a" strokeWidth="0.9" />}
            {tone === 'missed' && (
              <circle cx={x} cy={y} r="4.4" fill="none" stroke="#16a34a" strokeWidth="0.9" strokeDasharray="1.5 0.9" />
            )}
            {tone === 'wrong' && (
              <g stroke="#dc2626" strokeWidth="0.9" strokeLinecap="round">
                <line x1={x - 2.4} y1={y - 2.4} x2={x + 2.4} y2={y + 2.4} />
                <line x1={x - 2.4} y1={y + 2.4} x2={x + 2.4} y2={y - 2.4} />
              </g>
            )}
            {/* Keyboard focus ring: shown only for :focus-visible (src/index.css), never on a tap. */}
            {interactive && (
              <rect
                className="board-focus-ring"
                x={x - CELL / 2 + 0.6}
                y={y - CELL / 2 + 0.6}
                width={CELL - 1.2}
                height={CELL - 1.2}
                rx="1.5"
                fill="none"
                stroke="#7c3aed"
                strokeWidth="0.9"
              />
            )}
          </g>
        );
      })}

      {threat && <ThreatArrow from={at(threat.from)} to={at(threat.to)} />}
    </svg>
  );
}

/** From the rim of the threatening piece to the point it wants to reach; taps go through it to the points below. */
function ThreatArrow({ from, to }: { from: { x: number; y: number }; to: { x: number; y: number } }) {
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  const [ux, uy] = [(to.x - from.x) / length, (to.y - from.y) / length];
  // along the arrow and to its side, measured from the target point
  const head = (back: number, side: number) => `${to.x - ux * back - uy * side},${to.y - uy * back + ux * side}`;
  return (
    <g data-testid="threat-arrow" aria-hidden pointerEvents="none" opacity="0.85">
      <line x1={from.x + ux * 4.4} y1={from.y + uy * 4.4} x2={to.x - ux * 4} y2={to.y - uy * 4} stroke="#ea580c" strokeWidth="1.6" strokeLinecap="round" />
      <polygon points={`${head(0.6, 0)} ${head(4.6, 2.4)} ${head(4.6, -2.4)}`} fill="#ea580c" />
    </g>
  );
}
