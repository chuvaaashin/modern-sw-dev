import WebsiteCard, {type TWebsiteCardType} from "./WebsiteCard.tsx";

type TWebsiteType = TWebsiteCardType & {
  id: number;
}

const WebsiteTypes = () => {
  const types: TWebsiteType[] = [
    {
      id: 1,
      illustration: "../../../../assets/landing.svg",
      title: "Лендинг",
      subTitle: "Одна страница под рекламу или запуск одной услуги.",
      link: "/",
      linkTitle: "Разработка лендинга",
    },
    {
      id: 2,
      illustration: "../../../../assets/shop.svg",
      title: "Интернет магазин",
      subTitle: "Каталог, корзина и оплата для продажи товаров онлайн.",
      link: "/",
      linkTitle: "Разработка интернет-магазина",
    },
    {
      id: 3,
      illustration: "../../../../assets/corp.svg",
      title: "Корпоративный сайт",
      subTitle: "Многостраничный сайт компании: услуги, кейсы, контакты.",
      link: "/",
      linkTitle: "Разработка корпоративного сайта",
    },
  ]
  return (
    <div className="p-8 flex flex-col gap-4">
      <span className="text-2xl">Какие сайты мы делаем</span>

      <div className="flex flex-row w-full gap-4">
        {types.map(type => (
          <WebsiteCard
            key={type.id}
            title={type.title}
            subTitle={type.subTitle}
            link={type.link}
            linkTitle={type.linkTitle}
            illustration={type.illustration}
          />
        ))}
      </div>
    </div>
  )
}

export default WebsiteTypes;