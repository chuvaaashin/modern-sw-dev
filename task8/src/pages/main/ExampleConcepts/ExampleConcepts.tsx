import { MoveLeft, MoveRight } from "lucide-react";
import { useState } from "react";
import IconButton from "../../../shared/iconButton/IconButton.tsx";
import ExampleCard from "./ExampleCard.tsx";

type countConcepts = 1 | 2 | 3;

const ExampleConcepts = () => {
  const [slide, setSlide] = useState<countConcepts>(1);
  return (
    <div className="flex flex-col justify-center w-full items-center p-8 gap-4 bg-(--background-dessert) select-none">
      <div className="flex flex-row justify-between w-full">
        <span className="text-2xl">Примеры концептов</span>

        <div className="flex flex-row gap-4">
          <IconButton onClick={() => setSlide(prev => prev > 2 ? prev - 1 as countConcepts : 1)}>
            <MoveLeft size={26} />
          </IconButton>

          <IconButton onClick={() => setSlide(prev => prev < 3 ? prev + 1 as countConcepts : 3)} isDark>
            <MoveRight size={26} />
          </IconButton>
        </div>
      </div>

      {slide === 1 &&
        <ExampleCard
          title="Лендинг для фитнес-студии"
          subTitle="Расписание, тарифы и запись на пробное занятие на одной странице"
          illustration="../../../assets/fitness.svg"
        />
      }

      {slide === 2 && (
        <ExampleCard
          title="Лендинг для кофейни"
          subTitle="Цены, сезонное меню и расположения точек на одной странице"
          illustration="../../../assets/shop.svg"
        />
      )}

      {slide === 3 && (
        <ExampleCard
          title="Корпоративный портал для банка"
          subTitle="Электронный документооборот, рабочий мессенджер и таск-трекинг в одном портале"
          illustration="../../../assets/desk.svg"
        />
      )}

      <span className="text-xs">{slide} из 3</span>
    </div>
  )
}

export default ExampleConcepts;