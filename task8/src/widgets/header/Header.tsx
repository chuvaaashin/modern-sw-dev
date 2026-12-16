import Button from "../../shared/button/Button.tsx";

const Header = () => {
  return (
    <div className="w-full flex flex-row items-center justify-between py-3 px-8">
      <div className="flex flex-row gap-1 items-center">
        <img src="../../../assets/logo.svg" alt="logo" className="w-8 h-8"/>
        <div className="flex flex-col">
          <span className="text-2xl">Каркас</span>
          <span className="text-xs text-(--muted-light) font-medium">Разработка сайтов</span>
        </div>
      </div>

      <Button isInherit>Лендинги</Button>
      <Button isInherit>Интернет-магазины</Button>
      <Button isInherit>Корпоративные сайты</Button>

      <Button>Оставить заявку</Button>
    </div>
  )
}

export default Header;