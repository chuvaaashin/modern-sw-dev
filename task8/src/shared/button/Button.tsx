import type { ReactNode } from "react";

type TButtonProps = {
  children?: ReactNode
  className?: string
  isInherit?: boolean
  isForeground?: boolean
  onClick?: () => void
}

const Button = (props: TButtonProps) => {
  const { children, className, onClick, isInherit, isForeground } = props;
  return (
    <button
      className={`
        ${isInherit ? 'bg-inherit' : 
        isForeground ? 'bg-(--foreground-light) font-semibold' : 
        'bg-(--dark-green) text-white font-semibold'}
         p-3 rounded-sm text-sm min-w-36 hover:cursor-pointer active:scale-95 ${className}`
      }
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default Button;