export type TSteps = {
  id: number,
  step: number,
  title: string,
  description: string,
}

type TWorkflowProps = {
  steps: TSteps[],
}

const Workflow = (props: TWorkflowProps) => {
  const { steps } = props;

  return (
    <div className="p-8 flex flex-col gap-4">
      <span className="text-3xl">Что входит в работу</span>
      <div className="flex flex-col md:flex-row w-full justify-between gap-2">
        {steps.map(step => (
          <div
            className="flex flex-col border-t-2 border-(--muted-dark) gap-2 pt-3"
            key={step.id}
          >
            <span className="text-2xl">{step.step}</span>
            <span>{step.title}</span>
            <span className="text-xs">{step.description}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Workflow;