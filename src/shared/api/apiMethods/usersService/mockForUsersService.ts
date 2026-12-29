import type { ProfileAdCardProps } from '@/shared/ui/profileAdCard/profileAdCard';
import type { IndividualUserType, ProviderUserType, PublicProducerResponse } from './types';

export const MOCK_PROFILE_ADS: ProfileAdCardProps[] = [
  {
    id: 'ad-1',
    title: 'Дверь Передняя Правая Chery арт. 551000930Aadyj',
    description: 'Номер: 551000930AADYJ\nПроизводитель: CHERY\nДВЕРЬ ПЕРЕДНЯЯ ПРАВАЯ\nСостояние контрактное, без вмятин и следов повторного окраса.',
    price: 47237,
    sellerName: 'KUBERA.PARTS',
    dateLabel: 'сегодня',
    viewsCount: 3,
    imgLink: null,
  },
  {
    id: 'ad-2',
    title: 'Фара левая светодиодная Toyota Camry XV70 рестайлинг',
    description: 'Номер: 81150-33D70\nПроизводитель: TOYOTA\nОригинал, все крепления целые, стекло без трещин и помутнений.',
    price: 68500,
    sellerName: 'DV.AUTO.VL',
    dateLabel: 'вчера',
    viewsCount: 1,
    imgLink: null,
  },
  {
    id: 'ad-3',
    title: 'Бампер передний Hyundai Solaris II под окрас',
    description: 'Номер: 86511-H5000\nПроизводитель: HYUNDAI / KIA\nНовый аналог в грунте, отверстия под парктроники отсутствуют.',
    price: 9400,
    sellerName: 'AUTO.SKLAD.25',
    dateLabel: '22 дек',
    viewsCount: 14,
    imgLink: null,
  },
  {
    id: 'ad-4',
    title: 'Комплект тормозных колодок передних Subaru Forester SK',
    description: 'Номер: 26296-SJ000\nПроизводитель: SUBARU\nОригинальный комплект в заводской упаковке, отправка ТК в день оплаты.',
    price: 7850,
    sellerName: 'BOXER.SERVICE',
    dateLabel: '18 дек',
    viewsCount: 125,
    imgLink: null,
  },
];

export const MOCK_INDIVIDUAL_USER: IndividualUserType = {
  id: 'user-1',
  username: 'ivan_petrov',
  email: 'ivan@example.com',
  image: null,
  date_created: '2026-01-15T10:00:00Z',
  full_name: 'Иван Петров',
  favourites: 'ad-1,ad-2',
};

export const MOCK_PROVIDER_USER: ProviderUserType = {
  id: 'producer-1',
  name: 'KUBERA.PARTS',
  email: 'sales@kubera-parts.ru',
  image: null,
  date_created: '2025-11-20T08:30:00Z',
  full_name: 'Алексей Смирнов',
  telephone: '+7 (999) 123-45-67',
  description: 'Контрактные и новые автозапчасти в наличии во Владивостоке.',
  delivery_description: 'Доставка по городу и отправка ТК в день оплаты.',
  address: {
    city: 'Владивосток',
    street: 'Светланская',
    house: '10',
  },
  coordinates: [131.8855, 43.1155],
  favourites: 'ad-2,ad-4',
};

export const MOCK_PUBLIC_PRODUCER: PublicProducerResponse = {
  id: 'producer-1',
  name: 'KUBERA.PARTS',
  email: 'sales@kubera-parts.ru',
  image: null,
  date_created: '2025-11-20T08:30:00Z',
  full_name: 'Алексей Смирнов',
  telephone: '+7 (999) 123-45-67',
  description: 'Контрактные и новые автозапчасти в наличии во Владивостоке.',
  delivery_description: 'Доставка по городу и отправка ТК в день оплаты.',
  address: {
    city: 'Владивосток',
    street: 'Светланская',
    house: '10',
  },
  coordinates: [131.8855, 43.1155],
  posts: MOCK_PROFILE_ADS.map((ad) => ad.id).join(','),
};
