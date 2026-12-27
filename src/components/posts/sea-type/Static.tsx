// Figures that read at a glance. Rendered without a client directive, so they ship no JavaScript.
import { burmese } from './burmese';
import { useT } from './Controls';

function Glyphs({ name, label }: { name: keyof typeof burmese; label: string }) {
  const { width, d } = burmese[name];
  return (
    <svg
      className="mm-glyphs"
      viewBox={`-60 -1060 ${width + 120} 1620`}
      style={{ aspectRatio: `${width + 120} / 1620` }}
      role="img"
      aria-label={label}
    >
      <path d={d} fill="currentColor" />
    </svg>
  );
}

const encodings = [
  {
    name: 'Unicode 编码',
    nameEn: 'Unicode text',
    points: ['1000', '1031', '102C', '103A', '1016', '102E'],
    changed: [0, 1, 3],
    unicode: ['unicode_unicode', true],
    zawgyi: ['unicode_zawgyi', false],
  },
  {
    name: 'Zawgyi 编码',
    nameEn: 'Zawgyi text',
    points: ['1031', '1000', '102C', '1039', '1016', '102E'],
    changed: [0, 1, 3],
    unicode: ['zawgyi_unicode', false],
    zawgyi: ['zawgyi_zawgyi', true],
  },
] as const;

export function Zawgyi() {
  const t = useT();
  return (
    <div className="sea-stage">
      <div className="mm-list">
        {encodings.map((row) => (
          <section className="mm-row" key={row.name}>
            <div className="mm-code">
              <b>{t<string>(row.name, row.nameEn)}</b>
              <span className="mm-points">
                {row.points.map((point, i) => (
                  <code key={i} data-changed={(row.changed as readonly number[]).includes(i)}>
                    {point}
                  </code>
                ))}
              </span>
            </div>
            <div className="mm-pair">
              {(
                [
                  [t('Unicode 字体', 'Unicode font'), row.unicode],
                  [t('Zawgyi 字体', 'Zawgyi font'), row.zawgyi],
                ] as const
              ).map(([font, [glyphs, ok]]) => (
                <div className="mm-cell" data-ok={ok} key={font}>
                  <Glyphs name={glyphs} label={
                      ok
                        ? t('正确显示的缅甸语「咖啡」', 'Burmese “coffee”, displayed correctly')
                        : t('显示错乱的缅甸语「咖啡」', 'Burmese “coffee”, garbled')
                    } />
                  <span>
                    {ok ? '✓' : '✕'} {font}
                  </span>
                </div>
              ))}
            </div>
          </section>
        ))}

        <section className="mm-row">
          <div className="mm-code">
            <b>{t('量一下宽度就知道', 'Just measure it')}</b>
            <span className="mm-points">
              {['1000', '1039', '1000'].map((point, i) => (
                <code key={i} data-changed={i === 1}>
                  {point}
                </code>
              ))}
            </span>
          </div>
          <div className="mm-probe">
            {(
              [
                [t('Unicode 字体', 'Unicode font'), 'probe_unicode', t('上下叠成一个字，窄', 'stacks into one, narrow')],
                [t('Zawgyi 字体', 'Zawgyi font'), 'probe_zawgyi', t('左右排成两个字，宽', 'sits side by side, wide')],
              ] as const
            ).map(([font, glyphs, note]) => (
              <div key={font}>
                <span className="mm-ruler" style={{ width: `${(burmese[glyphs].width / 1000) * 44}px` }}>
                  <svg viewBox={`0 -1060 ${burmese[glyphs].width} 1620`} aria-hidden="true">
                    <path d={burmese[glyphs].d} fill="currentColor" />
                  </svg>
                </span>
                <span>
                  <b>{font}</b>
                  {note}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function Person({ children }: { children: string }) {
  return (
    <span className="who-person">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" strokeLinecap="round" />
      </svg>
      {children}
    </span>
  );
}

export function Pronouns() {
  const t = useT();
  return (
    <div className="sea-stage">
      <div className="who-grid">
        <section className="who-card">
          <h4 lang="id">Kami</h4>
          <p className="note">{t('我们，不含你', '“we”, without you')}</p>
          <div className="who-people">
            <div className="who-ring">
              <Person>{t('客服', 'Support')}</Person>
              <Person>{t('同事', 'Team')}</Person>
            </div>
            <Person>{t('你', 'You')}</Person>
          </div>
          <p className="who-line" data-ok="true">
            <span lang="id">
              <b>Kami</b> akan mengembalikan uang Anda.
            </span>
            <small>{t('✓ 我们会把钱退给你', '✓ We’ll refund your money')}</small>
          </p>
          <p className="who-line" data-ok="false">
            <span lang="id">
              Mari <b>kami</b> kurangi sampah plastik!
            </span>
            <small>{t('✕ 我们减塑，没你什么事', '✕ We’ll cut plastic. You stay out of it')}</small>
          </p>
        </section>
        <section className="who-card">
          <h4 lang="id">Kita</h4>
          <p className="note">{t('咱们，含你', '“we”, with you')}</p>
          <div className="who-people">
            <div className="who-ring">
              <Person>{t('客服', 'Support')}</Person>
              <Person>{t('同事', 'Team')}</Person>
              <Person>{t('你', 'You')}</Person>
            </div>
          </div>
          <p className="who-line" data-ok="false">
            <span lang="id">
              <b>Kita</b> akan mengembalikan uang Anda.
            </span>
            <small>{t('✕ 咱们把钱退给你', '✕ You and I will refund your money')}</small>
          </p>
          <p className="who-line" data-ok="true">
            <span lang="id">
              Mari <b>kita</b> kurangi sampah plastik!
            </span>
            <small>{t('✓ 咱们一起减少塑料垃圾吧', '✓ Let’s cut plastic waste together')}</small>
          </p>
        </section>
      </div>
    </div>
  );
}

export function Taglish() {
  const t = useT();
  return (
    <div className="sea-stage">
      <div className="taglish-hero" lang="fil">
        <span className="morph-hybrid">
          <span className="morph-affix">I-</span>
          <span className="morph-en">review</span>
        </span>{' '}
        ang <span className="morph-en">details</span> at{' '}
        <span className="morph-hybrid">
          <span className="morph-affix">i-</span>
          <span className="morph-en">tick</span>
        </span>{' '}
        ang <span className="morph-en">box</span>
      </div>
      <div className="morph-key">
        <span>
          <span className="morph-affix">i-</span> {t('菲律宾语前缀', 'Filipino prefix')}
        </span>
        <span>
          <span className="morph-en">tick</span> {t('英语词', 'English word')}
        </span>
      </div>
      <dl className="taglish-alt">
        <dt>{t('英语', 'English')}</dt>
        <dd lang="en">Review the details and tick the box.</dd>
        <dt>{t('书面菲律宾语', 'Formal Filipino')}</dt>
        <dd lang="fil">Suriin ang mga detalye at lagyan ng tsek ang kahon.</dd>
      </dl>
    </div>
  );
}

const notesZh = [
  ['日期', '佛历 2569 年，入库还是 2026', '多少钱，哪一年', '多少钱哪一年数字膨胀与佛历'],
  ['姓名', '6 个字能数出 8；姓氏不能必填', '数不清的字', '数不清的字四把长度尺子'],
  ['品名', '改成「กาแฟ × 1」，奶、糖、冰就全丢了', '一杯 Kopi 里的数据模型', '一杯-kopi-里的数据模型'],
  ['提示语', '没有空格，断行得查词典', '空格去哪儿了', '空格去哪儿了泰文断行与截断陷阱'],
  ['金额', '符号会换角色，位数会变长', '多少钱，哪一年', '多少钱哪一年数字膨胀与佛历'],
  ['按钮', '往两边长，也往上下长', '装不下的字', '装不下的字横向膨胀与纵向叠加'],
];

const notesEn = [
  ['Date', 'The year reads 2569. Store 2026', 'How much, and what year', 'how-much-and-what-year'],
  ['Name', '6 letters can count as 8, and a surname may not exist', 'Text you can’t count', 'text-you-cant-count-four-rulers-for-length'],
  ['Item', 'Shrink it to “กาแฟ × 1” and the milk, sugar and ice are gone', 'The data model in a cup of kopi', 'the-data-model-in-a-cup-of-kopi'],
  ['Notice', 'No spaces, so line breaks need a dictionary', 'Where did the spaces go', 'where-did-the-spaces-go'],
  ['Total', 'Separators swap roles, numbers get longer', 'How much, and what year', 'how-much-and-what-year'],
  ['Button', 'Grows sideways, and grows up and down', 'Text that won’t fit', 'text-that-wont-fit-wider-and-taller'],
];

export function Recap() {
  const t = useT();
  const pin = (n: number) => (
    <span className="recap-pin" aria-hidden="true">
      {n}
    </span>
  );
  return (
    <div className="sea-stage">
      <div className="recap">
        <div className="recap-ticket" lang="th" aria-label={t('曼谷分店的订单示意', 'An order at the Bangkok branch')}>
          <div className="recap-row">
            {pin(1)}
            <span>27 ธันวาคม 2569</span>
          </div>
          <div className="recap-row">
            {pin(2)}
            <span lang="vi">Nguyễn</span>
          </div>
          <div className="recap-row recap-item">
            {pin(3)}
            <span lang="en-SG">
              <b>Kopi C Kosong Peng</b> × 1
            </span>
          </div>
          <div className="recap-row recap-tip">
            {pin(4)}
            <span>คุณสามารถติดตามสถานะการจัดส่งได้ตลอดเวลา</span>
          </div>
          <div className="recap-row recap-total">
            {pin(5)}
            <span>฿60.00</span>
          </div>
          <div className="recap-row">
            {pin(6)}
            <span className="recap-button">ยืนยันการชำระเงิน</span>
          </div>
        </div>
        <ol className="recap-notes">
          {t(notesZh, notesEn).map(([what, note, section, id], i) => (
            <li key={what}>
              {pin(i + 1)}
              <span>
                <b>{what}</b>
                {note}
                <a href={`#${id}`}>{section}</a>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
