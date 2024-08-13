import egg from '@/assets/img/cards/egg_mini.jpg';
import milk from '@/assets/img/cards/milk_mini.jpg';
import milkLight from '@/assets/img/cards/milk.jpg';
import potato from '@/assets/img/cards/potato_mini.jpg';

const cards = [
  {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", img: egg, links: [{title: "Купить", href: 'about'}]},
  {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", img: egg, links: [{title: "Купить", href: 'about'}]},
  {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", img: egg, links: [{title: "Купить", href: 'about'}]},
  {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", img: egg, links: [{title: "Купить", href: 'about'}]},
  {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", img: egg, links: [{title: "Купить", href: 'about'}]}
];

const carouselImages = [
  {link: egg, alt: 'яичный порошок'},
  {link: milkLight, alt: 'сухое молоко'},
  {link: potato, alt: 'крахмал'}
];

export default {
  title: 'ИнтерИндустрия',
  description: 'Начиная с 2006 года, входит в группу компаний по производству пищевых ингридиентов и продуктов питания.',
  carouselImages,
  products: [
    {
      id: 2,
      title: 'СОМ',
      description: 'Сухая обезжиренная смесь на основе натурального сухого молока и молочных компонентов.',
      img: milk,
      cards,
      link: ''
    },
    {
      id: 3,
      title: 'СЦМ',
      description: 'Сухая жирная смесь на основе натурального сухого молока и молочных компонентов.',
      img: milk,
      cards,
      link: ''
    },
    {
      id: 4,
      title: 'Яичный смесь',
      description: 'Смесь на основе натурального яичного порошка.',
      img: egg,
      cards,
      link: ''
    },
    {
      id: 5,
      title: 'ЗСС',
      description: 'Сухая жирная смесь на основе натурального сухого молока, сухих сливок, молочных и растительных компонентов.',
      img: milk,
      cards,
      link: ''
    },
    {
      id: 6,
      title: 'Сыворотка сухая молочная',
      description: 'Сухая молочная или подсырная сыворотка',
      img: milkLight,
      cards,
      link: ''
    },
    {
      id: 7,
      title: 'Сыворотка сухая деминерализованная',
      description: 'Сухая молочная или подсырная сыворотка, деминерализованная(от 10 до 50%)',
      img: milkLight,
      cards,
      link: ''
    },
    {
      id: 8,
      title: 'Сухое обезжиренное молоко',
      description: 'Натуральное обезжиренное молоко, производства РФ',
      img: milk,
      cards,
      link: ''
    },
    {
      id: 9,
      title: 'ЗОМ',
      description: 'Сухая обезжиренная смесь на основе натурального сухого молока, молочных и растительных компонентов.',
      img: milk,
      cards,
      link: ''
    },
    {
      id: 10,
      title: 'Яичный порошок',
      description: 'Сухой яичный меланж, производство РФ.',
      img: egg,
      cards,
      link: ''
    },
    {
      id: 11,
      title: 'Крахмал нативный',
      description: 'Смесь картофельного и кукурузного крахмала.',
      img: potato,
      cards,
      link: ''
    }
  ]
};