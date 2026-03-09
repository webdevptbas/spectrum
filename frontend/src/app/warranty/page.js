import HeroWarranty from "./component/HeroWarranty";
import Provision from "./component/Provision";
import Support from "./component/Support";
import WhatIsWarranty from "./component/WhatIsWarranty";

export default function Warranty() {
  return (
    <>
      <HeroWarranty />
      <WhatIsWarranty />
      <Provision />
      <Support />
    </>
  );
}
