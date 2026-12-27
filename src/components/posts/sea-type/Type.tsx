import { useEffect, useLayoutEffect, useRef, useState, type Ref } from 'react';
import { Choices, Slider, Toggle, useAvailableWidth, useBrowser, useT } from './Controls';

const languageNames: Record<string, string> = {
  中文: 'Chinese',
  英语: 'English',
  马来语: 'Malay',
  印尼语: 'Indonesian',
  菲律宾语: 'Filipino',
  泰语: 'Thai',
  越南语: 'Vietnamese',
};

const labelSets = [
  {
    name: '加入购物车',
    rows: [
      ['中文', 'zh-SG', '加入购物车'],
      ['英语', 'en-SG', 'Add to cart'],
      ['马来语', 'ms', 'Tambah ke troli'],
      ['印尼语', 'id', 'Tambahkan ke keranjang'],
      ['菲律宾语', 'fil', 'Idagdag sa cart'],
      ['泰语', 'th', 'เพิ่มลงในรถเข็น'],
      ['越南语', 'vi', 'Thêm vào giỏ hàng'],
    ],
  },
  {
    name: '确认取消订单',
    rows: [
      ['中文', 'zh-SG', '确认取消订单'],
      ['英语', 'en-SG', 'Confirm cancellation'],
      ['马来语', 'ms', 'Sahkan pembatalan pesanan'],
      ['印尼语', 'id', 'Konfirmasi pembatalan pesanan'],
      ['菲律宾语', 'fil', 'Kumpirmahin ang pagkansela'],
      ['泰语', 'th', 'ยืนยันการยกเลิกคำสั่งซื้อ'],
      ['越南语', 'vi', 'Xác nhận hủy đơn hàng'],
    ],
  },
] as const;

function ButtonSample({
  row,
  width,
  size,
  mode,
  baseline,
  showRuler,
  showRulerTag,
  onMeasure,
  container,
}: {
  container?: Ref<HTMLDivElement>;
  row: readonly [string, string, string];
  width: number;
  size: number;
  mode: number;
  baseline: number;
  showRuler: boolean;
  showRulerTag: boolean;
  onMeasure: (lang: string, px: number) => void;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const t = useT();
  const [pixels, measure] = useState(0);
  const [label, lang, text] = row;

  useEffect(() => {
    if (!ref.current) return;
    const update = () => {
      if (!ref.current) return;
      const w = Math.ceil(ref.current.getBoundingClientRect().width);
      measure(w);
      onMeasure(lang, w);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [lang, text, size]);

  const needed = pixels ? pixels + 24 : 0;
  const clipped = mode === 0 && needed > width;
  const ratio = baseline && pixels ? pixels / baseline : 0;
  const fillPct = ratio ? Math.min(100, (ratio / 2.6) * 100) : 0;

  return (
    <div className="sample">
      <span className="sample-lang">{t(label, languageNames[label])}</span>
      <div className="sample-track" ref={container} lang={lang} style={{ fontSize: size }}>
        <span className="measure" ref={ref}>
          {text}
        </span>
        {showRuler && (
          <span className="ruler-line" style={{ left: width }} aria-hidden="true">
            {showRulerTag && <span className="ruler-tag">{width}px</span>}
          </span>
        )}
        <div
          className="mock-button"
          data-clipped={clipped}
          style={{
            width: mode === 2 ? 'fit-content' : width,
            whiteSpace: mode === 0 ? 'nowrap' : 'normal',
          }}
        >
          {text}
        </div>
      </div>
      <div className="ratio-cell">
        <div className="ratio-top">
          <span>{pixels ? `${pixels}px` : '–'}</span>
          <b data-over={clipped}>{ratio ? `${ratio.toFixed(1)}×` : '–'}</b>
        </div>
        <div className="ratio-bar">
          <div className="ratio-fill" data-over={clipped} style={{ width: `${fillPct}%` }} />
        </div>
      </div>
    </div>
  );
}

export function Width() {
  const t = useT();
  const { container, width: available } = useAvailableWidth();
  const [preset, setPreset] = useState(0);
  const [requested, setWidth] = useState(120);
  const max = Math.min(280, available || 280);
  const width = Math.min(requested, max);
  const [size, setSize] = useState(16);
  const [mode, setMode] = useState(0);
  const [measured, setMeasured] = useState<Record<string, number>>({});

  const rows = labelSets[preset].rows;
  const baseline = measured['zh-SG'] || 0;
  const clippedCount =
    mode === 0 ? rows.filter(([, lang]) => (measured[lang] || 0) + 24 > width).length : 0;

  function handleMeasure(lang: string, px: number) {
    setMeasured((prev) => (prev[lang] === px ? prev : { ...prev, [lang]: px }));
  }

  return (
    <>
      <div className="sea-stage">
        <div className="width-stage-head">
          <span className="note">{t('红线为按钮上限，右侧为纯文本宽与相对中文的膨胀倍率（按钮含左右 24px 留白）。', 'The red line is the button’s limit. On the right: text width, and how it compares with the Chinese original. Buttons add 24 px of padding.')}</span>
          <span className="status-pill" data-tone={clippedCount > 0 ? 'danger' : 'ok'}>
            {clippedCount > 0 ? t(`${clippedCount} / ${rows.length} 个语种被截断`, `${clippedCount} of ${rows.length} cut off`) : t('全部完整显示', 'All fit')}
          </span>
        </div>

        <div className="samples" style={{ paddingTop: mode !== 2 ? 12 : 0 }}>
          {rows.map((row, i) => (
            <ButtonSample
              key={`${preset}-${row[1]}`}
              container={i === 0 ? container : undefined}
              row={row}
              width={width}
              size={size}
              mode={mode}
              baseline={baseline}
              showRuler={mode !== 2}
              showRulerTag={i === 0}
              onMeasure={handleMeasure}
            />
          ))}
        </div>
      </div>

      <div className="sea-dock">
        <div className="sea-dock-row">
          <Choices label={t('示例文案', 'Label')} options={t(['加入购物车', '确认取消订单'], ['Add to cart', 'Confirm cancellation'])} value={preset} onChange={setPreset} />
          <Choices label={t('按钮策略', 'Button')} options={t(['单行截断', '允许换行', '自适应宽'], ['Truncate', 'Wrap', 'Fit text'])} value={mode} onChange={setMode} />
        </div>
        {mode !== 2 && <Slider label={t('按钮宽度', 'Width')} min={88} max={max} value={width} onChange={setWidth} />}
        <Slider label={t('字号', 'Font size')} min={12} max={20} value={size} onChange={setSize} />
      </div>
    </>
  );
}

const THAI_SIZE = 16;
const THAI_ZOOM = 3;
const thaiAddress = 'ที่อยู่ผู้ซื้อ';

export function Thai() {
  const t = useT();
  const [height, setHeight] = useState(20);
  const [clip, setClip] = useState(true);
  const [level, setLevel] = useState(2);
  const specimen = useRef<HTMLDivElement>(null);
  const [ink, setInk] = useState({ top: 0.73, bottom: 0.64 });

  // How far the ink reaches above and below the middle of the line box, in em.
  // Measured in the reader's own font: fallback fonts draw Thai at different heights.
  useEffect(() => {
    const context = document.createElement('canvas').getContext('2d');
    if (!context || !specimen.current) return;
    context.font = `100px ${getComputedStyle(specimen.current).fontFamily}`;
    const m = context.measureText(thaiAddress);
    const baseline = (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
    if (!Number.isFinite(baseline)) return;
    setInk({
      top: (m.actualBoundingBoxAscent - baseline) / 100,
      bottom: (m.actualBoundingBoxDescent + baseline) / 100,
    });
  }, []);

  const cutTop = Math.max(0, ink.top * THAI_SIZE - height / 2);
  const cutBottom = Math.max(0, ink.bottom * THAI_SIZE - height / 2);
  const overflows = cutTop + cutBottom > 0.25;
  const isClipped = clip && overflows;
  const ratio = (height / THAI_SIZE).toFixed(2);
  const minRatio = (Math.max(ink.top, ink.bottom) * 2).toFixed(2);
  const displayLeft = ['ท', 'ที', 'ที่'][level];
  const displayRight = ['ผ', 'ผู', 'ผู้'][level];

  return (
    <>
      <div className="sea-stage">
        <div className="thai-anatomy">
          <div className="thai-diagram">
            <div className="thai-tiers" aria-hidden="true">
              <div className="thai-tier-line" style={{ color: 'var(--warn)' }}>
                <span>{t('4 声调', '4 tone')}</span>
              </div>
              <div className="thai-tier-line" style={{ color: 'var(--ok)' }}>
                <span>{t('3 上元音', '3 upper vowel')}</span>
              </div>
              <div className="thai-tier-line" style={{ color: 'var(--soft)' }}>
                <span>{t('2 基线辅音', '2 consonant')}</span>
              </div>
              <div className="thai-tier-line" style={{ color: 'var(--info)' }}>
                <span>{t('1 下元音', '1 lower vowel')}</span>
              </div>
            </div>
            <div className="thai-glyphs" lang="th">
              <span>{displayLeft}</span>
              <span>{displayRight}</span>
            </div>
          </div>

          <div className="thai-parts-card">
            <div className="thai-word-row">
              <div className="thai-word-row-head">
                <b lang="th">{displayLeft}</b>
                <span>{t('向上叠两层', 'stacks two up')}</span>
              </div>
              <div className="thai-chips" lang="th">
                <span className="thai-chip" data-tier="base" data-active="true">
                  <span className="thai-sym">ท</span> {t('辅音', 'consonant')}
                </span>
                <span className="thai-chip" data-tier="upper" data-active={level >= 1}>
                  + <span className="thai-sym">อี</span> {t('上元音', 'upper vowel')}
                </span>
                <span className="thai-chip" data-tier="tone" data-active={level >= 2}>
                  + <span className="thai-sym">อ่</span> {t('声调', 'tone')}
                </span>
              </div>
            </div>

            <div className="thai-word-row">
              <div className="thai-word-row-head">
                <b lang="th">{displayRight}</b>
                <span>{t('上下同时伸出', 'grows both ways')}</span>
              </div>
              <div className="thai-chips" lang="th">
                <span className="thai-chip" data-tier="base" data-active="true">
                  <span className="thai-sym">ผ</span> {t('辅音', 'consonant')}
                </span>
                <span className="thai-chip" data-tier="lower" data-active={level >= 1}>
                  + <span className="thai-sym">อู</span> {t('下元音', 'lower vowel')}
                </span>
                <span className="thai-chip" data-tier="tone" data-active={level >= 2}>
                  + <span className="thai-sym">อ้</span> {t('声调', 'tone')}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="clip-section">
          <div className="clip-meta">
            <span>
              {t(
                `「买家地址」，${THAI_SIZE} px 字号，放大 ${THAI_ZOOM} 倍（红影是被切掉的笔画）`,
                `“Buyer’s address” at ${THAI_SIZE} px, magnified ${THAI_ZOOM}× (red = strokes cut off)`,
              )}
            </span>
            <span className="status-pill" data-tone={isClipped ? 'danger' : 'ok'}>
              {isClipped
                ? cutTop > 0.25
                  ? t(`顶上削掉 ${cutTop.toFixed(1)} px`, `Top loses ${cutTop.toFixed(1)} px`)
                  : t(`底下削掉 ${cutBottom.toFixed(1)} px`, `Bottom loses ${cutBottom.toFixed(1)} px`)
                : overflows
                  ? t('溢出行框，但没被裁', 'Overflows, but not cut')
                  : t('字形完整可见', 'Nothing cut')}
            </span>
          </div>
          <div className="type-window">
            <div
              className="clip-stack"
              ref={specimen}
              lang="th"
              style={{ fontSize: THAI_SIZE * THAI_ZOOM, lineHeight: `${height * THAI_ZOOM}px` }}
            >
              {clip && (
                <div className="clip-ghost" aria-hidden="true">
                  {thaiAddress}
                </div>
              )}
              <div
                className="clip-box"
                data-danger={isClipped}
                style={{ overflow: clip ? 'hidden' : 'visible' }}
              >
                {thaiAddress}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sea-dock">
        <div className="sea-dock-row">
          <Choices label={t('叠加层数', 'Layers')} options={t(['1 仅辅音', '2 +元音', '3 +声调'], ['Consonant', '+ vowel', '+ tone'])} value={level} onChange={setLevel} />
          <Toggle checked={clip} onChange={setClip}>
            {t('overflow: hidden（裁剪溢出）', 'overflow: hidden')}
          </Toggle>
        </div>
        <Slider label={t('行高', 'Line height')} min={14} max={36} value={height} onChange={setHeight} />
        <span className="note">
          {t(
            `当前行高是字号的 ${ratio} 倍。用你这台设备的泰文字体算，至少要 ${minRatio} 倍才不会裁到字。`,
            `Line height is ${ratio}× the font size. With the Thai font on your device, nothing gets cut from ${minRatio}× up.`,
          )}
        </span>
      </div>
    </>
  );
}

const vowels = [
  ['a', 'ă', 'â'],
  ['e', 'ê'],
  ['o', 'ô', 'ơ'],
] as const;
const accents = ['', '\u0301', '\u0300', '\u0309', '\u0303', '\u0323'] as const;

function renderWithFallback(text: string, simulateBroken: boolean) {
  if (!simulateBroken) return text;
  return Array.from(text).map((ch, idx) => {
    const needsExtended = ch.codePointAt(0)! > 0x00ff;
    return needsExtended ? (
      <span key={idx} className="vi-broken-glyph" title="font fallback">
        {ch}
      </span>
    ) : (
      <span key={idx}>{ch}</span>
    );
  });
}

export function Vietnamese() {
  const t = useT();
  const [root, setRoot] = useState(1);
  const [variant, setVariant] = useState(1);
  const [tone, setTone] = useState(4);
  const [brokenFont, setBrokenFont] = useState(true);

  const base = vowels[root][variant] ?? vowels[root][0];
  const forms = accents.map((acc) => (base + acc).normalize('NFC'));
  const finalChar = forms[tone];
  const upperBase = vowels[root][0].toUpperCase();
  const upperFinal = finalChar.toUpperCase();

  return (
    <>
      <div className="sea-stage">
        <div className="vi-grid">
          <div className="vi-panel">
            <div className="vi-panel-title">
              <span>{t('双层符号构造', 'Two marks, two jobs')}</span>
              <span>{t('字母 ≠ 声调', 'letter ≠ tone')}</span>
            </div>
            <div className="vi-steps" lang="vi">
              <div className="vi-step-item">
                <span className="vi-step-glyph">{vowels[root][0]}</span>
                <span className="vi-step-cap">{t('拉丁字母', 'Latin letter')}</span>
              </div>
              <span className="vi-arrow">→</span>
              <div className="vi-step-item">
                <span className="vi-step-glyph" style={{ color: 'var(--info)' }}>
                  {base}
                </span>
                <span className="vi-step-cap">{t('元音变体', 'vowel')}</span>
              </div>
              <span className="vi-arrow">→</span>
              <div className="vi-step-item">
                <span className="vi-step-glyph" style={{ color: 'var(--ink)' }}>
                  {finalChar}
                </span>
                <span className="vi-step-cap">{t('叠加声调', 'with tone')}</span>
              </div>
            </div>
            <div className="vi-cap-demo" lang="vi">
              <div className="vi-cap-pair">
                <span className="vi-guide-top" aria-hidden="true" />
                <span className="vi-guide-base" aria-hidden="true" />
                <span style={{ opacity: 0.45 }}>{upperBase}</span>{' '}
                <span style={{ color: 'var(--ink)' }}>{upperFinal}</span>
              </div>
              <span className="note" style={{ textAlign: 'left', maxWidth: '14em' }}>
                {t('大写时双层符号大幅突破 Cap Height（橙线），紧行高海报极易顶头。', 'In capitals the marks shoot past cap height (orange line) and into the line above.')}
              </span>
            </div>
          </div>

          <div className="vi-panel">
            <div className="vi-panel-title">
              <span>{t('字体回退撕裂模拟', 'Font fallback, simulated')}</span>
              <span className="status-pill" data-tone={brokenFont ? 'danger' : 'ok'}>
                {brokenFont ? t('缺扩展区 · 勒索信效应', 'Ransom note') : t('完整越南语字库', 'Full Vietnamese set')}
              </span>
            </div>
            <div className="vi-fallback-box" lang="vi">
              <div className="vi-sample-line">{renderWithFallback('MIỄN PHÍ GIAO HÀNG', brokenFont)}</div>
              <div className="vi-sample-line sub">{renderWithFallback('Nguyễn Thị Bích Ngọc', brokenFont)}</div>
            </div>
            <div className="note" style={{ textAlign: 'left' }}>
              {brokenFont
                ? t('红框字符在纯英文字体中缺失（属于 Latin Extended Additional），被迫回退到系统无衬线体，字重与高度瞬间撕裂。', 'The boxed letters live in Latin Extended Additional. The display font doesn’t have them, so a system sans steps in with its own weight and height.')
                : t('选用覆盖 Latin Extended Additional 的字库（如 Noto / Be Vietnam Pro / Inter），所有重音字母与基字和谐统一。', 'With a font that covers Latin Extended Additional (Noto, Be Vietnam Pro, Inter), every accented letter matches its neighbours.')}
            </div>
          </div>
        </div>
      </div>

      <div className="sea-dock">
        <div className="sea-dock-row">
          <Choices
            label={t('基础字母', 'Letter')}
            options={['a', 'e', 'o']}
            value={root}
            onChange={(i) => {
              setRoot(i);
              setVariant(1);
            }}
          />
          <Choices label={t('元音变体', 'Vowel')} options={vowels[root]} value={variant} onChange={setVariant} />
        </div>
        <div className="sea-dock-row">
          <Choices label={t('六声调', 'Tone')} options={forms} value={tone} onChange={setTone} />
          <Toggle checked={brokenFont} onChange={setBrokenFont}>
            {t('模拟缺失越南语字库的回退撕裂', 'Use a font without Vietnamese')}
          </Toggle>
        </div>
      </div>
    </>
  );
}

const sentence = 'คุณสามารถติดตามสถานะการจัดส่งได้ตลอดเวลา';
const fallbackTokens = [
  ['คุณ', '你'],
  ['สามารถ', '可以'],
  ['ติดตาม', '跟踪'],
  ['สถานะ', '状态'],
  ['การ', '(名词化)'],
  ['จัดส่ง', '配送'],
  ['ได้', '能够'],
  ['ตลอด', '始终'],
  ['เวลา', '时间'],
] as const;

const glossEn: Record<string, string> = {
  คุณ: 'you',
  สามารถ: 'can',
  ติดตาม: 'track',
  สถานะ: 'status',
  การ: '(noun)',
  จัดส่ง: 'delivery',
  จัด: 'arrange',
  ส่ง: 'send',
  ได้: 'able',
  ตลอด: 'throughout',
  เวลา: 'time',
};

const glossMap: Record<string, string> = {
  ...Object.fromEntries(fallbackTokens),
  จัด: '安排',
  ส่ง: '发送',
};

export function Breaks() {
  const t = useT();
  const { container, width: available } = useAvailableWidth();
  const [requested, setWidth] = useState(204);
  const max = Math.min(280, available || 280);
  const width = Math.min(requested, max);
  const [highlight, setHighlight] = useState(true);
  const [showGloss, setShowGloss] = useState(true);
  const [splitIndices, setSplitIndices] = useState<number[]>([]);
  const badBoxRef = useRef<HTMLDivElement>(null);
  const browser = useBrowser();

  const words =
    browser && typeof Intl.Segmenter === 'function'
      ? Array.from(new Intl.Segmenter('th', { granularity: 'word' }).segment(sentence), (part) => part.segment)
      : fallbackTokens.map(([w]) => w);

  useLayoutEffect(() => {
    if (!badBoxRef.current) return;
    const spans = badBoxRef.current.querySelectorAll<HTMLSpanElement>('.tk');
    const broken: number[] = [];
    spans.forEach((span, idx) => {
      if (span.getClientRects().length > 1) broken.push(idx);
    });
    setSplitIndices((prev) =>
      prev.length === broken.length && prev.every((v, i) => v === broken[i]) ? prev : broken,
    );
  }, [width, browser, words.length]);

  return (
    <>
      <div className="sea-stage">
        <div className="breaks-metrics">
          <span className="note">
            {t('空格数', 'Spaces')} <b>0</b> · {t('按空格分词', 'split by space')} <b>{t('1 词', '1 word')}</b> ·{' '}
            <code>Intl.Segmenter</code> {t('分词', '')} <b>{t(`${words.length} 词`, `${words.length} words`)}</b>
          </span>
          <span className="status-pill" data-tone={splitIndices.length > 0 ? 'danger' : 'ok'}>
            {splitIndices.length > 0
              ? t(`强制拆字劈开了 ${splitIndices.length} 个词`, `break-all split ${splitIndices.length} word${splitIndices.length > 1 ? 's' : ''}`)
              : t('当前宽度恰好未劈开词，试着拖动栏宽', 'No word split at this width. Drag the slider.')}
          </span>
        </div>

        <div className="breaks-grid">
          <div className="break-card" ref={container}>
            <div className="break-card-head">
              <span>word-break: break-all</span>
              <span className="status-pill" data-tone={splitIndices.length > 0 ? 'danger' : 'warn'}>
                {splitIndices.length > 0 ? t('✕ 词被劈断', '✕ Words split') : t('危险策略', 'Risky')}
              </span>
            </div>
            <div
              ref={badBoxRef}
              lang="th"
              className={`break-box ${highlight ? 'boundaries' : ''}`}
              style={{ width, wordBreak: 'break-all' }}
            >
              {words.map((word, j) => (
                <span key={j} className="tk" data-split={splitIndices.includes(j)}>
                  {word}
                </span>
              ))}
            </div>
          </div>

          <div className="break-card">
            <div className="break-card-head">
              <span>word-break: normal</span>
              <span className="status-pill" data-tone="ok">
                {t('✓ 浏览器自己查词典', '✓ Dictionary breaks')}
              </span>
            </div>
            <div
              lang="th"
              className={`break-box ${highlight ? 'boundaries' : ''}`}
              style={{ width, wordBreak: 'normal' }}
            >
              {words.map((word, j) => (
                <span key={j} className="tk">
                  {word}
                </span>
              ))}
            </div>
          </div>
        </div>

        {showGloss && (
          <div className="gloss-strip" aria-label={t('泰文逐词释义', 'Word-by-word gloss')}>
            {words.map((word, idx) => (
              <span className="gloss-pill" key={idx} lang="th">
                <span>{word}</span>
                <small lang={t('zh', 'en')}>{t(glossMap[word] || '词', glossEn[word] || 'word')}</small>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="sea-dock">
        <Slider label={t('栏宽', 'Column')} min={130} max={max} value={width} onChange={setWidth} />
        <div className="sea-dock-row">
          <Toggle checked={highlight} onChange={setHighlight}>
            {t('高亮词边界（红字表示被劈断）', 'Show words (red = split)')}
          </Toggle>
          <Toggle checked={showGloss} onChange={setShowGloss}>
            {t('显示逐词中文释义', 'Show glosses')}
          </Toggle>
        </div>
      </div>
    </>
  );
}

const examples = ['Nguyễn', 'ễ', 'ที่', '你好', '👨‍👩‍👧‍👦'] as const;

export function Count() {
  const t = useT();
  const [input, setInput] = useState('Nguyễn');
  const [form, setForm] = useState(2); // Default NFD to immediately trigger 8/6!
  const browser = useBrowser();

  const value = form === 0 ? input : input.normalize(form === 1 ? 'NFC' : 'NFD');
  const nfcValue = input.normalize('NFC');
  const differsFromNfc = value !== nfcValue;
  const points = Array.from(value);
  const units =
    browser && typeof Intl.Segmenter === 'function'
      ? Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(value)).length
      : points.length;
  const utf8Bytes = new TextEncoder().encode(value).length;
  const jsLength = value.length;
  const limit = 6;
  const isOver = jsLength > limit;

  return (
    <>
      <div className="sea-stage">
        <div className="name-form">
          <div className="name-form-head">
            <span>
              {t('取餐姓名（前端校验：', 'Pickup name (check: ')}
              <code>str.length &lt;= {limit}</code>
              {t('）', ')')}
            </span>
            {differsFromNfc && (
              <span className="status-pill" data-tone="warn">
                NFC === NFD → false
              </span>
            )}
          </div>
          <div className="name-input-wrap" data-over={isOver}>
            <input
              aria-label={t('取餐姓名', 'Pickup name')}
              type="text"
              maxLength={80}
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <span className="name-counter" data-over={isOver}>
              {jsLength} / {limit}
            </span>
          </div>
          <div className={isOver ? 'name-error' : 'name-ok'} role="status">
            {isOver
              ? t(
                  `✕ 名字太长，请重新输入（肉眼只有 ${units} 个字，但 JS .length 算出了 ${jsLength}）`,
                  `✕ Name too long (you see ${units}, JS .length says ${jsLength})`,
                )
              : t(
                  `✓ 校验通过（肉眼 ${units} 字，JS .length = ${jsLength}）`,
                  `✓ Looks good (you see ${units}, JS .length = ${jsLength})`,
                )}
          </div>
        </div>

        <div className="stats" aria-live="polite">
          <div className="stat-card">
            <b>{utf8Bytes}</b>
            <span>{t('UTF-8 字节', 'UTF-8 bytes')}</span>
            <small>{t('网络传输 / 存储', 'network / storage')}</small>
          </div>
          <div className="stat-card" data-alert={isOver}>
            <b>{jsLength}</b>
            <span>JS .length</span>
            <small>{t('UTF-16 码元', 'UTF-16 code units')}</small>
          </div>
          <div className="stat-card">
            <b>{points.length}</b>
            <span>{t('Unicode 码点', 'Code points')}</span>
            <small>Array.from</small>
          </div>
          <div className="stat-card">
            <b>{browser ? units : '–'}</b>
            <span>{t('扩展字素簇', 'Grapheme clusters')}</span>
            <small>{t('肉眼字数', 'what you see')}</small>
          </div>
        </div>

        <div className="points" aria-label={t('Unicode 码点拆解', 'Code points')}>
          {points.map((point, i) => {
            const cp = point.codePointAt(0)!;
            const isMark = /\p{M}/u.test(point);
            const isZwj = point === '\u200d';
            const isAstral = cp > 0xffff;
            const kind = isZwj ? 'zwj' : isMark ? 'mark' : isAstral ? 'astral' : 'base';
            const tag = isZwj
              ? t('连接符', 'joiner')
              : isMark
                ? t('组合符号', 'mark')
                : isAstral
                  ? t('2 码元', '2 units')
                  : t('基字符', 'base');
            const isThaiMark = /[\u0E31-\u0E4E]/.test(point);
            return (
              <div className="pt-tile" key={i} data-kind={kind}>
                <span className="pt-char" lang={isThaiMark ? 'th' : undefined} data-thai-mark={isThaiMark || undefined}>
                  {isThaiMark ? 'อ' : isMark ? '◌' : ''}
                  {isZwj ? 'ZWJ' : point}
                </span>
                <span className="pt-code">U+{cp.toString(16).toUpperCase().padStart(4, '0')}</span>
                <span className="pt-tag">{tag}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="sea-dock">
        <div className="sea-dock-row">
          <Choices
            label={t('快捷示例', 'Try')}
            options={examples}
            value={examples.indexOf(input as (typeof examples)[number])}
            onChange={(i) => setInput(examples[i])}
          />
          <Choices label={t('规范化', 'Normalize')} options={t(['原文', 'NFC (合成)', 'NFD (拆解)'], ['As typed', 'NFC', 'NFD'])} value={form} onChange={setForm} />
        </div>
      </div>
    </>
  );
}
