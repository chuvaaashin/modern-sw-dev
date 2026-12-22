import Button from "../../shared/button/Button.tsx";
import {formatMoney} from "../../shared/lib/formatMoney.ts";
import {useLocation} from "react-router";

const Prices = () => {
  const prices = [
    {
      id: 1,
      name: "Лендинг",
      price: formatMoney(45000),
    },
    {
      id: 2,
      name: "Корпоративный сайт",
      price: formatMoney(90000),
    },
    {
      id: 3,
      name: "Интернет-магазин",
      price: formatMoney(130000),
    }
  ]
  const location = useLocation();
  const url = location.pathname;

  return (
    <div
      className="
      bg-(--dark) flex flex-col md:flex-row justify-between
      md:px-8 md:py-12 py-4 gap-4 md:gap-0 items-center"
    >
      {url === "/" && (
        <>
          <div className="flex flex-col gap-4">
            <h1 className="md:text-5xl text-4xl text-white">Разработка <br /> сайтов <span className="text-(--foreground-light)">под ключ</span></h1>
            <span className="text-xs text-white">Проектируем, рисуем дизайн и верстаем <br />
              лендинги, интернет-магазины и корпоративные <br />
              сайты для малого бизнеса.
            </span>
            <Button isForeground>Рассчитать стоимость</Button>
          </div>

          <div className="flex flex-col md:w-1/2 w-2/3 gap-4 divide-y divide-(--line-dark) h-full py-2 md:py-0 pl-2 md:pl-0">
            {prices.map(price => (
              <div className="text-white flex flex-row w-full justify-between pb-4" key={price.id}>
                <span className="md:text-lg text-sm">{price.name}</span>
                <span className="text-(--foreground-light) text-sm md:text-lg">от {price.price}</span>
              </div>
            ))}
          </div>
        </>
      )}

      {url === "/lending" && (
        <>
          <div className="flex flex-col gap-4 md:w-1/2 w-2/3">
            <h1 className="md:text-5xl text-4xl text-white">Разработка лендинга под ключ</h1>
            <span className="text-xs text-white">
              Одностраничный сайт, который объясняет предложение и собирает заявки.
            </span>
            <Button isForeground>Рассчитать стоимость</Button>
          </div>

          <div className="text-white flex flex-col gap-3 md:w-1/3 w-2/3">
            <span className="text-(--muted-dark)">Стоимость</span>
            <span className="text-(--foreground-light) text-5xl">от {formatMoney(45000)}</span>
            <span className="w-4/5">Количество блоков, объём текстов сложность дизайна и подключаемые сервисы.</span>
          </div>
        </>
      )}

      {url === "/shop" && (
        <>
          <div className="flex flex-col gap-4 md:w-1/2 w-2/3">
            <h1 className="md:text-5xl text-4xl text-white">
              Создание интернет-магазина под ключ
            </h1>
            <span className="text-xs text-white">
              Каталог, корзина, оплата и доставка в одном сайте.
            </span>
            <Button isForeground>Узнать стоимость</Button>
          </div>

          <div className="text-white flex flex-col gap-3 md:w-1/3 w-2/3">
            <span className="text-(--muted-dark)">Стоимость</span>
            <span className="text-(--foreground-light) text-5xl">от {formatMoney(130000)}</span>
            <span className="w-4/5">
              Размер каталога, способы оплаты и доставки, интеграции со складом.
            </span>
          </div>
        </>
      )}

      {url === "/portal" && (
        <>
          <div className="flex flex-col gap-4 md:w-1/2 w-2/3">
            <h1 className="md:text-5xl text-4xl text-white">
              Разработка корпоративного сайта
            </h1>
            <span className="text-xs text-white">
              Многостраничный сайт, где клиент видит услуги, опыт и контакты компании.
            </span>
            <Button isForeground>Узнать стоимость</Button>
          </div>

          <div className="text-white flex flex-col gap-3 md:w-1/3 w-2/3">
            <span className="text-(--muted-dark)">Стоимость</span>
            <span className="text-(--foreground-light) text-5xl">от {formatMoney(90000)}</span>
            <span className="w-4/5">
              Количество страниц и шаблонов, наличие системы управления, перенос материалов.
            </span>
          </div>
        </>
      )}
    </div>
  )
}

export default Prices;