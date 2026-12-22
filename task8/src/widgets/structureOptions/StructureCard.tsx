export type TStructureCard = {
  id: number;
  title: string,
  description: string,
}

type TStructureCardProps = Omit<TStructureCard, "id">;

const StructureCard = (props: TStructureCardProps) => {
  const { title, description } = props;

  return (
    <div className="min-h-48 bg-white w-full gap-2 flex flex-col items-start justify-center pl-4 select-none">
      <span className="text-2xl">{title}</span>
      <span className="text-sm">{description}</span>
    </div>
  )
}

export default StructureCard;