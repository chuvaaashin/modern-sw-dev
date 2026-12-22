import Header from "../../widgets/header/Header.tsx";
import Prices from "../../widgets/prices/Prices.tsx";
import Workflow, {type TSteps} from "../../widgets/workflow/Workflow.tsx";
import BusinessBenefits from "../../widgets/businessBenefits/BusinessBenefits.tsx";
import Faq from "../../widgets/faq/Faq.tsx";
import StructureOptions from "../../widgets/structureOptions/StructureOptions.tsx";

const LendingPage = () => {
  const steps: TSteps[] = [
    {
      id: 1,
      step: 1,
      title: 'Прототип',
      description: 'Порядок блоков и тексты до начала дизайна',
    },
    {
      id: 2,
      step: 2,
      title: 'Дизайн',
      description: 'Макеты для компьютера и телефона',
    },
    {
      id: 3,
      step: 3,
      title: 'Вёрстка',
      description: 'Быстрая адаптивная страница с формой',
    },
    {
      id: 4,
      step: 4,
      title: 'Аналитика',
      description: 'Яндекс Метрика и цели на заявки',
    }
  ]
  const title = "Когда бизнесу нужен лендинг";
  const subTitle = "Лендинг подходит, когда есть одна услуга или товар и понятное целевое действие: записаться, позвонить, оставить заявку";
  const description = "Его удобно запускать под контекстную рекламу и использовать для проверки спроса до разработки большого сайта";
  const questions = [
    {
      id: 1,
      title: "Что нужно от меня для старта?",
      description: "Для начала достаточно рассказать о вашем бизнесе, целях сайта и пожеланиях. Если есть примеры понравившихся сайтов, логотип или готовые материалы, их тоже можно предоставить.",
    },
    {
      id: 2,
      title: "Будет ли сайт удобен на телефоне?",
      description: "Да! Мы адаптируем сайт под смартфоны, планшеты и компьютеры. Все элементы будут корректно отображаться и удобно работать на экранах разных размеров.",
    },
    {
      id: 3,
      title: "Входит ли продвижение в стоимость?",
      description: "Базовая SEO-оптимизация входит в разработку: настроим метатеги, заголовки и технические параметры сайта. Контекстная реклама и комплексное продвижение обсуждаются отдельно.",
    }
  ];
  const cards = [
    {
      id: 1,
      title: "Услуга",
      description: "Первый экран, выгоды, этапы, отзывы, форма",
    },
    {
      id: 2,
      title: "Услуга + кейсы",
      description: "Первый экран, преимущества, примеры работ, этапы разработки, отзывы, тарифы, форма заявки",
    },
    {
      id: 3,
      title: "Полноценная презентация",
      description: "Первый экран, о компании, преимущества, подробное описание услуг, кейсы, этапы работы, отзывы, FAQ, тарифы, форма заявки",
    },
  ]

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

export default LendingPage;
