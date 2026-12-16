type ExampleCardProps = {
  title: string
  subTitle: string
  illustration: string
}

const ExampleCard = (props: ExampleCardProps) => {
  const { title, subTitle, illustration } = props;

  return (
    <div className="flex flex-row justify-between bg-white p-8 gap-4 items-center">
      <div className="flex flex-col gap-3">
        <span className="text-2xl">{title}</span>
        <span className="text-sm">{subTitle}</span>
      </div>
      <img
        src={illustration}
        alt="illustration"
        className="w-1/2"
      />
    </div>
  )
};

export default ExampleCard;
