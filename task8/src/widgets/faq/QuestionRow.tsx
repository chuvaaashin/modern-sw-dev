import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";

export type TQuestionRowProps = {
  title: string;
  description: string;
}

const QuestionRow = (props: TQuestionRowProps) => {
  const [open, setOpen] = useState<boolean>(false);
  const { title, description } = props;

  return (
    <div
      className="w-full font-semibold flex flex-col py-2 items-start select-none"
      onClick={() => setOpen(!open)}
    >
      <div className="flex flex-row">
        {open ? <ChevronDown /> : <ChevronRight />}
        <span>{title}</span>
      </div>
      {open && (
        <div className="mt-4 font-medium">{description}</div>
      )}
    </div>
  )
}

export default QuestionRow;
