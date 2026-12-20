export interface WorkItem {
  readonly id: string;
  readonly title: string;
  readonly caption: string;
  readonly description: string;
  readonly photoSrc: string | null;
  readonly photoAlt: string;
  readonly photoLabel: string;
}

export const WORKS_TITLE = 'Наши работы';

export const WORKS_SUBTITLE = 'Вот что мы делали за последнее время';

// TODO: заменить photoSrc (null) на реальные фото, поправить alt и label
export const WORKS: readonly WorkItem[] = [
  {
    id: 'bytovka-6x3',
    title: 'Бытовка 6×3, утеплённая',
    caption: 'Краснодар, 2024',
    description:
      'Делали для семьи, которая приезжает на участок на выходные. Утеплили стены и пол, поставили окна и дверь с замком. Собрали и привезли за неделю.',
    photoSrc: null,
    photoAlt: 'Утеплённая бытовка 6×3',
    photoLabel: 'Фото: бытовка 6×3',
  },
  {
    id: 'hozblok-3x2',
    title: 'Хозблок 3×2',
    caption: 'Собрали за неделю',
    description:
      'Небольшой хозблок под инструмент и садовый инвентарь. Внутри сделали полки и повесили крючки для лопат. Заказчику нужен был простой и крепкий вариант — сделали за неделю.',
    photoSrc: null,
    photoAlt: 'Хозблок 3×2 на участке',
    photoLabel: 'Фото: хозблок 3×2',
  },
  {
    id: 'otdelka-bani',
    title: 'Отделка бани',
    caption: 'Внутри — под ключ',
    description:
      'Отделывали баню внутри: полки, стены и потолок из дерева. Подогнали всё по размеру, чтобы было ровно и без щелей. Работа заняла около двух недель.',
    photoSrc: null,
    photoAlt: 'Внутренняя отделка бани',
    photoLabel: 'Фото: отделка бани',
  },
  {
    id: 'karkasny-dom-6x6',
    title: 'Каркасный дом 6×6',
    caption: 'Тёплый, ровный, под жильё',
    description:
      'Строили небольшой каркасный дом для круглогодичной жизни. Утеплили, обшили и поставили окна с дверью. От фундамента до готового дома — полтора месяца.',
    photoSrc: null,
    photoAlt: 'Каркасный дом 6×6',
    photoLabel: 'Фото: каркасный дом 6×6',
  },
  {
    id: 'hozblok-6x2',
    title: 'Хозблок 6×2 с полками',
    caption: 'Под инструмент и дрова',
    description:
      'Хозблок для мастерской: вдоль стены сделали полки, отдельный угол под дрова. Двери поставили широкие, чтобы удобно заносить инструмент. Сделали за десять дней.',
    photoSrc: null,
    photoAlt: 'Хозблок 6×2 с полками',
    photoLabel: 'Фото: хозблок 6×2',
  },
  {
    id: 'bytovka-dom-6x4',
    title: 'Бытовка-дом 6×4',
    caption: 'Живут круглый год',
    description:
      'Бытовка-дом для семьи, которая живёт на участке круглый год. Утеплили, провели свет и сделали небольшую кухонную зону. Собрали и установили за две недели.',
    photoSrc: null,
    photoAlt: 'Бытовка-дом 6×4',
    photoLabel: 'Фото: бытовка-дом 6×4',
  },
];
