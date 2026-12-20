export interface ProcessStep {
  readonly title: string;
  readonly description: string;
}

export const PROCESS_TITLE = 'Как можно заказть бытовку?';

export const PROCESS_STEPS: readonly ProcessStep[] = [
  { title: 'Напишите или позвоните', description: 'Можете отсваить свои контакты, можете написать мне в Вконтакте или позвонить.' },
  { title: 'Обсудим, что конкртено Вам нужно', description: 'Размер, материалы, сроки.' },
  { title: 'Мы берем в работу', description: 'Делаем аккуратно и надёжно. Стандартную бытовку делаем примерно за неделю.' },
  { title: 'Привезли и поставили', description: 'Вы принимаете работу — все довольны' },
];
