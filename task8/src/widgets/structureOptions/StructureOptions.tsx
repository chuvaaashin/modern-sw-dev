import IconButton from "../../shared/iconButton/IconButton.tsx";
import {MoveLeft, MoveRight} from "lucide-react";
import {useState} from "react";
import StructureCard, {type TStructureCard} from "./StructureCard.tsx";

type countStructure = 1 | 2 | 3;
type TStructureOptionsProps = {
  cards: TStructureCard[];
}

const StructureOptions = (props: TStructureOptionsProps) => {
  const { cards } = props;
  const [slide, setSlide] = useState<countStructure>(1);
  const currentCard = cards.find(card => card.id === slide);

  return (
    <div className="p-8 bg-(--dark) flex flex-col items-center gap-3">
      <div className="flex flex-row w-full justify-between">
        <span className="text-white text-2xl select-none">Варианты структуры</span>

        <div className="flex flex-row gap-4">
          <IconButton
            className="border-white text-white"
            onClick={() => setSlide(prev => prev > 2 ? prev - 1 as countStructure : 1)}
          >
            <MoveLeft size={26} />
          </IconButton>

          <IconButton
            className="bg-white border-none"
            onClick={() => setSlide(prev => prev < 3 ? prev + 1 as countStructure : 3)}
          >
            <MoveRight size={26} />
          </IconButton>
        </div>
      </div>

      {currentCard && (
        <StructureCard
          title={currentCard.title}
          description={currentCard.description}
        />
      )}

      <span className="text-xs text-white select-none">{slide} из 3</span>
    </div>
  )
};

export default StructureOptions;