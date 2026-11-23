"use client";

import dynamic from "next/dynamic";

// Carregado apenas no cliente: o react-confetti usa o tamanho da janela por padrão.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confetti() {
  return <ReactConfetti recycle={false} />;
}
