import Header from "../../widgets/header/Header.tsx";
import Prices from "../../widgets/prices/Prices.tsx";
import Workflow, {type TSteps} from "../../widgets/workflow/Workflow.tsx";
import BusinessBenefits from "../../widgets/businessBenefits/BusinessBenefits.tsx";
import Faq from "../../widgets/faq/Faq.tsx";
import StructureOptions from "../../widgets/structureOptions/StructureOptions.tsx";

const PortalPage = () => {
  const steps: TSteps[] = [
    {
      id: 1,
      step: 1,
      title: "Структура",
      description: "Отдельная страница под каждую услугу.",
    },
    {
      id: 2,
      step: 2,
      title: "Фирменный стиль",
      description: "Дизайн в цветах и шрифтах компании.",
    },
    {
      id: 3,
      step: 3,
      title: "Редактирование",
      description: "Новости и кейсы можно добавлять самим.",
    },
    {
      id: 4,
      step: 4,
      title: "SEO-основа",
      description: "Заголовки, описания и карта сайта.",
    },
  ];
  const title = "Зачем компании корпоративный сайт";
  const subTitle = "Сайт помогает проверить компанию перед звонком: чем занимаетесь, что уже сделали и как с ней связаться.";
  const description = "Каждая страница услуги может приводить посетителей из поиска по своим запросам.";
  const questions = [
    {
      id: 1,
      title: "Что нужно от меня для старта?",
      description: "Понадобится информация о компании, перечень услуг, контакты, логотип и материалы о вашей деятельности. На их основе определим структуру будущего сайта.",
    },
    {
      id: 2,
      title: "Будет ли сайт удобен на телефоне?",
      description: "Да! Все страницы корпоративного сайта будут адаптированы под смартфоны, планшеты и компьютеры. Информация останется удобной для чтения на любом устройстве.",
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
      title: "Сайт услуг",
      description: "Главная, услуги, кейсы, контакты.",
    },
    {
      id: 2,
      title: "Сайт компании",
      description: "Главная, о компании, услуги, команда, проекты, отзывы, контакты.",
    },
    {
      id: 3,
      title: "Многостраничный портал",
      description: "Разделы компании, каталог услуг, новости, статьи, проекты, личный кабинет и дополнительные функции.",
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

export default PortalPage;
