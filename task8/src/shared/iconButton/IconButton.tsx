import type {ReactNode} from "react";

type TIconButtonProps = {
  children: ReactNode;
  onClick: () => void;
  isDark?: boolean;
  className?: string;
}

const IconButton = (props: TIconButtonProps) => {
  const { children, onClick, isDark, className } = props;

  return (
    <div
      className={
        `w-10 h-10 flex items-center justify-center hover:cursor-pointer active:scale-95 
        ${isDark ? "bg-black text-white" : "bg-inherit text-black border-2"}
        ${className}`
      }
      onClick={onClick}
    >
      {children}
    </div>
  )
};

export default IconButton;
