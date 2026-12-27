import { useSyncExternalStore } from 'react';
import { Choices, useT } from './Controls';

const milkZh = ['炼乳', '淡奶', '不加奶'];
const milkEn = ['Condensed milk', 'Evaporated milk', 'No milk'];
const sugarZh = ['正常甜', '少甜', '不加糖'];
const sugarEn = ['Regular', 'Less sweet', 'No sugar'];
const initial = { milk: 0, sugar: 0, iced: false };

// The opening menu and the checkout are two islands on the same page.
let drink = initial;
const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useOrder() {
  const t = useT();
  const order = useSyncExternalStore(
    subscribe,
    () => drink,
    () => initial,
  );
  const tokens: { text: string; gloss: string }[] = [{ text: 'Kopi', gloss: t('南洋咖啡', 'Nanyang coffee') }];
  if (order.milk === 1) tokens.push({ text: 'C', gloss: t('淡奶 · Carnation', 'evaporated milk') });
  if (order.milk === 2) tokens.push({ text: 'O', gloss: t('乌 · 不加奶', 'black, no milk') });
  if (order.sugar === 1) tokens.push({ text: 'Siew Dai', gloss: t('少底 · 少甜', 'less sweet') });
  if (order.sugar === 2) tokens.push({ text: 'Kosong', gloss: t('空 · 不加糖', '“empty”, no sugar') });
  if (order.iced) tokens.push({ text: 'Peng', gloss: t('冰 · 加冰', 'iced') });

  const name = tokens.map((token) => token.text).join(' ');
  const detail = [
    order.iced ? t('冰咖啡', 'Iced') : t('热咖啡', 'Hot'),
    t(milkZh, milkEn)[order.milk],
    t(sugarZh, sugarEn)[order.sugar],
  ].join(' · ');
  return { ...order, name, detail, tokens };
}

export function Cup({ iced, milk }: { iced: boolean; milk: number }) {
  const coffee = ['#b36a38', '#95542f', '#452819'][milk];
  return (
    <svg
      className="cup"
      aria-hidden="true"
      viewBox="0 0 210 170"
      fill="none"
      stroke="#50392d"
      strokeWidth="2.4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <ellipse cx="101" cy="138" rx="88" ry="21" fill="#dce6d7" />
      <ellipse cx="101" cy="135" rx="89" ry="20" fill="#fffbec" />
      <ellipse cx="101" cy="135" rx="76" ry="15" stroke="#44816c" strokeWidth="1.6" />
      {iced ? (
        <>
          <path d="M51 39L62 135Q100 150 139 135L150 39Z" fill="#e3f4ee" />
          <path d="M58 58L67 131Q100 142 134 131L143 58Z" fill={coffee} stroke="none" />
          <path d="M116 76L136 15L163 9" stroke="#c15239" strokeWidth="6" />
          {[
            [74, 62, -12],
            [101, 73, 24],
            [124, 54, 13],
            [88, 44, 12],
          ].map(([x, y, r]) => (
            <rect
              key={x}
              x={x - 12}
              y={y - 12}
              width="24"
              height="24"
              rx="5"
              transform={`rotate(${r} ${x} ${y})`}
              fill="#fff"
              fillOpacity=".68"
              stroke="#fff"
            />
          ))}
          <ellipse cx="100" cy="39" rx="49" ry="8" />
          <path d="M65 51l6 64" stroke="#fff" strokeWidth="4" />
        </>
      ) : (
        <>
          <path
            d="M82 42C67 26 93 27 80 13M105 38C89 24 116 22 102 6M126 41Q119 35 128 23"
            stroke="currentColor"
            opacity=".48"
          />
          <path d="M158 72C202 54 200 118 147 116L150 106C182 105 187 74 159 84Z" fill="#fffbec" />
          <path d="M65 123L68 137Q101 147 135 137L137 122Z" fill="#dce6d7" />
          <path d="M40 66Q43 128 76 132Q102 138 128 132Q156 126 162 66Z" fill="#fffbec" />
          <ellipse cx="101" cy="65" rx="61" ry="16" fill="#e3dccb" />
          <ellipse cx="101" cy="68" rx="54" ry="12" fill={coffee} stroke="none" />
          <path d="M65 65Q78 59 99 60" stroke="#f8d898" strokeWidth="3" />
          <path d="M43 78Q99 101 159 78M59 119Q98 136 143 119" stroke="#44816c" />
          <path
            d="M100 121Q98 112 105 103M98 119Q80 119 79 109Q94 108 98 119M103 115Q106 106 119 107Q118 116 103 115"
            fill="#44816c"
            stroke="#31614c"
            strokeWidth="1.5"
          />
          {[0, 72, 144, 216, 288].map((angle) => (
            <ellipse
              key={angle}
              cx="103"
              cy="97"
              rx="3"
              ry="5"
              transform={`rotate(${angle} 103 102)`}
              fill="#c14b35"
              stroke="none"
            />
          ))}
          <circle cx="103" cy="102" r="2.6" fill="#ffdc7e" stroke="none" />
        </>
      )}
    </svg>
  );
}

export function Coffee() {
  const t = useT();
  const order = useOrder();

  function update(change: Partial<typeof initial>) {
    drink = { ...drink, ...change };
    if (drink.milk === 0 && drink.sugar === 2) drink.sugar = 0;
    listeners.forEach((listener) => listener());
  }

  // Ingredient layers (top to bottom)
  const icePct = order.iced ? 24 : 0;
  const milkPct =
    order.milk === 0 ? (order.sugar === 1 ? 15 : 26) : order.milk === 1 ? 22 : 0;
  const sugarPct =
    order.milk === 0 ? 0 : order.sugar === 0 ? 12 : order.sugar === 1 ? 6 : 0;
  const coffeePct = 100 - icePct - milkPct - sugarPct;

  const isCondensed = order.milk === 0;

  return (
    <>
      <div className="sea-stage">
        <div className="coffee-grid">
          <div className="coffee-visual">
            <Cup iced={order.iced} milk={order.milk} />
            <div className="layers-card" aria-label={t('杯内配方分层', 'What is in the cup')}>
              <div className="layers-bar">
                {icePct > 0 && <div className="layer-seg" style={{ height: `${icePct}%`, background: '#bfe3dc' }} />}
                <div className="layer-seg" style={{ height: `${coffeePct}%`, background: '#5b3520' }} />
                {milkPct > 0 && (
                  <div
                    className="layer-seg"
                    style={{
                      height: `${milkPct}%`,
                      background: isCondensed ? '#f5dca4' : '#ede4d3',
                    }}
                  />
                )}
                {sugarPct > 0 && (
                  <div className="layer-seg" style={{ height: `${sugarPct}%`, background: '#e7a96c' }} />
                )}
              </div>
              <div className="layers-legend">
                {icePct > 0 && (
                  <span>
                    <i className="layers-dot" style={{ background: '#bfe3dc' }} />
                    {t('冰块', 'Ice')}
                  </span>
                )}
                <span>
                  <i className="layers-dot" style={{ background: '#5b3520' }} />
                  {t('咖啡液', 'Coffee')}
                </span>
                {milkPct > 0 && (
                  <span>
                    <i className="layers-dot" style={{ background: isCondensed ? '#f5dca4' : '#ede4d3' }} />
                    {isCondensed ? (order.sugar === 1 ? t('减量炼乳', 'Less condensed milk') : t('炼乳(含糖)', 'Condensed milk (sweet)')) : t('淡奶(无糖)', 'Evaporated milk (unsweetened)')}
                  </span>
                )}
                {sugarPct > 0 && (
                  <span>
                    <i className="layers-dot" style={{ background: '#e7a96c' }} />
                    {order.sugar === 1 ? t('少量糖', 'A little sugar') : t('白糖', 'Sugar')}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="coffee-order-box" aria-live="polite">
            <div className="coffee-name">{order.name}</div>
            <div className="coffee-tokens">
              {order.tokens.map((token) => (
                <span className="coffee-token" key={token.text}>
                  <b>{token.text}</b>
                  <small>{token.gloss}</small>
                </span>
              ))}
            </div>
            <div className="coffee-hint" data-warn={isCondensed}>
              {isCondensed
                ? t('字段耦合：炼乳本身含糖，「不加糖」不可选；选「少甜」实际上是减少炼乳用量。', 'Coupled fields: condensed milk is already sweet, so “No sugar” is locked, and “Less sweet” really means less milk.')
                : order.milk === 1
                  ? t('淡奶本身无糖，此时「奶」与「糖」才真正解耦，可以点出不加糖的 Kopi C Kosong。', 'Evaporated milk has no added sugar, so milk and sugar finally come apart. Now you can order a Kopi C Kosong.')
                  : t('不加奶（Kopi O）默认仍会加糖，必须再补一个 Kosong 才是纯黑咖啡。', 'No milk (Kopi O) still comes with sugar. Add Kosong to get plain black coffee.')}
            </div>
          </div>
        </div>
      </div>

      <div className="sea-dock">
        <div className="sea-dock-row">
          <Choices label={t('奶底', 'Milk')} options={t(milkZh, milkEn)} value={order.milk} onChange={(m) => update({ milk: m })} />
          <Choices
            label={t('甜度', 'Sweetness')}
            options={t(sugarZh, sugarEn)}
            value={order.sugar}
            disabled={isCondensed ? [2] : []}
            onChange={(s) => update({ sugar: s })}
          />
          <Choices
            label={t('温度', 'Temperature')}
            options={t(['热的', '加冰'], ['Hot', 'Iced'])}
            value={Number(order.iced)}
            onChange={(i) => update({ iced: !!i })}
          />
        </div>
      </div>
    </>
  );
}
