import QuestionRow, {type TQuestionRowProps} from "./QuestionRow.tsx";

type TFaqProps = {
  questions: (TQuestionRowProps & { id: number })[];
}

const Faq = (props: TFaqProps) => {
  const { questions } = props;
  return (
    <div className="flex bg-(--background-dessert) justify-center items-center py-10 select-none">
      <div className="flex flex-col items-start divide-y divide-(--line) w-3/4 gap-4">
        <span className="text-2xl pb-4 w-full">Частые вопросы</span>
        {questions.map(question => (
          <QuestionRow key={question.id} title={question.title} description={question.description} />
        ))}
      </div>
    </div>
  )
}

export default Faq;