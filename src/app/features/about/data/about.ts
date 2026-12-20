export interface AboutContent {
  readonly title: string;
  readonly text: string;
  readonly photoSrc: string | null;
  readonly photoAlt: string;
  readonly photoLabel: string;
}

export const ABOUT_TITLE = 'О нас';

export const ABOUT_TEXT =
  'Мы с Сашей уже лет пять делаем бытовки и хозблоки, иногда — берем работы по отделке бань. Раньше брали заказы на каркасные дома, но для этого нужно либо брать больше ребят в бригаду либо ишачить от рассвета до заката 7 дней в неделю, по этому пока поставили на паузу. Обычно заказы нам передавали партенры, которые продают домики под ключ: их покупателям часто нужен хозблок на участок. Но последние пол года заказов стало меньше. У нас с Сашей у обоих семьи, дети — просто так сидеть на заднице не вариант, по этому я попросил друга сделать нам этот сайт. Обращайтесь, делаем мы всегда качественно и надёжно';

// TODO: заменить на реальное фото
export const ABOUT_PHOTO: string | null = null;

export const ABOUT_CONTENT: AboutContent = {
  title: ABOUT_TITLE,
  text: ABOUT_TEXT,
  photoSrc: ABOUT_PHOTO,
  photoAlt: 'Паша и Саша на объекте',
  photoLabel: 'Фото: Паша и Саша',
};
