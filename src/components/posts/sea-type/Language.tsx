import { useState } from 'react';
import { Choices, Toggle, useT } from './Controls';

const glossary = [
  ['订单', 'Pesanan', 'Pesanan', '同源通用词', 'Order', 'Shared root'],
  ['免运费', 'Penghantaran percuma', 'Gratis ongkir', '印尼缩合 ongkos kirim → ongkir', 'Free shipping', 'ongkos kirim → ongkir'],
  ['取消', 'Batal', 'Batal', '同源通用词', 'Cancel', 'Shared root'],
  ['退款', 'Bayaran balik', 'Pengembalian dana', '马偏口语直译 · 印偏书面金融词', 'Refund', 'MY: literally “pay back” · ID: “return of funds”'],
  ['购物车', 'Troli', 'Keranjang', '马借英语 trolley · 印用“篮子”', 'Cart', 'MY from “trolley” · ID means “basket”'],
  ['地址', 'Alamat', 'Alamat', '同源通用词（阿拉伯语借词）', 'Address', 'Shared (from Arabic)'],
  ['下载', 'Muat turun', 'Unduh', '马直译 load down · 印取自爪哇语“采摘”', 'Download', 'MY calques “load down” · ID from Javanese “pick fruit”'],
  ['上传', 'Muat naik', 'Unggah', '马直译 load up · 印取自爪哇语“奉上”', 'Upload', 'MY calques “load up” · ID from Javanese “raise”'],
] as const;

export function Compare() {
  const t = useT();
  const [filter, setFilter] = useState(0);
  const sameCount = glossary.filter(([, a, b]) => a === b).length;
  const diffCount = glossary.length - sameCount;

  const visible = glossary.filter(([, a, b]) => filter === 0 || (filter === 1) === (a === b));

  return (
    <>
      <div className="sea-stage">
        <div className="compare-list" role="table" aria-label={t('马来语和印尼语对照', 'Malay and Indonesian compared')}>
          <div className="compare-row head" role="row">
            <span role="columnheader">{t('中文', 'English')}</span>
            <span role="columnheader">{t('马来语 (ms-MY)', 'Malay (ms-MY)')}</span>
            <span role="columnheader">{t('印尼语 (id-ID)', 'Indonesian (id-ID)')}</span>
            <span role="columnheader">{t('差异背景', 'Why')}</span>
          </div>
          {visible.map(([cn, ms, id, note, en, noteEn]) => {
            const same = ms === id;
            return (
              <div className="compare-row" key={cn} data-same={same} role="row">
                <span className="compare-zh" role="rowheader">
                  {t(cn, en)}
                </span>
                <span className="compare-val" lang="ms" role="cell">
                  {ms}
                </span>
                <span className="compare-val" lang="id" role="cell">
                  {id}
                  <span className="diff-badge" data-same={same}>
                    {same ? t('相同', 'same') : t('分叉', 'split')}
                  </span>
                </span>
                <span className="compare-note" role="cell">
                  {t(note, noteEn)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="sea-dock">
        <div className="sea-dock-row">
          <Choices
            label={t('筛选词条', 'Show')}
            options={t(
              [`全部 (${glossary.length})`, `相同 (${sameCount})`, `分叉 (${diffCount})`],
              [`All (${glossary.length})`, `Same (${sameCount})`, `Split (${diffCount})`],
            )}
            value={filter}
            onChange={setFilter}
          />
          <span className="note">{t('高频基础词常重合，但电商与互联网新词高度分化。', 'Everyday words overlap. Internet words don’t.')}</span>
        </div>
      </div>
    </>
  );
}

export function Local() {
  const t = useT();
  const [scene, setScene] = useState(2); // Start on Checkout Payment scene to show Register clash immediately
  const [lang, setLang] = useState(0);
  const [useSlang, setUseSlang] = useState(true);

  return (
    <>
      <div className="sea-stage">
        <div className="local-mock">
          {scene === 0 && (
            <div className="push-card" lang={lang ? 'zh-SG' : 'en-SG'}>
              <div className="push-head">
                <span className="push-app">
                  <span className="push-icon">K</span>
                  Kopi Shop
                </span>
                <span>{lang ? '刚刚' : 'now'}</span>
              </div>
              <div className="push-body">
                {lang ? '您的咖啡已做好，请到老巴刹取餐。' : 'Your coffee is ready. Collect at Lau Pa Sat.'}
              </div>
              <div className="push-pin">
                <span>📍 {lang ? '地图地名：老巴刹' : 'Map pin: Lau Pa Sat'}</span>
                <span className="status-pill" data-tone="warn">
                  {t('切忌直译成「旧市场」', 'Not “Old Market”')}
                </span>
              </div>
            </div>
          )}

          {scene === 1 && (
            <div className="dialogue" lang={lang ? 'zh-SG' : 'en-SG'}>
              <div className="bubble">
                {lang ? '顺路帮我打包一杯 Kopi，可以吗？' : 'Can help me dabao kopi?'}
              </div>
              <div className="bubble me">{lang ? '可以。' : 'Can.'}</div>
              <div className="note" style={{ textAlign: 'center' }}>
                {t('朋友间极简口语：', 'Between friends: ')}
                <code>dabao</code>
                {t(' 直接借自华语「打包」，回一个 ', ' is Mandarin for “takeaway”, and ')}
                <code>Can.</code>
                {t(' 就够了。', ' is all the reply you need.')}
              </div>
            </div>
          )}

          {scene === 2 && (
            <div className="pay-mock" lang={lang ? 'zh-SG' : 'en-SG'}>
              <div className="pay-mock-row">
                <span style={{ fontWeight: 600 }}>{lang ? '支付方式说明' : 'Payment methods'}</span>
                <span className="status-pill" data-tone={useSlang ? 'danger' : 'ok'}>
                  {useSlang ? t('口语语域错位', 'Wrong register') : t('契约型清晰文案', 'Clear terms')}
                </span>
              </div>
              <div className="note">{lang ? '用户问：可以刷卡吗？' : 'User asks: Can I pay by card?'}</div>
              <div className="pay-mock-answer" data-bad={useSlang}>
                {useSlang
                  ? lang
                    ? '可以。'
                    : 'Can.'
                  : lang
                    ? '支持 Visa、Mastercard、PayNow 及 Apple Pay（接受境外卡）。'
                    : 'Visa, Mastercard, PayNow & Apple Pay accepted (foreign cards supported).'}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="sea-dock">
        <div className="sea-dock-row">
          <Choices
            label={t('真实载体', 'Where')}
            options={t(['取餐推送', '朋友聊天', '收银台页面'], ['Pickup alert', 'Group chat', 'Checkout'])}
            value={scene}
            onChange={setScene}
          />
          <Choices label={t('语言', 'Language')} options={['English', t('新加坡华语', '华语 Mandarin')]} value={lang} onChange={setLang} />
        </div>
        {scene === 2 && (
          <Toggle checked={useSlang} onChange={setUseSlang}>
            {t('把朋友的极简回复「Can.」直接放到收银台页面', 'Put a friend’s “Can.” on the checkout page')}
          </Toggle>
        )}
      </div>
    </>
  );
}
