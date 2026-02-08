import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

interface Props {
  cartCount: number;
}

export function Header({ cartCount }: Props) {
  return (
    <header className="flex justify-between items-center px-6 py-4">
      <Link to="/" className="text-2xl font-bold">
        Nebula Store
      </Link>

      <div className="flex items-center gap-2">
        <ShoppingCart />
        {cartCount}
      </div>
    </header>
  );
}
