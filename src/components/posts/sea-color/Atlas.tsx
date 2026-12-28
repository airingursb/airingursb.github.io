import { useState } from 'react';
import { MAP_W, MAP_H, FOCUS_LAND, OTHER_LAND } from './mapShapes';
import { useBrandTheme } from './themeStore';
import { useT } from '../sea-type/Controls';

/** Chinese, English. */
type Pair = readonly [string, string];

interface Spot {
  place: Pair;
  /** Position in map units. */
  at: readonly [number, number];
  means: Pair;
  detail: Pair;
  tone: 'ok' | 'warn' | 'info';
}

interface ColourLayer {
  id: string;
  name: Pair;
  hex: string;
  ink: string;
  spots: readonly Spot[];
}

const layers: readonly ColourLayer[] = [
  {
    id: 'green',
    name: ['绿', 'Green'],
    hex: '#15803d',
    ink: '#ffffff',
    spots: [
      {
        place: ['越南', 'Vietnam'],
        at: [227, 205],
        means: ['股票上涨', 'Share price up'],
        detail: [
          '行情牌上的绿叫 xanh lá。单说 xanh，对方分不清你指绿还是蓝。',
          'The green on the price board is xanh lá. Say only xanh and nobody can tell whether you mean green or blue.',
        ],
        tone: 'info',
      },
      {
        place: ['泰国', 'Thailand'],
        at: [128, 158],
        means: ['今天是星期三', "It's Wednesday"],
        detail: [
          '在 19 世纪的一首诗里，绿里带黄的颜色归星期四。',
          'In a 19th-century poem, a yellowish green belonged to Thursday.',
        ],
        tone: 'info',
      },
      {
        place: ['马来西亚、新加坡', 'Malaysia and Singapore'],
        at: [147, 327],
        means: ['开斋节礼金封套', 'Hari Raya gift packets'],
        detail: [
          '形式借自华人红包，颜色换成了绿。',
          'Borrowed from the Chinese red packet, with the colour changed to green.',
        ],
        tone: 'ok',
      },
      {
        place: ['印尼 · 雅加达', 'Jakarta, Indonesia'],
        at: [229, 477],
        means: ['开斋节装饰', 'Lebaran decorations'],
        detail: [
          '节前的商场、贺卡和家里的布置会换上绿色。',
          'Malls, greeting cards and homes turn green before the holiday.',
        ],
        tone: 'ok',
      },
      {
        place: ['印尼 · 爪哇南海岸', 'South coast of Java, Indonesia'],
        at: [286, 507],
        means: ['下海别穿', "Don't wear it in the sea"],
        detail: [
          '传说绿色是南海女王 Nyi Roro Kidul 的颜色，穿的人会被她带走。',
          'Legend says green belongs to Nyi Roro Kidul, queen of the southern sea, who takes those who wear it.',
        ],
        tone: 'warn',
      },
    ],
  },
  {
    id: 'yellow',
    name: ['黄', 'Yellow'],
    hex: '#eab308',
    ink: '#1f2328',
    spots: [
      {
        place: ['泰国', 'Thailand'],
        at: [128, 158],
        means: ['星期一，国王的生日色', "Monday, and the King's birthday"],
        detail: [
          '普密蓬国王和现任国王都在星期一出生。',
          'King Bhumibol and the current King were both born on a Monday.',
        ],
        tone: 'ok',
      },
      {
        place: ['越南', 'Vietnam'],
        at: [227, 205],
        means: ['股票平盘', 'Reference price'],
        detail: ['行情牌上的参考价。', 'The reference price on the board: no change.'],
        tone: 'info',
      },
      {
        place: ['马来西亚', 'Malaysia'],
        at: [132, 308],
        means: ['2015 年的一道服装禁令', 'A clothing ban in 2015'],
        detail: [
          '印有「Bersih 4」字样的黄色衣物被禁，2016 年高等法院裁定禁令合法。',
          'Yellow clothing printed with “Bersih 4” was banned. In 2016 the High Court ruled the ban lawful.',
        ],
        tone: 'warn',
      },
      {
        place: ['马六甲王朝', 'Melaka Sultanate'],
        at: [160, 346],
        means: ['王室专用', 'Royalty only'],
        detail: [
          '《马来纪年》记载，苏丹禁止旁人在公开场合用黄色，连手帕都不行。',
          'The Malay Annals record a sultan forbidding others to use yellow in public, even for handkerchiefs.',
        ],
        tone: 'warn',
      },
      {
        place: ['印尼 · 雅加达', 'Jakarta, Indonesia'],
        at: [229, 477],
        means: ['这家有人去世', 'A death in the family'],
        detail: [
          '巷口或门前挂一面小黄旗，告诉邻居有丧事。',
          'A small yellow flag at the alley entrance or front door tells the neighbours.',
        ],
        tone: 'warn',
      },
    ],
  },
  {
    id: 'red',
    name: ['红', 'Red'],
    hex: '#dc2626',
    ink: '#ffffff',
    spots: [
      {
        place: ['泰国', 'Thailand'],
        at: [128, 158],
        means: ['别用来写活人的名字', "Don't write a living person's name in it"],
        detail: [
          '从小被教的忌讳，泰媒把来历追到华人用红字写逝者姓名的习俗。',
          'A childhood taboo. Thai media trace it to the Chinese custom of writing the names of the dead in red.',
        ],
        tone: 'warn',
      },
      {
        place: ['越南', 'Vietnam'],
        at: [227, 205],
        means: ['股票下跌', 'Share price down'],
        detail: ['涨是绿，跌是红，和中国大陆正好相反。', 'Green is up and red is down, the reverse of mainland China.'],
        tone: 'info',
      },
      {
        place: ['新加坡', 'Singapore'],
        at: [182, 357],
        means: ['过年的红包，或者股票下跌', 'Red packets, or a falling share price'],
        detail: ['过年时是好兆头，到了行情牌上是坏消息。', 'Good luck at Lunar New Year, bad news on a price board.'],
        tone: 'info',
      },
      {
        place: ['印尼 · 梭罗一带', 'Around Solo, Indonesia'],
        at: [293, 499],
        means: ['这家有人去世', 'A death in the family'],
        detail: [
          '雅加达挂黄旗，到了梭罗和周边几个县，丧旗是红的。',
          'Jakarta hangs yellow. In Solo and the regencies around it, the mourning flag is red.',
        ],
        tone: 'warn',
      },
    ],
  },
  {
    id: 'white',
    name: ['白', 'White'],
    hex: '#f8fafc',
    ink: '#1f2328',
    spots: [
      {
        place: ['越南', 'Vietnam'],
        at: [214, 41],
        means: ['孝服和头巾', 'Mourning clothes and headbands'],
        detail: [
          '传统丧礼上，家属穿白衣、扎白头巾。',
          'At traditional funerals the family wears white, with white headbands.',
        ],
        tone: 'warn',
      },
      {
        place: ['泰国', 'Thailand'],
        at: [128, 158],
        means: ['哀悼时可以穿', 'Suitable for mourning'],
        detail: ['哀悼期的传统着装是黑或白。', 'Traditional mourning dress is black or white.'],
        tone: 'info',
      },
      {
        place: ['马六甲王朝', 'Melaka Sultanate'],
        at: [156, 342],
        means: ['比黄色还高一级', 'One rank above yellow'],
        detail: [
          '国王本人用白伞，王室家族用黄伞，《马来纪年》给的理由是白色从远处更显眼。',
          'White umbrellas for the ruler, yellow for the royal family. The Malay Annals say white is easier to see from afar.',
        ],
        tone: 'info',
      },
      {
        place: ['印尼 · 望加锡', 'Makassar, Indonesia'],
        at: [430, 460],
        means: ['这家有人去世', 'A death in the family'],
        detail: [
          '丧旗是白的，日惹也一样，取的是洁净的意思。',
          'The mourning flag is white, as it is in Yogyakarta. It stands for purity.',
        ],
        tone: 'warn',
      },
    ],
  },
  {
    id: 'blue',
    name: ['蓝', 'Blue'],
    hex: '#0284c7',
    ink: '#ffffff',
    spots: [
      {
        place: ['越南', 'Vietnam'],
        at: [227, 205],
        means: ['股票跌停', 'Limit-down'],
        detail: [
          '浅蓝叫 xanh lơ，和上涨的 xanh lá 共用一个 xanh。',
          'Light blue is xanh lơ. It shares its xanh with xanh lá, the green that means up.',
        ],
        tone: 'info',
      },
      {
        place: ['泰国', 'Thailand'],
        at: [128, 158],
        means: ['今天是星期五', "It's Friday"],
        detail: [
          '这里说的是天蓝 ฟ้า，深蓝 น้ำเงิน 是另一个词。',
          'This is ฟ้า, sky blue. Dark blue, น้ำเงิน, is a different word.',
        ],
        tone: 'info',
      },
    ],
  },
  {
    id: 'purple',
    name: ['紫', 'Purple'],
    hex: '#7c3aed',
    ink: '#ffffff',
    spots: [
      {
        place: ['越南', 'Vietnam'],
        at: [227, 205],
        means: ['股票涨停', 'Limit-up'],
        detail: ['行情牌上最高兴的颜色。', 'The happiest colour on the board.'],
        tone: 'ok',
      },
      {
        place: ['泰国', 'Thailand'],
        at: [128, 158],
        means: ['今天是星期六，但婚礼少用', "It's Saturday, but avoid it at weddings"],
        detail: [
          '泰媒列的颜色禁忌里，紫色和悲伤、「寡妇」一词有关，不少人办婚礼会避开。',
          'Thai media list it as a colour taboo: purple is linked to sorrow and the word for “widow”, so many avoid it at weddings.',
        ],
        tone: 'warn',
      },
      {
        place: ['印尼', 'Indonesia'],
        at: [229, 477],
        means: ['清真标识', 'Halal label'],
        detail: [
          '2022 年 3 月起，全国统一的清真标识主色是紫。',
          'Purple has been the main colour of the national halal label since March 2022.',
        ],
        tone: 'ok',
      },
    ],
  },
];

const toneLabel: Record<Spot['tone'], Pair> = {
  ok: ['合适', 'Good fit'],
  warn: ['留意', 'Take care'],
  info: ['另有含义', 'Means something else'],
};

export function Atlas() {
  const t = useT();
  const { theme } = useBrandTheme();
  const [picked, setPicked] = useState<string | null>(null);
  const [spotIdx, setSpotIdx] = useState(0);
  // Until the reader picks a colour here, follow the one they gave the app.
  const layer = layers.find((l) => l.id === (picked ?? theme.id)) ?? layers[0];
  const active = Math.min(spotIdx, layer.spots.length - 1);
  const spot = layer.spots[active];

  return (
    <>
      <div className="sc-stage">
        <div className="sc-atlas-grid">
          <div className="sc-atlas-map" style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }}>
            <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} aria-hidden="true">
              <path d={OTHER_LAND} className="sc-land-other" />
              <path d={FOCUS_LAND} className="sc-land" />
            </svg>
            {layer.spots.map((s, i) => (
              <button
                key={s.place[0]}
                type="button"
                className="sc-pin"
                aria-pressed={i === active}
                aria-label={t(`${s.place[0]}：${s.means[0]}`, `${s.place[1]}: ${s.means[1]}`)}
                style={{
                  left: `${(s.at[0] / MAP_W) * 100}%`,
                  top: `${(s.at[1] / MAP_H) * 100}%`,
                  background: layer.hex,
                  color: layer.ink,
                }}
                onClick={() => setSpotIdx(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <div className="sc-atlas-side">
            <ol className="sc-atlas-list">
              {layer.spots.map((s, i) => (
                <li key={s.place[0]}>
                  <button type="button" aria-pressed={i === active} onClick={() => setSpotIdx(i)}>
                    <span className="sc-atlas-num" style={{ background: layer.hex, color: layer.ink }}>
                      {i + 1}
                    </span>
                    <span className="sc-atlas-row">
                      <small>{t(...s.place)}</small>
                      <b>{t(...s.means)}</b>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="sc-atlas-detail" aria-live="polite">
              <span className="sc-status-pill" data-tone={spot.tone}>
                {t(...toneLabel[spot.tone])}
              </span>
              <p>{t(...spot.detail)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="sc-dock">
        <div className="sc-dock-row">
          <div className="sc-swatch-list" role="group" aria-label={t('选择要看的颜色', 'Choose a colour')}>
            {layers.map((l) => (
              <button
                key={l.id}
                type="button"
                className="sc-swatch-btn"
                aria-pressed={l.id === layer.id}
                onClick={() => {
                  setPicked(l.id);
                  setSpotIdx(0);
                }}
              >
                <span className="sc-swatch-dot" style={{ background: l.hex }} aria-hidden="true" />
                <span>{t(...l.name)}</span>
              </button>
            ))}
          </div>
          <span className="note">
            {t('一开始显示的是你给 App 选的主题色。', 'It opens on the theme colour you gave the app.')}
          </span>
        </div>
      </div>
    </>
  );
}
