import { useState } from 'react';
import { Choices, Toggle, useT } from '../sea-type/Controls';
import { Cup } from '../sea-type/Coffee';
import { useBrandTheme } from './themeStore';

/** Chinese, English. */
type Pair = readonly [string, string];

type MarketKey = 'cn' | 'sg' | 'vn';

interface QuoteRow {
  code: string;
  name: Pair;
  price: string;
  delta: number;
  state: 'ceil' | 'up' | 'ref' | 'down' | 'floor';
}

const quotes: readonly QuoteRow[] = [
  { code: 'ROB', name: ['越南罗布斯塔', 'Vietnam robusta'], price: '4,280', delta: 7.0, state: 'ceil' },
  { code: 'ARA', name: ['阿拉比卡期货', 'Arabica futures'], price: '6,145', delta: 2.4, state: 'up' },
  { code: 'LIB', name: ['利比里卡现货', 'Liberica spot'], price: '3,500', delta: 0.0, state: 'ref' },
  { code: 'BLD', name: ['南洋拼配豆', 'Nanyang blend'], price: '2,890', delta: -1.85, state: 'down' },
  { code: 'INS', name: ['烘焙碎豆', 'Roasted brokens'], price: '1,920', delta: -7.0, state: 'floor' },
];

const marketSpecs: Record<
  MarketKey,
  {
    label: Pair;
    note: Pair;
    legend: readonly { color: string; text: Pair }[];
    colorFor: (s: QuoteRow['state']) => string;
    tagFor: (s: QuoteRow['state']) => Pair;
  }
> = {
  cn: {
    label: ['中国大陆', 'Mainland China'],
    note: [
      '红涨绿跌。关闭箭头和正负号时，海外用户会把 2.40% 读成下跌。',
      'Red is up, green is down. Without arrows and signs, users elsewhere will read 2.40% as a fall.',
    ],
    legend: [
      { color: 'var(--q-down)', text: ['红 = 涨', 'Red = up'] },
      { color: 'var(--q-flat)', text: ['灰 = 平', 'Grey = flat'] },
      { color: 'var(--q-up)', text: ['绿 = 跌', 'Green = down'] },
    ],
    colorFor: (s) => (s === 'ceil' || s === 'up' ? 'var(--q-down)' : s === 'ref' ? 'var(--q-flat)' : 'var(--q-up)'),
    tagFor: (s) =>
      s === 'ceil'
        ? ['涨停', 'Limit-up']
        : s === 'up'
          ? ['涨', 'Up']
          : s === 'ref'
            ? ['平', 'Flat']
            : s === 'down'
              ? ['跌', 'Down']
              : ['跌停', 'Limit-down'],
  },
  sg: {
    label: ['新加坡', 'Singapore'],
    note: [
      '绿涨红跌，与欧美市场一致。同一份行情切过来，颜色语义完全反转。',
      'Green is up, red is down, as in Europe and the US. Same prices, opposite meaning.',
    ],
    legend: [
      { color: 'var(--q-up)', text: ['绿 = 涨', 'Green = up'] },
      { color: 'var(--q-flat)', text: ['灰 = 平', 'Grey = flat'] },
      { color: 'var(--q-down)', text: ['红 = 跌', 'Red = down'] },
    ],
    colorFor: (s) => (s === 'ceil' || s === 'up' ? 'var(--q-up)' : s === 'ref' ? 'var(--q-flat)' : 'var(--q-down)'),
    tagFor: (s) =>
      s === 'ceil'
        ? ['大涨', 'Surge']
        : s === 'up'
          ? ['涨', 'Up']
          : s === 'ref'
            ? ['平', 'Flat']
            : s === 'down'
              ? ['跌', 'Down']
              : ['大跌', 'Plunge'],
  },
  vn: {
    label: ['越南 (HOSE)', 'Vietnam (HOSE)'],
    note: [
      '五色行情：紫涨停、绿（xanh lá）涨、黄参考价、红跌、浅蓝（xanh lơ）跌停。',
      'Five colours: purple for limit-up, green (xanh lá) up, yellow reference, red down, light blue (xanh lơ) limit-down.',
    ],
    legend: [
      { color: 'var(--q-ceil)', text: ['紫 = 涨停', 'Purple = limit-up'] },
      { color: 'var(--q-up)', text: ['绿 xanh lá = 涨', 'Green, xanh lá = up'] },
      { color: 'var(--q-ref)', text: ['黄 = 参考价', 'Yellow = reference'] },
      { color: 'var(--q-down)', text: ['红 = 跌', 'Red = down'] },
      { color: 'var(--q-floor)', text: ['浅蓝 xanh lơ = 跌停', 'Light blue, xanh lơ = limit-down'] },
    ],
    colorFor: (s) =>
      s === 'ceil'
        ? 'var(--q-ceil)'
        : s === 'up'
          ? 'var(--q-up)'
          : s === 'ref'
            ? 'var(--q-ref)'
            : s === 'down'
              ? 'var(--q-down)'
              : 'var(--q-floor)',
    tagFor: (s) =>
      s === 'ceil'
        ? ['涨停', 'Limit-up']
        : s === 'up'
          ? ['涨', 'Up']
          : s === 'ref'
            ? ['参考', 'Ref.']
            : s === 'down'
              ? ['跌', 'Down']
              : ['跌停', 'Limit-down'],
  },
};

const marketKeys: readonly MarketKey[] = ['cn', 'sg', 'vn'];

export function Board() {
  const t = useT();
  const [marketIdx, setMarketIdx] = useState(0);
  const [protanopia, setProtanopia] = useState(false);
  const [symbols, setSymbols] = useState(false);
  const { theme } = useBrandTheme();

  const key = marketKeys[marketIdx];
  const spec = marketSpecs[key];

  return (
    <>
      <div className="sc-stage">
        {/* Protanopia, Machado et al. 2009 at full severity; the matrix expects linear RGB, the SVG filter default. */}
        <svg className="sc-sr-svg" aria-hidden="true">
          <defs>
            <filter id="sc-protanopia-filter">
              <feColorMatrix
                type="matrix"
                values="0.152286 1.052583 -0.204868 0 0
                        0.114503 0.786281 0.099216 0 0
                        -0.003882 -0.048116 1.051998 0 0
                        0 0 0 1 0"
              />
            </filter>
          </defs>
        </svg>

        <div className="sc-board-shell">
          <div className="sc-board-bar" style={{ borderLeftColor: theme.hex }}>
            <span>
              {t('咖啡豆行情（演示数据）', 'Coffee bean prices (demo data)')} · {t(...spec.label)}
            </span>
            <span className="sc-status-pill" data-tone={symbols ? 'ok' : 'warn'}>
              {symbols
                ? t('WCAG 1.4.1 · 有非颜色信号', 'WCAG 1.4.1 · more than colour')
                : t('仅靠颜色区分涨跌', 'Colour is the only cue')}
            </span>
          </div>

          <div className="sc-board-body" style={{ filter: protanopia ? 'url(#sc-protanopia-filter)' : undefined }}>
            <div className="sc-board-legend">
              {spec.legend.map((item) => (
                <span key={item.text[0]} className="sc-legend-item">
                  <i className="sc-swatch-dot" style={{ background: item.color }} aria-hidden="true" />
                  <span lang={key === 'vn' ? 'vi' : undefined}>{t(...item.text)}</span>
                </span>
              ))}
            </div>

            <div className="sc-quote-list" role="table" aria-label={t('咖啡豆模拟行情表', 'Demo coffee bean prices')}>
              {quotes.map((row) => {
                const c = spec.colorFor(row.state);
                const abs = Math.abs(row.delta).toFixed(2) + '%';
                const arrow = row.delta > 0 ? '▲ +' : row.delta < 0 ? '▼ −' : '• ';
                return (
                  <div className="sc-quote-row" key={row.code} role="row">
                    <div className="sc-quote-name" role="cell">
                      <code>{row.code}</code>
                      <span>{t(...row.name)}</span>
                    </div>
                    <div className="sc-quote-price" role="cell">
                      {row.price}
                    </div>
                    <div className="sc-quote-delta" style={{ color: c }} role="cell">
                      {symbols ? `${arrow}${abs}` : abs}
                      {symbols && (
                        <span
                          className="sc-quote-badge"
                          style={{
                            borderColor: `color-mix(in srgb, ${c} 36%, transparent)`,
                            background: `color-mix(in srgb, ${c} 12%, transparent)`,
                          }}
                        >
                          {t(...spec.tagFor(row.state))}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="note sc-board-note">
            {protanopia && !symbols
              ? t(
                  '开启红色盲模拟后，红与绿会坍缩成相近的土黄色；没有正负号和箭头，几乎分不清涨跌。',
                  'With protanopia simulated, red and green collapse into similar muddy yellows. Without arrows or signs, up and down are nearly impossible to tell apart.',
                )
              : t(...spec.note)}
          </div>
        </div>
      </div>

      <div className="sc-dock">
        <div className="sc-dock-row">
          <Choices
            label={t('市场配色', 'Market')}
            options={marketKeys.map((k) => t(...marketSpecs[k].label))}
            value={marketIdx}
            onChange={setMarketIdx}
          />
        </div>
        <div className="sc-dock-row">
          <Toggle checked={protanopia} onChange={setProtanopia}>
            {t('模拟红色盲（Protanopia）', 'Simulate protanopia')}
          </Toggle>
          <Toggle checked={symbols} onChange={setSymbols}>
            {t('加上箭头与正负号', 'Add arrows and signs')}
          </Toggle>
        </div>
      </div>
    </>
  );
}
