import type { Destination } from '@/lib/types';
import type { SeasonStats } from '@/lib/compare';
import { monthName } from '@/lib/months';
import { LOCALE_META, getMessages, type Locale } from '@/i18n';
import styles from './CompareTable.module.css';

interface CompareTableProps {
  sides: { destination: Destination; stats: SeasonStats }[];
  locale: Locale;
}

interface Row {
  label: string;
  values: (string | number)[];
  /** index of the better value, or null when not comparable */
  winner: number | null;
}

/** Side-by-side season numbers; the better value is highlighted. */
export function CompareTable({ sides, locale }: CompareTableProps) {
  const m = getMessages(locale);
  const tag = LOCALE_META[locale].intl;
  const [a, b] = sides;
  const rows: Row[] = [
    {
      label: m.compare.table.country,
      values: [
        `${a.destination.flag} ${a.destination.country}`,
        `${b.destination.flag} ${b.destination.country}`,
      ],
      winner: null,
    },
    {
      label: m.compare.table.kpNeeded,
      values: [a.destination.kpThreshold, b.destination.kpThreshold],
      winner:
        a.destination.kpThreshold === b.destination.kpThreshold
          ? null
          : a.destination.kpThreshold < b.destination.kpThreshold
            ? 0
            : 1,
    },
    {
      label: m.compare.table.seasonLength,
      values: [a.stats.seasonMonths, b.stats.seasonMonths],
      winner:
        a.stats.seasonMonths === b.stats.seasonMonths
          ? null
          : a.stats.seasonMonths > b.stats.seasonMonths
            ? 0
            : 1,
    },
    {
      label: m.compare.table.bestMonth,
      values: [
        `${monthName(a.stats.bestMonth.month, tag)} (${a.stats.bestMonth.odds}%)`,
        `${monthName(b.stats.bestMonth.month, tag)} (${b.stats.bestMonth.odds}%)`,
      ],
      winner:
        a.stats.bestMonth.odds === b.stats.bestMonth.odds
          ? null
          : a.stats.bestMonth.odds > b.stats.bestMonth.odds
            ? 0
            : 1,
    },
    {
      label: m.compare.table.seasonAvg,
      values: [`${a.stats.avgOdds}%`, `${b.stats.avgOdds}%`],
      winner:
        a.stats.avgOdds === b.stats.avgOdds ? null : a.stats.avgOdds > b.stats.avgOdds ? 0 : 1,
    },
    {
      label: m.compare.table.clearShare,
      values: [
        `${Math.round(a.stats.avgClear * 100)}%`,
        `${Math.round(b.stats.avgClear * 100)}%`,
      ],
      winner:
        a.stats.avgClear === b.stats.avgClear ? null : a.stats.avgClear > b.stats.avgClear ? 0 : 1,
    },
  ];

  return (
    // The wrapper scrolls sideways on the narrowest phones instead of clipping.
    <div className={styles.scroll}>
      <table className={styles.table}>
        <thead>
          <tr>
            <td />
            <th scope="col">{a.destination.name}</th>
            <th scope="col">{b.destination.name}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row" className={styles.rowLabel}>
                {row.label}
              </th>
              {row.values.map((value, i) => (
                <td key={i} className={row.winner === i ? styles.winner : undefined}>
                  {value}
                  {row.winner === i && <span aria-hidden="true"> ✓</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
