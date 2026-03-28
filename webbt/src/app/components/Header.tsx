import { ShoppingCart, Search, Menu } from 'lucide-react';

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
}

export function Header({ cartItemsCount, onCartClick }: HeaderProps) {
  return (
    <header className="bg-white border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <h1 className="text-primary">FoodHub</h1>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="text-foreground/80 hover:text-foreground transition-colors">Menu</a>
              <a href="#" className="text-foreground/80 hover:text-foreground transition-colors">Deals</a>
              <a href="#" className="text-foreground/80 hover:text-foreground transition-colors">About</a>
              <a href="#" className="text-foreground/80 hover:text-foreground transition-colors">Contact</a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-accent rounded-lg transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={onCartClick}
              className="relative p-2 hover:bg-accent rounded-lg transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>
            <button className="md:hidden p-2 hover:bg-accent rounded-lg transition-colors">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
