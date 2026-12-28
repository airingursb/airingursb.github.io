import { useRef, useState } from 'react';
import { Choices, Toggle, useT } from '../sea-type/Controls';
import { Cup } from '../sea-type/Coffee';
import { themeText, useBrandTheme, usePageGray, setPageGray } from './themeStore';

/** Chinese, English. */
type Pair = readonly [string, string];

const packetSteps: readonly { when: Pair; what: Pair }[] = [
  {
    when: ['更早', 'Earlier'],
    what: ['直接给硬币，孩子塞进竹筒做的存钱罐', 'Loose coins, which children dropped into bamboo money boxes'],
  },
  {
    when: ['1980 年代', '1980s'],
    what: [
      '进城的人多了，礼金变成纸币，封套跟着流行',
      'More people move to the cities, coins become notes, and envelopes catch on',
    ],
  },
  {
    when: ['2026 年 3 月', 'March 2026'],
    what: ['华侨银行第一次在 App 里发开斋节电子绿包', 'OCBC launches its first in-app Hari Raya e-packets'],
  },
];

export function Packet() {
  const t = useT();
  const [festival, setFestival] = useState(1); // 0 = CNY, 1 = Hari Raya left red, 2 = Hari Raya in green
  const isGreen = festival === 2;
  const isMismatch = festival === 1;

  return (
    <>
      <div className="sc-stage">
        <div className="sc-packet-grid">
          <div className="sc-packet-col">
            <div className="sc-sub-head">
              <span>{t('同一套红包组件（演示）', 'Same packet component (demo)')}</span>
              <span className="sc-status-pill" data-tone={isMismatch ? 'danger' : 'ok'}>
                {festival === 0
                  ? t('农历新年', 'Lunar New Year')
                  : isMismatch
                    ? t('开斋节 · 忘了换色', 'Hari Raya, still red')
                    : t('开斋节', 'Hari Raya')}
              </span>
            </div>
            <div
              className="sc-envelope"
              style={{
                background: isGreen
                  ? 'linear-gradient(155deg, #15803d 0%, #0f5f2e 100%)'
                  : 'linear-gradient(155deg, #c81e1e 0%, #991b1b 100%)',
              }}
            >
              <div className="sc-envelope-flap" />
              <div className="sc-envelope-seal">{festival === 0 ? '福' : '✦'}</div>
              <div className="sc-envelope-title">
                {festival === 0
                  ? t('恭喜发财 · 咖啡利是', '恭喜发财 · Gong Xi Fa Cai')
                  : 'Selamat Hari Raya · Duit Raya'}
              </div>
              <div className="sc-envelope-sub">
                {festival === 0
                  ? t('农历新年电子红包', 'Lunar New Year e-packet')
                  : t('开斋节电子绿包', 'Hari Raya e-packet')}
              </div>
              <div className="sc-envelope-amount">S$ 8.80</div>
            </div>
          </div>

          <div className="sc-packet-col">
            <div className="sc-sub-head">
              <span>{t('开斋节礼金是怎么装进封套的', 'How duit raya got its envelope')}</span>
            </div>
            <ol className="sc-steps">
              {packetSteps.map((step) => (
                <li key={step.when[0]}>
                  <b>{t(...step.when)}</b>
                  <span>{t(...step.what)}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="sc-dock">
        <div className="sc-dock-row">
          <Choices
            label={t('节日封套', 'Packet')}
            options={t(
              ['农历新年', '开斋节（忘了换色）', '开斋节（绿包）'],
              ['Lunar New Year', 'Hari Raya (still red)', 'Hari Raya (green)'],
            )}
            value={festival}
            onChange={setFestival}
          />
        </div>
      </div>
    </>
  );
}

export function RedName() {
  const t = useT();
  const [redName, setRedName] = useState(true);
  const { theme } = useBrandTheme();

  return (
    <>
      <div className="sc-stage">
        <div className="sc-packet-col sc-name-col">
          <div className="sc-sub-head">
            <span>{t('取餐姓名（演示表单）', 'Pickup name (demo form)')}</span>
            <span className="sc-status-pill" data-tone={redName ? 'danger' : 'ok'}>
              {redName
                ? t('名字变成了红字', 'The name turned red')
                : t('红的只有边框和提示', 'Only the border and message are red')}
            </span>
          </div>
          <div className="sc-form-card">
            <div className="sc-form-bar" style={{ background: theme.hex }} />
            <span className="sc-form-label">{t('您的姓名', 'Your name')}</span>
            <div className="sc-input-mock" data-bad={redName}>
              <span lang="th" className="sc-input-value" style={{ color: redName ? 'var(--danger)' : 'var(--c-text)' }}>
                {t('สมชาย ใจดี（Somchai）', 'สมชาย ใจดี (Somchai)')}
              </span>
              <span className="sc-input-icon" aria-hidden="true">
                !
              </span>
            </div>
            <div className="sc-form-err">
              <span aria-hidden="true">!</span>{' '}
              {t('姓名太长，请缩短到 12 个字符以内。', 'Name is too long. Use 12 characters or fewer.')}
            </div>
          </div>
        </div>
      </div>

      <div className="sc-dock">
        <div className="sc-dock-row">
          <Toggle checked={redName} onChange={setRedName}>
            {t('报错时，把填进去的名字也标红', 'On error, turn the name itself red too')}
          </Toggle>
        </div>
      </div>
    </>
  );
}

const menuItems: readonly { name: string; desc: Pair; price: string; milk: number; iced: boolean }[] = [
  { name: 'Kopi O', desc: ['热黑咖啡 · 加糖', 'Hot, black, with sugar'], price: '$1.80', milk: 2, iced: false },
  { name: 'Kopi O Kosong', desc: ['热黑咖啡 · 不加糖', 'Hot, black, no sugar'], price: '$1.80', milk: 2, iced: false },
  {
    name: 'Kopi C Siew Dai',
    desc: ['淡奶 · 少甜', 'Evaporated milk, less sweet'],
    price: '$2.10',
    milk: 1,
    iced: false,
  },
  { name: 'Kopi Peng', desc: ['炼乳 · 加冰', 'Condensed milk, iced'], price: '$2.40', milk: 0, iced: true },
  {
    name: 'Teh O Kosong',
    desc: ['红茶 · 不加奶不加糖', 'Tea, no milk, no sugar'],
    price: '$1.70',
    milk: 2,
    iced: false,
  },
  { name: 'Yuan Yang Peng', desc: ['咖啡兑茶 · 加冰', 'Coffee and tea, iced'], price: '$2.50', milk: 0, iced: true },
];

export function Gray() {
  const t = useT();
  const [target, setTarget] = useState(0); // 0 = body (broken fixed), 1 = html (fixed works)
  const [scrolled, setScrolled] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { theme } = useBrandTheme();
  const pageGray = usePageGray();

  const onBody = target === 0;

  function scrollDemo(toBottom: boolean) {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: toBottom ? 170 : 0, behavior: 'smooth' });
  }

  return (
    <>
      <div className="sc-stage">
        <div className="sc-gray-grid">
          <div className="sc-gray-phone-wrap">
            <div className="sc-gray-phone-head">
              <code>{onBody ? 'body { filter: grayscale(1) }' : 'html { filter: grayscale(1) }'}</code>
              <span className="sc-status-pill" data-tone={onBody ? 'danger' : 'ok'}>
                {onBody
                  ? t('吸顶栏与悬浮按钮会滚走', 'Header and button scroll away')
                  : t('fixed 元素保持固定', 'Fixed elements stay put')}
              </span>
            </div>

            {/*
              Real CSS containing-block demo:
              .sc-viewport establishes a containing block for position:fixed via transform:translateZ(0).
              When filter:grayscale(1) is applied on .sc-fake-body (inside the scroller), CSS Filter Effects
              makes .sc-fake-body the new containing block for position:fixed descendants, so they scroll away!
              When filter:grayscale(1) is applied on .sc-viewport (simulating <html>), fixed elements stay pinned.
            */}
            <div className="sc-viewport" data-gray-root={!onBody}>
              <div
                ref={scrollRef}
                className="sc-viewport-scroll"
                onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 20)}
              >
                <div className="sc-fake-body" data-gray-body={onBody}>
                  <div className="sc-fixed-header" style={{ background: theme.hex, color: theme.inkOnSolid }}>
                    <span>{t('Kopi Shop · 菜单', 'Kopi Shop · Menu')}</span>
                    <span>
                      {onBody ? t('filter 在 body', 'filter on body') : t('filter 在 html', 'filter on html')}
                    </span>
                  </div>

                  <div className="sc-scroll-list">
                    <div className="sc-scroll-hint">
                      {t(
                        '↓ 在这个手机框里往下滚（或点「向下滚动」）',
                        '↓ Scroll inside this phone, or use the scroll button',
                      )}
                    </div>
                    {menuItems.map((item) => (
                      <div className="sc-scroll-item" key={item.name}>
                        <Cup iced={item.iced} milk={item.milk} />
                        <div className="sc-scroll-item-text">
                          <b>{item.name}</b>
                          <small>{t(...item.desc)}</small>
                        </div>
                        <span className="sc-scroll-price sc-tc" style={themeText(theme)}>
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="sc-fixed-fab"
                    style={{ background: theme.hex, color: theme.inkOnSolid }}
                    tabIndex={-1}
                  >
                    {t('去结账 · 1 杯', 'Checkout · 1 cup')}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="sc-gray-side">
            <div className="sc-gray-explain">
              <b>{t('为什么会跑掉？', 'Why do they drift off?')}</b>
              <p className="note">
                {t(
                  <>
                    CSS Filter Effects 规范规定：非 <code>none</code> 的 <code>filter</code> 会给后代里的{' '}
                    <code>position: fixed</code> 元素建立新的包含块，唯一的例外是文档根元素 <code>html</code>。
                  </>,
                  <>
                    Under the CSS Filter Effects spec, any <code>filter</code> other than <code>none</code> creates a
                    new containing block for <code>position: fixed</code> descendants. The only exception is the
                    document root, <code>html</code>.
                  </>,
                )}
              </p>
              <p className="note">
                {t(
                  <>
                    写在 <code>body</code> 上时，顶栏和右下角结账按钮变成相对滚动内容定位，页面一滚就跟着跑；挪到{' '}
                    <code>html</code> 上才会钉在视口里。
                  </>,
                  <>
                    With the filter on <code>body</code>, the header and checkout button are positioned against the
                    scrolling content, so they leave with it. Move it to <code>html</code> and they stay pinned to the
                    viewport.
                  </>,
                )}
              </p>
            </div>

            <div className="sc-gray-actions">
              <button type="button" className="sc-action-btn" onClick={() => scrollDemo(!scrolled)}>
                {scrolled
                  ? t('↑ 滚回手机顶部', '↑ Back to the top')
                  : t('↓ 向下滚动手机页面', '↓ Scroll the phone down')}
              </button>
            </div>

            <div className="sc-page-gray-box" data-active={pageGray}>
              <Toggle checked={pageGray} onChange={setPageGray}>
                {t('把整篇文章变灰（写在 html 上）', 'Turn this whole article grey (filter on html)')}
              </Toggle>
              <div className="note">
                {t(
                  '打开后往上翻：看看行情牌（没开箭头时）和红包封套还能不能一眼分清，再看看开头那杯 Kopi O 变了没有。',
                  'Then scroll back up. Can you still read the price board without arrows, or tell the two packets apart? And has the Kopi O at the top changed at all?',
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sc-dock">
        <div className="sc-dock-row">
          <Choices
            label={t('挂载位置', 'Filter on')}
            options={t(['加在 body 上（出 bug）', '加在 html 上（正常）'], ['body (broken)', 'html (works)'])}
            value={target}
            onChange={(i) => {
              setTarget(i);
              scrollDemo(true);
            }}
          />
          <span className="note">
            {t(
              '切换后自动滚动手机框，留意顶栏和右下角按钮。',
              'The phone scrolls when you switch. Watch the header and the checkout button.',
            )}
          </span>
        </div>
      </div>

      {pageGray && (
        <button type="button" className="sc-gray-exit-fab" onClick={() => setPageGray(false)}>
          {t('全页灰度已开启 · 点击恢复彩色', 'Greyscale is on · Tap to restore colour')}
        </button>
      )}
    </>
  );
}
