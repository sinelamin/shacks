export interface WorkItem {
  readonly title: string;
  readonly description: string;
  readonly photoSrc: string | null;
  readonly photoAlt: string;
  readonly photoLabel: string;
}

export const WORKS_TITLE = 'Что делаем';

// TODO: заменить фото (src, alt, label) на реальные
export const WORKS: readonly WorkItem[] = [
  {
    title: 'Бытовки',
    description: 'Собираем под жильё или хранение. Стандартную 6×3 делаем за неделю.',
    photoSrc: null,
    photoAlt: 'Бытовка 6×3',
    photoLabel: 'Фото: бытовка 6×3',
  },
  {
    title: 'Хозблоки',
    description: 'Под инструмент, дрова или мастерскую. Размер и наполнение — под вас.',
    photoSrc: null,
    photoAlt: 'Хозблок на участке',
    photoLabel: 'Фото: хозблок',
  },
  {
    title: 'Отделка бань',
    description: 'Внутренняя отделка, аккуратно и по уму.',
    photoSrc: null,
    photoAlt: 'Отделка бани',
    photoLabel: 'Фото: отделка бани',
  },
  {
    title: 'Каркасные дома',
    description: 'Небольшие каркасники, тёплые и ровные.',
    photoSrc: null,
    photoAlt: 'Каркасный дом',
    photoLabel: 'Фото: каркасный дом',
  },
];
