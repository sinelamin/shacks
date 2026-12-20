export interface MenuItem {
  readonly label: string;
  readonly href: string;
}

export const MENU_ITEMS: readonly MenuItem[] = [
  { label: 'О нас', href: '#about' },
  { label: 'Работы', href: '#works' },
  { label: 'Процесс', href: '#process' },
  { label: 'Цены', href: '#prices' },
  { label: 'Вопросы', href: '#faq' },
  { label: 'Контакты', href: '#contact' },
];
