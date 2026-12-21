import Button from "../../shared/button/Button.tsx";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className={`w-full flex flex-row ${open ? "items-start" : "items-center"} justify-between py-3 px-8`}>
      <div className="flex flex-row gap-1 items-center">
        <img src="../../../assets/logo.svg" alt="logo" className="w-8 h-8"/>
        <div className="flex flex-col">
          <span className="text-2xl">Каркас</span>
          <span className="text-xs text-(--muted-light) font-medium">Разработка сайтов</span>
        </div>
      </div>

      <div className="hidden md:flex flex-row items-center gap-2 lg:gap-6">
        <Button isInherit>Лендинги</Button>
        <Button isInherit>Интернет-магазины</Button>
        <Button isInherit>Корпоративные сайты</Button>
      </div>

      {open && (
        <nav className="md:hidden flex flex-col gap-2 px-4 pb-4">
          <Button isInherit>Лендинги</Button>
          <Button isInherit>Интернет-магазины</Button>
          <Button isInherit>Корпоративные сайты</Button>
          <Button className="sm:hidden">Оставить заявку</Button>
        </nav>
      )}

      <button
        className={`md:hidden flex items-center gap-2 ${open && "pt-3"} hover:cursor-pointer active:scale-95`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>

      <Button className="hidden md:flex">Оставить заявку</Button>
    </div>
  )
}

export default Header;