import React from "react";
import Logo from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import CartSheet from "@/components/site/CartSheet";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { count } = useCart();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Logo className="h-7 w-7" />
          <span className="font-extrabold tracking-tight text-xl">Flame</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <NavLink to="/menu" className={({isActive}) => isActive ? "text-primary font-medium" : "text-foreground/80 hover:text-foreground"}>Menu</NavLink>
          <NavLink to="/gallery" className={({isActive}) => isActive ? "text-primary font-medium" : "text-foreground/80 hover:text-foreground"}>Gallery</NavLink>
          <NavLink to="/reserve" className={({isActive}) => isActive ? "text-primary font-medium" : "text-foreground/80 hover:text-foreground"}>Reservations</NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="outline" className="hidden md:inline-flex">
            <a href="#qr">QR</a>
          </Button>
          <CartSheet />
          {count > 0 ? (
            <span aria-live="polite" className="sr-only">{count} items in cart</span>
          ) : null}
          <button className="md:hidden inline-flex items-center gap-2 px-3 py-2 rounded-md border" onClick={() => setMobileOpen((v)=>!v)} aria-expanded={mobileOpen} aria-controls="mobile-nav">
            Menu
          </button>
        </div>
      </div>
      <div id="mobile-nav" className={"md:hidden border-t " + (mobileOpen ? "block" : "hidden")}>
        <div className="container mx-auto py-3 flex flex-col gap-3">
          <NavLink to="/menu" className="text-foreground/90" onClick={()=>setMobileOpen(false)}>Menu</NavLink>
          <NavLink to="/gallery" className="text-foreground/90" onClick={()=>setMobileOpen(false)}>Gallery</NavLink>
          <NavLink to="/reserve" className="text-foreground/90" onClick={()=>setMobileOpen(false)}>Reservations</NavLink>
        </div>
      </div>
    </header>
  );
}
