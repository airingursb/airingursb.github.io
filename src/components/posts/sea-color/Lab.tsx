import { Theme, Names } from './Theme';
import { Board } from './Market';
import { Weekdays } from './Weekdays';
import { Atlas } from './Atlas';
import { Packet, RedName, Gray } from './Packet';
import { LangContext, type Lang } from '../sea-type/Controls';
import './lab.css';

const labs = {
  Theme: {
    Component: Theme,
    title: ['给咖啡 App 挑一个主题色', 'Pick a theme colour for the coffee app'],
    tag: ['主题色', 'Theme'],
  },
  Names: {
    Component: Names,
    title: ['一条色相带，三种语言切法', 'One band of hues, cut three ways'],
    tag: ['颜色词', 'Colour words'],
  },
  Packet: {
    Component: Packet,
    title: ['红包怎么变成了绿包', 'How the red packet turned green'],
    tag: ['节日封套', 'Packets'],
  },
  Weekdays: {
    Component: Weekdays,
    title: ['泰国的星期色，换过一轮', "Thailand's day colours have changed before"],
    tag: ['星期色', 'Day colours'],
  },
  Atlas: {
    Component: Atlas,
    title: ['同一种颜色，走几个地方', 'One colour, several places'],
    tag: ['颜色地图', 'Colour map'],
  },
  Board: {
    Component: Board,
    title: ['同一组行情，三套涨跌配色', 'Same prices, three colour schemes'],
    tag: ['涨跌', 'Up / down'],
  },
  RedName: {
    Component: RedName,
    title: ['报错的时候，别把名字写成红的', 'Show the error, leave the name alone'],
    tag: ['表单', 'Forms'],
  },
  Gray: {
    Component: Gray,
    title: ['整页变灰，该写在哪一层', 'Where to put the greyscale filter'],
    tag: ['灰度', 'Greyscale'],
  },
} as const;

type LabName = keyof typeof labs;

export default function Lab({ name, caption, lang = 'zh' }: { name: LabName; caption: string; lang?: Lang }) {
  const { Component: Experiment, title: titles, tag: tags } = labs[name];
  const title = titles[lang === 'en' ? 1 : 0];
  const tag = tags[lang === 'en' ? 1 : 0];
  const number = String(Object.keys(labs).indexOf(name) + 1).padStart(2, '0');
  return (
    <figure
      className="sc"
      data-lab={name}
      data-lang={lang}
      aria-label={lang === 'en' ? `${title}: ${caption}` : `${title}：${caption}`}
    >
      <div className="sc-frame">
        <div className="sc-head">
          <div className="sc-head-left">
            <span className="sc-fig">FIG.{number}</span>
            <span className="sc-title">{title}</span>
          </div>
          <span className="sc-tag">{tag}</span>
        </div>
        <LangContext.Provider value={lang}>
          <Experiment />
        </LangContext.Provider>
      </div>
      <figcaption>
        <span className="sc-cap-num">{number}</span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
