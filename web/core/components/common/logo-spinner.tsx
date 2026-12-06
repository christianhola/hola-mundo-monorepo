"use client";

import Image from "next/image";

export const LogoSpinner = () => (
  <div className="flex items-center justify-center animate-pulse">
    <Image src="/hola-mundo-logo.svg" alt="Hola Mundo logo" width={80} height={80} className="size-16 sm:size-20" />
  </div>
);
