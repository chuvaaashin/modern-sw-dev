import { createPortal } from "react-dom";
import { X } from "lucide-react";
import Button from "../../shared/button/Button.tsx";

type TContactModalProps = {
  onClose: () => void;
}

const ContactModal = (props: TContactModalProps) => {
  const { onClose } = props;
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-(--overlay) p-4">
      <div className="relative w-full max-w-lg rounded-2xl bg-white p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-(--muted-dark) hover:text-black"
        >
          <X size={24} />
        </button>

        <h2 className="text-2xl font-semibold">
          Оставить заявку
        </h2>

        <p className="mt-2">
          Оставьте свои контактные данные, и мы свяжемся с вами.
        </p>

        <form className="flex flex-col gap-4 mt-6">
          <input
            type="text"
            placeholder="ФИО"
            className="w-full rounded-lg border p-3 outline-none"
            required
          />

          <input
            type="tel"
            placeholder="Номер телефона"
            className="w-full rounded-lg border p-3 outline-none"
            required
          />

          <Button
            onClick={onClose}
            className="w-full rounded-lg bg-(--dark-green) p-3 text-white"
          >
            Отправить заявку
          </Button>
        </form>
      </div>
    </div>,
    document.body
  );
};

export default ContactModal;
