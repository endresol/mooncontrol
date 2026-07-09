import React from "react";

type proprtypes = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

const Modal: React.FC<proprtypes> = ({ open, onClose, children }) => {
  return (
    <div
      className={`fixed inset-0 flex justify-center items-center transition-colors bg-[oklch(0.10_0.015_260/0.6)] z-[100] ${
        open ? " visible " : "invisible"
      }`}
      onClick={onClose}
    >
      <div
        className={`relative z-[101] bg-card/95 text-foreground border border-border/[0.07] backdrop-blur-sm shadow p-2 transition-all max-w-4xl rounded-2xl
      ${open ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-2 right-2 z-20 py-1 px-2 text-[oklch(0.7_0.01_260)] hover:text-foreground text-2xl"
          onClick={onClose}
        >
          X
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
