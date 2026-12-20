export interface ProcessStep {
  readonly title: string;
  readonly description: string;
}

export const PROCESS_TITLE = 'Как можно заказть бытовку?';

export const PROCESS_STEPS: readonly ProcessStep[] = [
  { title: 'Напишите или позвоните', description: 'Можете оставить свои контакты, а можете написать мне в Вконтакте или позвонить.' },
  { title: 'Обсудим, что конкртено Вам нужно', description: 'Размер, материалы, сроки.' },
  { title: 'Берем в работу', description: 'Сделаем аккуратно и надёжно. Стандартную бытовку собираем примерно за неделю.' },
  { title: 'Привезли и поставили', description: 'Вы принимаете работу — все довольны' },
];
