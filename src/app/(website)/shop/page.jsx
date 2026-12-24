import { HomeShell } from "../../../features/home/home-shell";
import { ShopBanner } from "../../../features/shop/shop-banner";
import { ShopView } from "../../../features/shop/shop-view";

export default function ShopPage() {
  return (
    <HomeShell>
      <div className="lux-product">
        <ShopBanner />
        <ShopView />
      </div>
    </HomeShell>
  );
}
