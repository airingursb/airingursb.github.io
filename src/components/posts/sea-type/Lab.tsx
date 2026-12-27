import { Coffee } from './Coffee';
import { Width, Thai, Vietnamese, Breaks, Count } from './Type';
import { Compare, Local } from './Language';
import { Zawgyi, Pronouns, Taglish, Recap } from './Static';
import { Formats, Checkout } from './Checkout';
import { LangContext, type Lang } from './Controls';
import './lab.css';

const labs = {
  Coffee: { Component: Coffee, title: ['新加坡 Kopi 点单模型', 'Ordering kopi in Singapore'], tag: ['领域建模', 'Data model'] },
  Width: { Component: Width, title: ['多语种按钮宽度膨胀', 'One button, seven languages'], tag: ['横向空间', 'Width'] },
  Thai: { Component: Thai, title: ['泰文四层结构与行框裁切', 'Four tiers of Thai and the line box'], tag: ['纵向空间', 'Height'] },
  Vietnamese: { Component: Vietnamese, title: ['双层附加符号与字体回退', 'Stacked diacritics and font fallback'], tag: ['字形渲染', 'Glyphs'] },
  Breaks: { Component: Breaks, title: ['泰文无空格断行与词典分词', 'Breaking Thai lines without spaces'], tag: ['断行规则', 'Line breaks'] },
  Count: { Component: Count, title: ['取餐名校验与四把长度尺子', 'A name field and four ways to count'], tag: ['Unicode', 'Unicode'] },
  Zawgyi: { Component: Zawgyi, title: ['缅甸语「咖啡」：两种编码 × 两种字体', 'Burmese “coffee”: two encodings × two fonts'], tag: ['编码冲突', 'Encoding'] },
  Compare: { Component: Compare, title: ['马来语 vs 印尼语词汇对照', 'Malay vs Indonesian'], tag: ['同源分叉', 'Vocabulary'] },
  Pronouns: { Component: Pronouns, title: ['排他 Kami 与包容 Kita', 'Kami leaves you out, Kita lets you in'], tag: ['人称语境', 'Pronouns'] },
  Taglish: { Component: Taglish, title: ['菲律宾语词缀与英语词干', 'Filipino prefixes, English stems'], tag: ['混合构词', 'Word formation'] },
  Local: { Component: Local, title: ['新加坡多语境微界面对比', 'Three registers of Singapore'], tag: ['语域切换', 'Register'] },
  Formats: { Component: Formats, title: ['东南亚货币格式与泰国佛历', 'Money and the Thai Buddhist calendar'], tag: ['区域格式', 'Formats'] },
  Checkout: { Component: Checkout, title: ['结账页国际化综合验收', 'The checkout, all at once'], tag: ['综合实战', 'Putting it together'] },
  Recap: { Component: Recap, title: ['一张订单上的六个坑', 'Six traps on one order'], tag: ['速查', 'Recap'] },
} as const;

type LabName = keyof typeof labs;

export default function Lab({ name, caption, lang = 'zh' }: { name: LabName; caption: string; lang?: Lang }) {
  const { Component: Experiment, title: titles, tag: tags } = labs[name];
  const title = titles[lang === 'en' ? 1 : 0];
  const tag = tags[lang === 'en' ? 1 : 0];
  const number = String(Object.keys(labs).indexOf(name) + 1).padStart(2, '0');
  return (
    <figure className="sea" data-lab={name} data-lang={lang} aria-label={lang === 'en' ? `${title}: ${caption}` : `${title}：${caption}`}>
      <div className="sea-frame">
        <div className="sea-head">
          <div className="sea-head-left">
            <span className="sea-fig">FIG.{number}</span>
            <span className="sea-title">{title}</span>
          </div>
          <span className="sea-tag">{tag}</span>
        </div>
        <LangContext.Provider value={lang}>
          <Experiment />
        </LangContext.Provider>
      </div>
      <figcaption>
        <span className="sea-cap-num">{number}</span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
