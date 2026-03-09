"use client";

import Header from "@/component/Header";
import MobileHeader from "@/component/MobileHeader";
import useIsMobile from "@/util/useIsMobile";

export default function ResponsiveHeader({ children }) {
  const isMobile = useIsMobile();

  return (
    <>
      {isMobile ? <MobileHeader /> : <Header />}
      <main className="flex-grow">{children}</main>
    </>
  );
}
