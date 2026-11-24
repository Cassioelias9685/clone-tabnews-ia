"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function Confete() {
  const [dimensoes, setDimensoes] = useState(null);

  useEffect(() => {
    function atualizarDimensoes() {
      setDimensoes({ largura: window.innerWidth, altura: window.innerHeight });
    }

    atualizarDimensoes();
    window.addEventListener("resize", atualizarDimensoes);
    return () => window.removeEventListener("resize", atualizarDimensoes);
  }, []);

  if (!dimensoes) return null;

  return (
    <Confetti
      width={dimensoes.largura}
      height={dimensoes.altura}
      recycle={false}
      numberOfPieces={500}
    />
  );
}
