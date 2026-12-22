type TBusinessBenefits = {
  title: string,
  subTitle: string,
  description: string,
}

const BusinessBenefits = (props: TBusinessBenefits) => {
  const { title, subTitle, description } = props;

  return (
    <div className="flex flex-col justify-center items-center bg-(--background-dessert) py-8 select-none">
      <div className="flex flex-col justify-start w-2/3 gap-4 mb-4">
        <span className="text-3xl">{title}</span>
        <span className="text-sm">{subTitle}</span>
        <span className="text-sm">{description}</span>
      </div>
      <img src="../../../assets/desk.svg" className="w-2/3" alt="desk" />
    </div>
  );
};

export default BusinessBenefits;