import Button from "../../shared/button/Button.tsx";
import {formatMoney} from "../../shared/lib/formatMoney.ts";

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

  return (
    <div className="bg-(--dark) flex flex-row justify-between px-8 py-12 items-center">
      <div className="flex flex-col gap-4">
        <span className="text-5xl text-white">Разработка <br /> сайтов <span className="text-(--foreground-light)">под ключ</span></span>
        <span className="text-xs text-white">Проектируем, рисуем дизайн и верстаем <br />
          лендинги, интернет-магазины и корпоративные <br />
          сайты для малого бизнеса.
        </span>
        <Button isForeground>Рассчитать стоимость</Button>
      </div>

      <div className="flex flex-col w-1/2 gap-4 divide-y divide-(--line-dark) h-full">
        {prices.map(price => (
          <div className="text-white flex flex-row w-full justify-between pb-4" key={price.id}>
            <span>{price.name}</span>
            <span className="text-(--foreground-light)">от {price.price}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Prices;