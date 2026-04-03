import React from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { X, ShoppingCart } from "lucide-react";

export default function CartSheet() {
  const { items, total, removeItem, setQty, clear } = useCart();
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="secondary" className="relative" aria-label="Open cart">
          <ShoppingCart className="size-4" />
          <span>Cart</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Your order</SheetTitle>
        </SheetHeader>
        <div className="mt-6 space-y-4">
          {items.length === 0 ? (
            <p className="text-sm text-muted-foreground">Your cart is empty.</p>
          ) : (
            <ul className="divide-y">
              {items.map((item) => (
                <li key={item.id} className="py-4 flex items-center gap-4">
                  {item.image ? (
                    <img src={item.image} alt="" className="h-14 w-14 rounded object-cover" />
                  ) : null}
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">RM{item.price.toFixed(2)}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setQty(item.id, Math.max(1, item.qty - 1))}
                        aria-label={`Decrease ${item.name}`}
                      >
                        −
                      </Button>
                      <span className="min-w-6 text-center text-sm">{item.qty}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setQty(item.id, item.qty + 1)}
                        aria-label={`Increase ${item.name}`}
                      >
                        +
                      </Button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">RM{(item.price * item.qty).toFixed(2)}</p>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="mt-2 inline-flex items-center gap-1 text-xs text-destructive hover:underline"
                      aria-label={`Remove ${item.name}`}
                    >
                      <X className="size-3" /> Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="mt-6 border-t pt-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">Total</p>
          <p className="text-lg font-semibold">RM{total.toFixed(2)}</p>
        </div>
        <div className="mt-4 flex gap-2">
          <Button className="flex-1">Checkout</Button>
          <Button variant="outline" onClick={clear} className="flex-1">
            Clear
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
