export default function db() {
  return {
    cards: [
      // один логотип — проверим currentColor
      {
        id: 1,
        title: 'AlfaWave',
        category: 'Техника',
        location: 'Москва',
        rating: 4.2,
        logoUrl: '/logos/logo-alfawave-full.svg',

      },
      // light/dark пара — оставляем как есть
      {
        id: 2,
        title: 'FocalPoint',
        category: 'Teхника',
        location: 'Санкт-Петербург',
        rating: 4.5,
        logoUrl: '/logos/logo-focalpoint.svg',
        logoUrlLight: '/logos/logo-focalpoint-light.svg',
        logoUrlDark: '/logos/logo-focalpoint-dark.svg',
      },
      {
        id: 3,
        title: 'FeatherDev',
        category: 'Техника',
        location: 'Уфа',
        rating: 5.0,
        logoUrl: '/logos/logo-featherdev.svg',
      },
    ],
  }
}
