import Header from "../../widgets/header/Header.tsx";
import Prices from "../../widgets/prices/Prices.tsx";
import WebsiteTypes from "./WebsiteTypes/WebsiteTypes.tsx";
import ExampleConcepts from "./ExampleConcepts/ExampleConcepts.tsx";
import HowToOrder from "./HowToOrder.tsx";
import Faq from "../../widgets/faq/Faq.tsx";

const MainPage = () => {
  const questions = [
    {
      id: 1,
      title: "Сколько стоит разработка сайта?",
      description: "Стоимость зависит от сложности проекта, количества страниц и необходимого функционала. После обсуждения ваших пожеланий мы подготовим индивидуальное предложение с фиксированной стоимостью.",
    },
    {
      id: 2,
      title: "Сколько времени занимает работа?",
      description: "Сроки зависят от объёма и сложности проекта. В среднем разработка занимает от 2 до 6 недель. Точные сроки определяем после обсуждения задачи.",
    },
    {
      id: 3,
      title: "Можно ли будет менять тексты самим?",
      description: "Да! Мы можем предусмотреть удобную систему управления контентом, которая позволит самостоятельно редактировать тексты, изображения и другую информацию на сайте без помощи разработчиков.",
    }
  ];

  return (
    <>
      <Header />
      <Prices />
      <WebsiteTypes />
      <ExampleConcepts />
      <HowToOrder />
      <Faq questions={questions} />
    </>
  )
};

export default MainPage;
