const HowToOrder = () => {
  return (
    <div className="flex flex-col justify-center items-center py-8">
      <div className="flex flex-col items-start gap-5 w-3/4">
        <span className="text-2xl">Как заказать разработку сайта</span>
        <span className="text-sm flex flex-col gap-2">
        <span>
          Начинаем с задачи: что вы продаёте, кому и какое действие посетитель должен совершить.
          От этого зависит тип сайта, его структура и бюджет.
        </span>
        <span>
          Затем собираем семантику - запросы, по которым вас ищут, - и распределяем их по страницам.
          Там у каждой услуги появляется своя посадочная страница.
        </span>
      </span>

        <span className="text-xl">Этапы работы</span>
        <span className="text-sm">Прототип, дизайн, адаптивная вёрстка, наполнение, проверка на телефонах и запуск с подключением Яндекс Метрики.</span>
      </div>
    </div>
  )
}

export default HowToOrder;
