import Header from "../../widgets/header/Header.tsx";
import Prices from "../../widgets/prices/Prices.tsx";
import Workflow, {type TSteps} from "../../widgets/workflow/Workflow.tsx";
import BusinessBenefits from "../../widgets/businessBenefits/BusinessBenefits.tsx";
import Faq from "../../widgets/faq/Faq.tsx";
import StructureOptions from "../../widgets/structureOptions/StructureOptions.tsx";

const ShopPage = () => {
  const steps: TSteps[] = [
    {
      id: 1,
      step: 1,
      title: "Каталог",
      description: "Категории, фильтры и карточки товаров.",
    },
    {
      id: 2,
      step: 2,
      title: "Корзина",
      description: "Короткое оформление заказа.",
    },
    {
      id: 3,
      step: 3,
      title: "Оплата",
      description: "Подключение платёжного сервиса и доставки.",
    },
    {
      id: 4,
      step: 4,
      title: "Управление",
      description: "Добавление товаров и учёт заказов.",
    },
  ];
  const title = "Что нужно интернет-магазину для продаж";
  const subTitle = "Покупатель должен быстро найти товар, понять цену и условия доставки и оформить заказ с телефона.";
  const description = "Для поиска важна структура каталога: отдельная страница у каждой категории и понятные адреса товаров.";
  const questions = [
    {
      id: 1,
      title: "Что нужно от меня для старта?",
      description: "Понадобятся информация о товарах, цены, фотографии, описание и условия доставки. Также обсудим способы оплаты и необходимые функции магазина.",
    },
    {
      id: 2,
      title: "Будет ли сайт удобен на телефоне?",
      description: "Да! Каталог, карточки товаров, корзина и оформление заказа будут адаптированы под смартфоны, планшеты и компьютеры.",
    },
    {
      id: 3,
      title: "Входит ли продвижение в стоимость?",
      description: "Базовая SEO-оптимизация входит в разработку: настроим метатеги, заголовки и технические параметры страниц. Контекстная реклама и комплексное продвижение обсуждаются отдельно.",
    },
  ];
  const cards = [
    {
      id: 1,
      title: "Небольшой каталог",
      description: "До нескольких десятков товаров и простая корзина.",
    },
    {
      id: 2,
      title: "Полноценный магазин",
      description: "Каталог с категориями, фильтрами, корзиной и онлайн-оплатой.",
    },
    {
      id: 3,
      title: "Магазин с расширенным функционалом",
      description: "Большой каталог, личный кабинет, интеграции с доставкой и системами учёта.",
    },
  ];

  return (
    <div>
      <Header />
      <Prices />
      <Workflow steps={steps} />
      <BusinessBenefits title={title} subTitle={subTitle} description={description} />
      <StructureOptions cards={cards} />
      <Faq questions={questions} />
    </div>
  )
}

export default ShopPage;
