export type TWebsiteCardType = {
  title: string;
  subTitle: string;
  link: string;
  linkTitle: string;
  illustration: string;
}

const WebsiteCard = (props: TWebsiteCardType) => {
  const { title, subTitle, link, linkTitle, illustration } = props;

  return (
    <div className="flex flex-col gap-3 flex-1">
      <img src={illustration} alt="illustration" className="w-full max-w-[25rem] min-w-0" />

      <div className="text-xl">{title}</div>
      <div className="text-sm">{subTitle}</div>
      <a href={link} className="underline text-sm font-medium">{linkTitle}</a>
    </div>
  )
};

export default WebsiteCard;