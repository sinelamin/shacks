export interface PriceItem {
  readonly title: string;
  readonly price: string;
}

export const PRICES_TITLE = 'Цены';

export const PRICES_INTRO =
  'Точная цена зависит от размера, материалов и того, что внутри. Напишите — посчитаем';

// TODO: заменить на реальные суммы
export const PRICES: readonly PriceItem[] = [
  { title: 'Бытовка 6×3', price: 'от 00 000 ₽' },
  { title: 'Хозблок 3×2', price: 'от 00 000 ₽' },
  { title: 'Хозблок 6×2', price: 'от 00 000 ₽' },
  { title: 'Отделка бани', price: 'от 00 000 ₽' },
];

// TODO: обновить при изменении условий
export const PRICES_NOTE = 'Точную цену скажем, когда обсудим задачу';
