import { useState } from 'react';
import { Slider, useT } from '../sea-type/Controls';
import { Cup } from '../sea-type/Coffee';
import { BRAND_THEMES, themeText, useBrandTheme } from './themeStore';

export function Theme() {
  const t = useT();
  const { index, theme, setIndex } = useBrandTheme();

  return (
    <>
      <div className="sc-stage">
        <div className="sc-theme-grid">
          <div className="sc-phone-mini" aria-label={t('咖啡点单 App 预览', 'Coffee ordering app preview')}>
            <div className="sc-mini-topbar" style={{ background: theme.hex, color: theme.inkOnSolid }}>
              <span>Kopi Shop</span>
              <span className="sc-mini-badge">{t('演示界面', 'Demo')}</span>
            </div>
            <div className="sc-mini-body">
              <div className="sc-mini-card">
                <Cup iced={false} milk={2} />
                <div className="sc-mini-info">
                  <div className="sc-mini-title-row">
                    <b>Kopi O</b>
                    <span
                      className="sc-mini-promo sc-tc"
                      style={{
                        ...themeText(theme),
                        background: theme.softBg,
                        borderColor: `color-mix(in srgb, ${theme.hex} 32%, transparent)`,
                      }}
                    >
                      {t('早间减 $0.30', 'Mornings: $0.30 off')}
                    </span>
                  </div>
                  <div className="note">{t('热黑咖啡 · 加糖（O = 乌）', 'Hot, black, with sugar (O = black)')}</div>
                  <div className="sc-mini-foot">
                    <span className="sc-mini-price sc-tc" style={themeText(theme)}>
                      $1.80
                    </span>
                    <button
                      type="button"
                      className="sc-mini-cta"
                      style={{ background: theme.hex, color: theme.inkOnSolid }}
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      {t('立即点单', 'Order')}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="sc-theme-meta" aria-live="polite">
            <div
              className="sc-swatch-list"
              role="group"
              aria-label={t('选择 App 主题色', 'Choose the app theme colour')}
            >
              {BRAND_THEMES.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  className="sc-swatch-btn"
                  aria-pressed={index === i}
                  onClick={() => setIndex(i)}
                >
                  <span className="sc-swatch-dot" style={{ background: item.hex }} aria-hidden="true" />
                  <span>{t(...item.name)}</span>
                </button>
              ))}
            </div>
            <div className="sc-theme-readout">
              <span className="sc-theme-chip" style={{ borderColor: theme.hex }}>
                <i className="sc-swatch-dot" style={{ background: theme.hex }} />
                {t('当前主题：', 'Current theme: ')}
                {t(...theme.label)}
                {t('（', ' · ')}
                <code>{theme.hex}</code>
                {t('）', '')}
              </span>
              <p className="note">{t(...theme.note)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="sc-dock">
        <div className="sc-dock-row">
          <span className="note">
            {t(
              '选中的颜色会保存在本地，后面的颜色地图、表单和灰度实验会沿用它。',
              'Your choice is saved in this browser. The map, form and greyscale demos below will use it.',
            )}
          </span>
        </div>
      </div>
    </>
  );
}

function classifyHue(hue: number, t: ReturnType<typeof useT>) {
  const zh = hue < 162 ? t('绿', '绿 (lǜ)') : hue < 194 ? t('青（蓝绿交界）', '青 (qīng)') : t('蓝', '蓝 (lán)');
  const viShort = 'xanh';
  const viDetail =
    hue < 165
      ? t('xanh lá cây（树叶的 xanh）', 'xanh lá cây (leaf xanh)')
      : hue < 195
        ? t('xanh ngọc / xanh lơ（绿蓝过渡）', 'xanh ngọc / xanh lơ (in between)')
        : t('xanh dương / xanh nước biển（海水的 xanh）', 'xanh dương / xanh nước biển (sea-water xanh)');
  const th =
    hue < 165
      ? { word: 'เขียว', gloss: t('绿（khiao）', 'green (khiao)') }
      : hue < 212
        ? { word: 'ฟ้า', gloss: t('天蓝（fa）', 'sky blue (fa)') }
        : { word: 'น้ำเงิน', gloss: t('深蓝（nam-ngoen）', 'dark blue (nam-ngoen)') };
  return { zh, viShort, viDetail, th };
}

export function Names() {
  const t = useT();
  const [hue, setHue] = useState(188);
  const { theme } = useBrandTheme();
  const info = classifyHue(hue, t);
  const minHue = 110;
  const maxHue = 240;
  const pct = ((hue - minHue) / (maxHue - minHue)) * 100;
  const swatchColor = `hsl(${hue} 68% 44%)`;

  return (
    <>
      <div className="sc-stage">
        <div className="sc-names-top">
          <div className="sc-color-chip-lg" style={{ background: swatchColor }} aria-hidden="true" />
          <div className="sc-names-summary">
            <div className="sc-names-hue">
              {t('色相', 'Hue')} <code>{hue}°</code>
              <span className="note">{t('（绿 → 青 → 天蓝 → 深蓝）', ' (green → teal → sky blue → dark blue)')}</span>
            </div>
            <div className="sc-names-cards" aria-live="polite">
              <div className="sc-lang-card">
                <span className="sc-lang-k">{t('中文', 'Chinese')}</span>
                <b>{info.zh}</b>
                <small>
                  {t('日常偏二分，交界处偶用「青」', 'Usually green or blue, sometimes qīng at the border')}
                </small>
              </div>
              <div className="sc-lang-card">
                <span className="sc-lang-k">{t('越南语', 'Vietnamese')}</span>
                <b lang="vi">{info.viShort}</b>
                <small lang="vi">{info.viDetail}</small>
              </div>
              <div className="sc-lang-card">
                <span className="sc-lang-k">{t('泰语', 'Thai')}</span>
                <b lang="th">{info.th.word}</b>
                <small>{info.th.gloss}</small>
              </div>
            </div>
          </div>
        </div>

        <div className="sc-spectrum-wrap">
          <div className="sc-spectrum-bar" aria-hidden="true">
            <span className="sc-spectrum-pin" style={{ left: `${pct}%`, background: swatchColor }} />
          </div>
          <div
            className="sc-rails"
            aria-label={t('三种语言在绿到蓝区间的大致划分示意', 'Roughly where each language divides green from blue')}
          >
            <div className="sc-rail-row">
              <span className="sc-rail-label">{t('中文', 'Chinese')}</span>
              <div className="sc-rail-track">
                <span style={{ flex: 52, background: 'rgba(22, 163, 74, 0.14)', color: 'var(--ok)' }}>绿</span>
                <span style={{ flex: 32, background: 'rgba(8, 145, 178, 0.14)', color: 'var(--teal)' }}>青</span>
                <span style={{ flex: 46, background: 'rgba(37, 99, 235, 0.14)', color: 'var(--info)' }}>蓝</span>
              </div>
            </div>
            <div className="sc-rail-row">
              <span className="sc-rail-label">{t('越南语', 'Vietnamese')}</span>
              <div className="sc-rail-track">
                <span
                  lang="vi"
                  style={{ flex: 1, background: 'rgba(13, 148, 136, 0.16)', color: 'var(--teal)', fontWeight: 650 }}
                >
                  {t('xanh（绿与蓝共用，细分需补 xanh lá cây / xanh nước biển）', 'xanh, for both green and blue')}
                </span>
              </div>
            </div>
            <div className="sc-rail-row">
              <span className="sc-rail-label">{t('泰语', 'Thai')}</span>
              <div className="sc-rail-track">
                <span lang="th" style={{ flex: 55, background: 'rgba(22, 163, 74, 0.14)', color: 'var(--ok)' }}>
                  {t('เขียว 绿', 'เขียว green')}
                </span>
                <span lang="th" style={{ flex: 47, background: 'rgba(14, 165, 233, 0.16)', color: 'var(--teal)' }}>
                  {t('ฟ้า 天蓝', 'ฟ้า sky')}
                </span>
                <span lang="th" style={{ flex: 28, background: 'rgba(37, 99, 235, 0.16)', color: 'var(--info)' }}>
                  {t('น้ำเงิน 深蓝', 'น้ำเงิน dark')}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="sc-help-demo">
          <div className="sc-help-line">
            <span className="sc-help-tag">{t('演示帮助文案', 'Demo help text')}</span>
            <span>
              <span lang="vi">
                {t('「', '“')}Nhấn nút <b>màu xanh</b> để tiếp tục{t('」', '”')}
              </span>
              {t(
                <>
                  （请点击 <b>xanh</b> 色按钮继续）
                </>,
                <>
                  {' '}
                  (Tap the <b>xanh</b> button to continue)
                </>,
              )}
            </span>
          </div>
          <div className="sc-help-btns">
            <button
              type="button"
              className="sc-demo-btn"
              style={{ background: '#15803d', color: '#fff' }}
              tabIndex={-1}
            >
              {t('Xác nhận（确认）', 'Xác nhận (Confirm)')}
            </button>
            <button
              type="button"
              className="sc-demo-btn"
              style={{ background: '#1d4ed8', color: '#fff' }}
              tabIndex={-1}
            >
              {t('Xem thêm（详情）', 'Xem thêm (Details)')}
            </button>
            <span className="note">
              {t('两个按钮都叫', 'Both buttons are')} <code>màu xanh</code>
              {theme.id === 'green' || theme.id === 'blue'
                ? t(`（你选的${theme.label[0]}就在里面）`, ` (your ${theme.label[1]} is one of them)`)
                : ''}
            </span>
          </div>
        </div>
      </div>

      <div className="sc-dock">
        <Slider label={t('色相', 'Hue')} min={minHue} max={maxHue} unit="°" value={hue} onChange={setHue} />
      </div>
    </>
  );
}
