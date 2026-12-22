import Button from "../../shared/button/Button.tsx";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router";
import ContactModal from "../../features/contactModal/ContactModal.tsx";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const navigation = [
    { title: "Лендинги", path: "/lending" },
    { title: "Интернет-магазины", path: "/shop" },
    { title: "Корпоративные сайты", path: "/portal" },
  ];

  return (
    <div className={`w-full flex flex-row ${open ? "items-start" : "items-center"} justify-between py-3 px-8`}>
      <div className="flex flex-row gap-1 items-center justify-center w-min h-min">
        <img src="../../../assets/logo.svg" alt="logo" className="w-8 h-8"/>
        <div className="flex flex-col hover:cursor-pointer" onClick={() => navigate("/")}>
          <span className="text-2xl">Каркас</span>
          <span className="text-xs text-(--muted-light) font-medium w-max">Разработка сайтов</span>
        </div>
      </div>

      <nav className={`
        flex gap-2
        ${open
            ? "flex-col md:hidden px-4 pb-4"
            : "hidden md:flex md:flex-row lg:gap-6"
          }
      `}>
        {navigation.map(item => (
          <Button
            key={item.path}
            isInherit
            className={location.pathname === item.path ? "underline underline-offset-2" : ""}
            onClick={() => {
              navigate(item.path);
              setOpen(false);
            }}
          >
            {item.title}
          </Button>
        ))}

        {open && (
          <Button
            onClick={() => setOpenModal(true)}
            className="sm:hidden"
          >
            Оставить заявку
          </Button>
        )}
      </nav>

      <button
        className={`
          md:hidden flex items-center gap-2 ${open ? "pt-3" : "bg-(--dark-green) text-white p-2"} 
          hover:cursor-pointer active:scale-95 
        `}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>

      <Button
        className="hidden md:flex"
        onClick={() => setOpenModal(true)}
      >
        Оставить заявку
      </Button>
      {openModal && <ContactModal onClose={() => setOpenModal(false)} />}
    </div>
  )
}

export default Header;