import { useState } from 'react';
import { Choices, useT } from '../sea-type/Controls';
import { Cup } from '../sea-type/Coffee';

/** Chinese, English. */
type Pair = readonly [string, string];

interface DayColour {
  name: Pair;
  /** Shorter English label for the narrow table cell. */
  cell?: string;
  bg: string;
  ink: string;
}

interface ThaiDay {
  short: Pair;
  full: Pair;
  th: string;
  planet: Pair;
  now: DayColour;
  poem: DayColour;
  myth: Pair;
  drink: Pair;
  iced: boolean;
  milk: number;
}

const days: readonly ThaiDay[] = [
  {
    short: ['日', 'Sun'],
    full: ['星期日', 'Sunday'],
    th: 'วันอาทิตย์',
    planet: ['太阳', 'the Sun'],
    now: { name: ['红', 'red'], bg: '#dc2626', ink: '#ffffff' },
    poem: { name: ['红', 'red'], bg: '#dc2626', ink: '#ffffff' },
    myth: ['六头狮子，包在红布里', 'six lions wrapped in red cloth'],
    drink: ['洛神花冰咖', 'Iced roselle coffee'],
    iced: true,
    milk: 2,
  },
  {
    short: ['一', 'Mon'],
    full: ['星期一', 'Monday'],
    th: 'วันจันทร์',
    planet: ['月亮', 'the Moon'],
    now: { name: ['黄', 'yellow'], bg: '#eab308', ink: '#1f2328' },
    poem: { name: ['月白', 'moon white'], cell: 'Moon', bg: '#f3ead6', ink: '#1f2328' },
    myth: ['十五位仙女，包在浅黄色的布里', 'fifteen celestial maidens wrapped in pale yellow cloth'],
    drink: ['蜂蜜柠檬冷萃', 'Honey lemon cold brew'],
    iced: true,
    milk: 2,
  },
  {
    short: ['二', 'Tue'],
    full: ['星期二', 'Tuesday'],
    th: 'วันอังคาร',
    planet: ['火星', 'Mars'],
    now: { name: ['粉', 'pink'], bg: '#db2777', ink: '#ffffff' },
    poem: {
      name: ['紫混靛', 'violet mixed with indigo'],
      cell: 'Violet',
      bg: 'linear-gradient(120deg, #7c3aed, #3949ab)',
      ink: '#ffffff',
    },
    myth: ['八头水牛，包在暗红色的布里', 'eight buffaloes wrapped in dark red cloth'],
    drink: ['玫瑰拿铁', 'Rose latte'],
    iced: false,
    milk: 0,
  },
  {
    short: ['三', 'Wed'],
    full: ['星期三', 'Wednesday'],
    th: 'วันพุธ',
    planet: ['水星', 'Mercury'],
    now: { name: ['绿', 'green'], bg: '#15803d', ink: '#ffffff' },
    poem: { name: ['橙', 'orange'], bg: '#c2410c', ink: '#ffffff' },
    myth: ['十七头大象，包在叶绿色的布里', 'seventeen elephants wrapped in leaf-green cloth'],
    drink: ['斑兰椰奶 Kopi', 'Pandan coconut kopi'],
    iced: false,
    milk: 1,
  },
  {
    short: ['四', 'Thu'],
    full: ['星期四', 'Thursday'],
    th: 'วันพฤหัสบดี',
    planet: ['木星', 'Jupiter'],
    now: { name: ['橙', 'orange'], bg: '#c2410c', ink: '#ffffff' },
    poem: {
      name: ['绿带黄', 'yellowish green'],
      cell: 'Lime',
      bg: 'linear-gradient(120deg, #4d9a2a, #c9c22e)',
      ink: '#1f2328',
    },
    myth: ['十九位隐士，包在橙红色的布里', 'nineteen hermits wrapped in orange-red cloth'],
    drink: ['泰式橘子美式', 'Thai orange americano'],
    iced: true,
    milk: 2,
  },
  {
    short: ['五', 'Fri'],
    full: ['星期五', 'Friday'],
    th: 'วันศุกร์',
    planet: ['金星', 'Venus'],
    now: { name: ['浅蓝', 'light blue'], cell: 'Blue', bg: '#38bdf8', ink: '#1f2328' },
    poem: { name: ['云雾色', 'cloud grey'], cell: 'Cloud', bg: '#a9b4c0', ink: '#1f2328' },
    myth: ['二十一头牛，包在靛蓝色的布里', 'twenty-one oxen wrapped in indigo cloth'],
    drink: ['蝶豆花冰拿铁', 'Iced butterfly pea latte'],
    iced: true,
    milk: 0,
  },
  {
    short: ['六', 'Sat'],
    full: ['星期六', 'Saturday'],
    th: 'วันเสาร์',
    planet: ['土星', 'Saturn'],
    now: { name: ['紫', 'purple'], bg: '#7c3aed', ink: '#ffffff' },
    poem: { name: ['黑', 'black'], bg: '#1f2328', ink: '#ffffff' },
    myth: ['十只老虎，包在暗黑色的布里', 'ten tigers wrapped in dark black cloth'],
    drink: ['芋泥厚乳 Kopi', 'Creamy taro kopi'],
    iced: false,
    milk: 0,
  },
];

const cellLabel = (c: DayColour) => c.cell ?? c.name[1][0].toUpperCase() + c.name[1].slice(1);

export function Weekdays() {
  const t = useT();
  const [dayIdx, setDayIdx] = useState(3); // Wednesday: green today, orange in the poem
  const [era, setEra] = useState(0); // 0 = today, 1 = the poem
  const day = days[dayIdx];
  const unchanged = day.now.name[0] === day.poem.name[0];
  const colour = era === 0 ? day.now : day.poem;

  return (
    <>
      <div className="sc-stage">
        <div
          className="sc-week-table"
          role="group"
          aria-label={t(
            '选择星期几，上排是诗里的颜色，下排是今天的颜色',
            'Pick a day. Top row: colours in the poem. Bottom row: colours today.',
          )}
        >
          <div className="sc-week-side" aria-hidden="true">
            <span />
            <span data-on={era === 1}>{t('诗里', 'Poem')}</span>
            <span data-on={era === 0}>{t('今天', 'Today')}</span>
          </div>
          {days.map((d, i) => (
            <button
              key={d.short[0]}
              type="button"
              className="sc-week-col"
              aria-pressed={dayIdx === i}
              aria-label={t(
                `${d.full[0]}：诗里${d.poem.name[0]}，今天${d.now.name[0]}`,
                `${d.full[1]}: ${d.poem.name[1]} in the poem, ${d.now.name[1]} today`,
              )}
              onClick={() => setDayIdx(i)}
            >
              <span className="sc-week-day">{t(...d.short)}</span>
              <span className="sc-week-cell" data-on={era === 1} style={{ background: d.poem.bg, color: d.poem.ink }}>
                {t(d.poem.name[0], cellLabel(d.poem))}
              </span>
              <span className="sc-week-cell" data-on={era === 0} style={{ background: d.now.bg, color: d.now.ink }}>
                {t(d.now.name[0], cellLabel(d.now))}
              </span>
            </button>
          ))}
        </div>

        <div className="sc-week-grid">
          <div className="sc-promo-card">
            <div className="sc-promo-banner" style={{ background: colour.bg, color: colour.ink }}>
              <span>{t(`每日特饮 · ${day.full[0]}`, `${day.full[1]} special`)}</span>
              <span lang="th">{day.th}</span>
            </div>
            <div className="sc-promo-body">
              <Cup iced={day.iced} milk={day.milk} />
              <div>
                <div className="sc-promo-title">{t(...day.drink)}</div>
                <div className="note">
                  {t(
                    `演示活动页，按${era === 0 ? '今天的习惯' : '诗里的写法'}配成${colour.name[0]}色`,
                    `Demo promo in ${colour.name[1]}, following ${era === 0 ? "today's custom" : 'the poem'}`,
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="sc-context-card" aria-live="polite">
            <div className="sc-context-head">
              <span>{t(`${day.full[0]}归${day.planet[0]}管`, `${day.full[1]} belongs to ${day.planet[1]}`)}</span>
              <span className="sc-status-pill" data-tone={unchanged ? 'ok' : 'warn'}>
                {unchanged ? t('颜色没变', 'Unchanged') : `${t(...day.poem.name)} → ${t(...day.now.name)}`}
              </span>
            </div>
            <p className="sc-context-text">
              {t(
                `传说湿婆造这位星神时，用的是${day.myth[0]}。`,
                `In the legend, Shiva made this deity from ${day.myth[1]}.`,
              )}
            </p>
            <div className="sc-config-snippet">
              <code>{`campaignColor({ market: 'TH', day: ${dayIdx} })`}</code>
            </div>
          </div>
        </div>
      </div>

      <div className="sc-dock">
        <div className="sc-dock-row">
          <Choices
            label={t('活动页配色', 'Promo colours')}
            options={t(['按今天的习惯', '按 19 世纪的诗'], ['As worn today', 'As in the 19th-century poem'])}
            value={era}
            onChange={setEra}
          />
          <span className="note">
            {t('星期三和星期四的颜色，几乎对调了。', 'Wednesday and Thursday have all but swapped colours.')}
          </span>
        </div>
      </div>
    </>
  );
}
