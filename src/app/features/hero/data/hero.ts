export interface HeroContent {
  readonly title: string;
  readonly subtitle: string;
  readonly ctaLabel: string;
  readonly ctaHref: string;
  readonly photoSrc: string | null;
  readonly photoAlt: string;
  readonly photoLabel: string;
}

export const HERO_TITLE = 'Делаем бытовки и хозблоки. Быстро и на совесть';

export const HERO_SUBTITLE =
  'Привет, меня зовут Паша Бронников. Мы с моим напарником Сашей уже пять лет собираем бытовки и хозблоки. Работаем быстро — делаем качественно';

// TODO: заменить на реальное фото
export const HERO_PHOTO: string | null = null;

export const HERO_CONTENT: HeroContent = {
  title: HERO_TITLE,
  subtitle: HERO_SUBTITLE,
  ctaLabel: 'Обсудить заказ',
  ctaHref: '#contact',
  photoSrc: HERO_PHOTO,
  photoAlt: 'Бытовка, собранная Пашей и Сашей',
  photoLabel: 'Фото: бытовка 6×3',
};
