import React, { useMemo, useState } from "react";
import { MENU_ITEMS, MENU_CATEGORIES, type MenuItem } from "@/data/menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Flame, Leaf } from "lucide-react";

export default function Menu() {
  const { addItem } = useCart();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [sort, setSort] = useState<string>("popular");

  const visible = useMemo(() => {
    let arr = MENU_ITEMS.filter((i) =>
      [i.name, i.description, i.category].join(" ").toLowerCase().includes(q.toLowerCase()),
    );
    if (cat !== "All") arr = arr.filter((i) => i.category === cat);
    if (sort === "price-asc") arr = [...arr].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") arr = [...arr].sort((a, b) => b.price - a.price);
    return arr;
  }, [q, cat, sort]);

  const add = (item: MenuItem) => {
    addItem({ id: item.id, name: item.name, price: item.price, image: item.image });
    toast.success(`${item.name} added to cart`);
  };

  return (
    <section className="container mx-auto py-10 md:py-16">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Our Menu</h1>
          <p className="text-muted-foreground mt-2 max-w-prose">Restaurant site with menu, reservations, and gallery. Browse by category and order instantly.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          <Input placeholder="Search dishes" value={q} onChange={(e)=>setQ(e.target.value)} aria-label="Search menu" />
          <Select value={cat} onValueChange={setCat}>
            <SelectTrigger aria-label="Filter by category"><SelectValue placeholder="Category" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All categories</SelectItem>
              {MENU_CATEGORIES.map((c)=> (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger aria-label="Sort menu"><SelectValue placeholder="Sort" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">Most popular</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <article key={item.id} className="group rounded-2xl overflow-hidden border bg-card">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold tracking-tight">{item.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                </div>
                <p className="font-semibold shrink-0">RM{item.price.toFixed(2)}</p>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{item.category}</Badge>
                {item.tags?.includes("signature") && (
                  <Badge className="gap-1"><Flame className="size-3"/> Signature</Badge>
                )}
                {item.tags?.includes("vegetarian") && (
                  <Badge variant="outline" className="gap-1"><Leaf className="size-3"/> Vegetarian</Badge>
                )}
                {item.tags?.includes("spicy") && (
                  <Badge variant="destructive" className="gap-1"><Flame className="size-3"/> Spicy</Badge>
                )}
              </div>
              <div className="mt-4 flex gap-2">
                <Button className="flex-1" onClick={() => add(item)}>Add to cart</Button>
                <Button variant="outline" className="flex-1" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Preview</Button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {visible.length === 0 && (
        <p className="text-sm text-muted-foreground mt-10">No items match your search.</p>
      )}
    </section>
  );
}
