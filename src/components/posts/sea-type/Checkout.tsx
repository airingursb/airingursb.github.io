import { useState } from 'react';
import { Choices, Toggle, useAvailableWidth, useBrowser, useT } from './Controls';
import { Cup, useOrder } from './Coffee';

const shops = [
  {
    city: '新加坡',
    cityEn: 'Singapore',
    locale: 'en-SG',
    currency: 'SGD',
    price: 2.5,
    cart: 'Your order',
    pay: 'Confirm payment',
    title: 'Coffee',
    hold: 'Order received',
    thaiRisk: false,
  },
  {
    city: '吉隆坡',
    cityEn: 'Kuala Lumpur',
    locale: 'ms-MY',
    currency: 'MYR',
    price: 5,
    cart: 'Pesanan anda',
    pay: 'Sahkan pembayaran',
    title: 'Kopi',
    hold: 'Pesanan diterima',
    thaiRisk: false,
  },
  {
    city: '雅加达',
    cityEn: 'Jakarta',
    locale: 'id-ID',
    currency: 'IDR',
    price: 18000,
    cart: 'Pesanan Anda',
    pay: 'Konfirmasi pembayaran',
    title: 'Kopi',
    hold: 'Pesanan diterima',
    thaiRisk: false,
  },
  {
    city: '马尼拉',
    cityEn: 'Manila',
    locale: 'fil-PH',
    currency: 'PHP',
    price: 95,
    cart: 'Order mo',
    pay: 'Kumpirmahin ang bayad',
    title: 'Kape',
    hold: 'Natanggap na ang order mo',
    thaiRisk: false,
  },
  {
    city: '曼谷',
    cityEn: 'Bangkok',
    locale: 'th-TH',
    currency: 'THB',
    price: 60,
    cart: 'คำสั่งซื้อของคุณ',
    pay: 'ยืนยันการชำระเงิน',
    title: 'กาแฟ',
    hold: 'ได้รับคำสั่งซื้อแล้ว',
    thaiRisk: true,
  },
  {
    city: '胡志明市',
    cityEn: 'Ho Chi Minh City',
    locale: 'vi-VN',
    currency: 'VND',
    price: 35000,
    cart: 'Đơn hàng của bạn',
    pay: 'Xác nhận thanh toán',
    title: 'Cà phê',
    hold: 'Đã nhận đơn hàng',
    thaiRisk: false,
  },
  {
    city: '新加坡',
    cityEn: 'Singapore',
    locale: 'zh-SG',
    currency: 'SGD',
    price: 2.5,
    cart: '你的订单',
    pay: '确认付款',
    title: '咖啡',
    hold: '已收到订单',
    thaiRisk: false,
  },
] as const;

type Shop = (typeof shops)[number];

function amount(shop: Shop, value: number, keepIdrDecimals = false) {
  const opts: Intl.NumberFormatOptions = {
    style: 'currency',
    currency: shop.currency,
  };
  if (keepIdrDecimals && shop.currency === 'IDR') {
    opts.minimumFractionDigits = 2;
    opts.maximumFractionDigits = 2;
  }
  return new Intl.NumberFormat(shop.locale, opts).format(value);
}

function amountParts(shop: Shop, value: number, keepIdrDecimals: boolean) {
  const opts: Intl.NumberFormatOptions = {
    style: 'currency',
    currency: shop.currency,
  };
  if (keepIdrDecimals && shop.currency === 'IDR') {
    opts.minimumFractionDigits = 2;
    opts.maximumFractionDigits = 2;
  }
  return new Intl.NumberFormat(shop.locale, opts).formatToParts(value);
}

function dateLabel(locale: string, date: string, gregorian = false) {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'long',
    timeZone: 'UTC',
    calendar: gregorian ? 'gregory' : undefined,
  }).format(new Date(date + 'T00:00:00Z'));
}

function dateParts(locale: string, date: string, gregorian = false) {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'long',
    timeZone: 'UTC',
    calendar: gregorian ? 'gregory' : undefined,
  }).formatToParts(new Date(date + 'T00:00:00Z'));
}

const presetAmounts = ['1234.56', '1000', '35000'] as const;

export function Formats() {
  const t = useT();
  const [value, setValue] = useState('1234.56');
  const [date, setDate] = useState('2026-12-27');
  const [gregory, setGregory] = useState(false);
  const [keepIdrDecimals, setKeepIdrDecimals] = useState(true);
  const browser = useBrowser();
  const valid = value !== '' && Number.isFinite(+value) && +value >= 0;

  return (
    <>
      <div className="sea-stage">
        <div className="formats-inputs">
          <label>
            {t('测试金额（不做汇率换算）', 'Amount (no currency conversion)')}
            <input type="number" min="0" step="any" value={value} onChange={(e) => setValue(e.target.value)} />
          </label>
          <label>
            {t('测试日期', 'Date')}
            <input
              type="date"
              min="0001-01-01"
              max="9999-12-31"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
        </div>

        <div className="formats">
          {shops.slice(0, 6).map((shop) => {
            const isThaiBe = shop.locale === 'th-TH' && !gregory;
            return (
              <div className="format-row" key={shop.locale}>
                <span className="format-city">{t<string>(shop.city, shop.cityEn)}</span>
                <span className="format-money" lang={shop.locale}>
                  {browser && valid
                    ? amountParts(shop, +value, keepIdrDecimals).map((part, idx) =>
                        part.type === 'group' ? (
                          <span key={idx} className="part-group" title={t('千分位分隔符', 'thousands separator')}>
                            {part.value}
                          </span>
                        ) : part.type === 'decimal' ? (
                          <span key={idx} className="part-decimal" title={t('小数点', 'decimal mark')}>
                            {part.value}
                          </span>
                        ) : (
                          <span key={idx}>{part.value}</span>
                        ),
                      )
                    : '—'}
                </span>
                <span className="format-date" lang={shop.locale}>
                  {browser && date && date.length === 10
                    ? dateParts(shop.locale, date, gregory).map((part, idx) =>
                        part.type === 'year' && isThaiBe ? (
                          <span key={idx} className="part-year-be" title={t('泰国佛历 = 公历 + 543', 'Buddhist Era = Gregorian + 543')}>
                            {part.value} (+543)
                          </span>
                        ) : (
                          <span key={idx}>{part.value}</span>
                        ),
                      )
                    : '—'}
                </span>
              </div>
            );
          })}
        </div>

        <div className="format-legend">
          <span>
            <span className="part-group">, / .</span> {t('千分位分隔符', 'thousands')}
          </span>
          <span>
            <span className="part-decimal">. / ,</span> {t('小数点', 'decimal')}
          </span>
          <span>
            <span className="part-year-be">2569</span> {t('泰国佛历年份', 'Buddhist Era year')}
          </span>
        </div>
      </div>

      <div className="sea-dock">
        <div className="sea-dock-row">
          <Choices
            label={t('快捷数值', 'Try')}
            options={presetAmounts}
            value={presetAmounts.indexOf(value as (typeof presetAmounts)[number])}
            onChange={(i) => setValue(presetAmounts[i])}
          />
          <Toggle checked={keepIdrDecimals} onChange={setKeepIdrDecimals}>
            {t('印尼盾显示两位小数', 'Rupiah with decimals')}
          </Toggle>
          <Toggle checked={gregory} onChange={setGregory}>
            {t('强制统一公历', 'Force Gregorian')}
          </Toggle>
        </div>
      </div>
    </>
  );
}

export function Checkout() {
  const t = useT();
  const { container, width: available } = useAvailableWidth();
  const [market, setMarket] = useState(2); // Default Jakarta 320px
  const [screen, setScreen] = useState(0);
  const [flexible, setFlexible] = useState(false);
  const [leading, setLeading] = useState(false);
  const [local, setLocal] = useState(false);
  const [menu, setMenu] = useState(false);
  const [done, setDone] = useState(false);
  const browser = useBrowser();
  const order = useOrder();
  const shop = shops[market];
  const width = [320, 375, 430][screen];

  const price = local && browser ? amount(shop, shop.price, false) : shop.currency + ' ' + shop.price.toFixed(2);
  const date = local && browser ? dateLabel(shop.locale, '2026-12-27') : '2026-12-27';

  const checks = [
    {
      key: 'flexible',
      checked: flexible,
      toggle: () => setFlexible((v) => !v),
      title: t('按钮按内容排版', 'Let the button fit its text'),
      ok: t('按钮随语种自动换行/舒展，核心动作词完整可见', 'The label wraps or stretches, and every word shows'),
      fail: t(
        `320px 窄屏下「${shop.pay}」被硬限在 46% 宽度内发生截断`,
        `“${shop.pay}” is stuck in 46% of the row and gets cut off`,
      ),
    },
    {
      key: 'leading',
      checked: leading,
      toggle: () => setLeading((v) => !v),
      title: t('放宽行高（1.65）', 'Loosen the line height (1.65)'),
      ok: t('多声调与上下元音拥有足够呼吸空间', 'Tone marks and vowels have room above and below'),
      fail: shop.thaiRisk
        ? t('16px 紧行高正在裁切泰文按钮的顶部声调与下元音', 'A 16px line height is cutting into the Thai label')
        : t('16px 紧行高无余量（切到曼谷可立刻看到泰文被削顶）', 'A 16px line height leaves no slack (switch to Thailand to see it cut)'),
    },
    {
      key: 'local',
      checked: local,
      toggle: () => setLocal((v) => !v),
      title: t('本地金额与历法', 'Local money and dates'),
      ok: t(`已使用 ${shop.locale} 本地格式（${price} · ${date}）`, `Formatted for ${shop.locale} (${price} · ${date})`),
      fail: t(
        `仍显示硬编码格式 ${shop.currency} ${shop.price.toFixed(2)} 与公历 2026-12-27`,
        `Still hard-coded as ${shop.currency} ${shop.price.toFixed(2)} and 2026-12-27`,
      ),
    },
    {
      key: 'menu',
      checked: menu,
      toggle: () => setMenu((v) => !v),
      title: t('保留点单原名', 'Keep the order’s real name'),
      ok: t(`完整保留你的定制：${order.name}（${order.detail}）`, `Your order survives: ${order.name} (${order.detail})`),
      fail: t(
        `被粗暴翻成「${shop.title}」，咖啡师根本不知道你要奶/糖/冰`,
        `Flattened to “${shop.title}”. Milk? Sugar? Ice? Nobody knows`,
      ),
    },
  ];

  const passed = checks.filter((c) => c.checked).length;

  function reset() {
    setFlexible(false);
    setLeading(false);
    setLocal(false);
    setMenu(false);
    setDone(false);
  }

  return (
    <>
      <div className="sea-stage">
        <div className="checkout-grid">
          <div ref={container} className="simulator">
            <div
              className="phone-shell"
              lang={shop.locale}
              style={{ width, zoom: available ? Math.min(1, available / width) : 1 }}
            >
              <div className="phone-bar">
                <span>9:41</span>
                <span>
                  {t<string>(shop.city, shop.cityEn)} · {width}px
                </span>
                <span>5G</span>
              </div>
              <div className="receipt-body">
                <div className="bill-title">{done ? shop.hold : shop.cart}</div>
                <div className="note">{date}</div>
                <div className="item">
                  <Cup iced={order.iced} milk={order.milk} />
                  <div>
                    <div style={{ fontWeight: 650 }}>{menu ? order.name : shop.title}</div>
                    <div className="note">{menu ? `${order.detail} · × 1` : '× 1'}</div>
                  </div>
                </div>
                <div className="pay">
                  <span className="pay-price">{price}</span>
                  {!done && (
                    <button
                      type="button"
                      style={{
                        maxWidth: flexible ? '100%' : '46%',
                        whiteSpace: flexible ? 'normal' : 'nowrap',
                        lineHeight: leading ? 1.65 : '16px',
                        boxShadow: !flexible || (!leading && shop.thaiRisk) ? 'inset 0 0 0 2px var(--danger)' : undefined,
                      }}
                      onClick={() => setDone(true)}
                    >
                      <span>{shop.pay}</span>
                    </button>
                  )}
                </div>
                {done && (
                  <div className="note" role="status" lang={t('zh', 'en')} style={{ marginTop: 10 }}>
                    {t('模拟订单已完成，没有扣款。', 'Pretend order placed. Nobody was charged.')}{' '}
                    <button type="button" className="reset-btn" onClick={() => setDone(false)}>
                      {t('返回修改', 'Go back')}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="audit-card">
            <div className="audit-head">
              <span>{t('国际化验收清单', 'Localization checklist')}</span>
              <span className="status-pill" data-tone={passed === 4 ? 'ok' : 'danger'}>
                {passed === 4
                  ? t('4 / 4 咖啡师能做出来', '4 / 4 · The barista can make it')
                  : t(`通过 ${passed} / 4`, `${passed} / 4 passed`)}
              </span>
            </div>
            <div className="audit-list">
              {checks.map((item) => (
                <button
                  type="button"
                  key={item.key}
                  className="audit-item"
                  data-ok={item.checked}
                  onClick={item.toggle}
                  aria-pressed={item.checked}
                >
                  <span className="audit-dot" aria-hidden="true">
                    {item.checked ? '✓' : '✕'}
                  </span>
                  <span>
                    <b>{item.title}</b>
                    <small>{item.checked ? item.ok : item.fail}</small>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="sea-dock">
        <div className="sea-dock-row">
          <Choices
            label={t('分店市场', 'Branch')}
            options={t(
              ['新加坡·英', '马来西亚', '印尼', '菲律宾', '泰国', '越南', '新加坡·中'],
              ['SG · English', 'Malaysia', 'Indonesia', 'Philippines', 'Thailand', 'Vietnam', 'SG · 中文'],
            )}
            value={market}
            onChange={(i) => {
              setMarket(i);
              setDone(false);
            }}
          />
        </div>
        <div className="sea-dock-row">
          <Choices label={t('模拟屏宽', 'Screen')} options={['320 px', '375 px', '430 px']} value={screen} onChange={setScreen} />
          <button className="reset-btn" type="button" onClick={reset}>
            {t('重置为「只翻译文字」', 'Reset to “just translated”')}
          </button>
        </div>
      </div>
    </>
  );
}
