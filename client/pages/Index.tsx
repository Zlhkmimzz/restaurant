import { useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/context/CartContext";
import { Star, Clock, ShieldCheck, Smartphone } from "lucide-react";
import { toast } from "sonner";

const MENU_ITEMS = [
  {
    id: "steak",
    name: "Charred Ribeye",
    price: 89,
    image:
      "https://www.allrecipes.com/thmb/CNTvfELfOZdsQXeFyWJc6dGDhKE=/0x512/filters:no_upscale():max_bytes(150000):strip_icc()/AR-14554-sirloin-steak-with-garlic-butter-hero-4x3-d12fa79836754fcf850388e4677bbf55.jpg",
  },
  {
    id: "salmon",
    name: "Flame-kissed Salmon",
    price: 72,
    image:
      "https://www.allrecipes.com/thmb/Fg-ohWX7TIEhijmCPLapvKr0Fyw=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/12727lemon-garlic-salmonFranceCvideonicole2x1-79dd5260f09444138ed2a14b5d27f00d.jpg",
  },
  {
    id: "burger",
    name: "Smoked Ember Burger",
    price: 49,
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "pasta",
    name: "Roasted Tomato Pasta",
    price: 39,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEhgWmy94NA34SqqmLNb1p1EDmRILrH3bOUw&s",
  },
  {
    id: "pizza",
    name: "Blistered Margherita",
    price: 45,
    image:
      "https://thesocial.sgp1.digitaloceanspaces.com/social-pejabat-belakang-assets/Featured%20Item_Pizza.jpg",
  },
  {
    id: "dessert",
    name: "Caramel Lava Cake",
    price: 28,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4d0FvrKoeGlrtnBkIOtu1XH0Y9zqn2Vk6Yw&s",
  },
];

export default function Index() {
  const { addItem } = useCart();

  useEffect(() => {
    document.title = "Flame Restaurant — 4.6★";
  }, []);

  const siteOrigin = typeof window !== "undefined" ? window.location.origin : "";
  const qrUrl = useMemo(() => {
    const target = encodeURIComponent(siteOrigin);
    return `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${target}`;
  }, [siteOrigin]);

  const reserve = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    toast.success(
      `Table reserved for ${data.get("name")} on ${data.get("date")} at ${data.get("time")} for ${data.get("party")} guests`,
    );
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(40%_60%_at_70%_10%,hsl(var(--accent))_0,transparent_60%)]"/>
        <div className="container mx-auto py-16 md:py-24 grid gap-10 md:grid-cols-2 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground mb-4 bg-background/80">
              <Star className="size-3 text-amber-500" /> 4.6 • Top-rated Restaurant
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">Flame Restaurant</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-prose">
              Restaurant site with menu, reservations, and gallery. Crafted with care for a blazing dining experience.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={() => window.scrollTo({ top: document.getElementById("menu")?.offsetTop || 0, behavior: "smooth" })}>
                View Menu
              </Button>
              <Button variant="outline" onClick={() => document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" })}>
                Reserve Table
              </Button>
              <Button variant="secondary" onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}>
                Order Now
              </Button>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-4 text-sm">
              <li className="flex items-center gap-2"><Smartphone className="size-4 text-primary"/>Responsive across all screen sizes</li>
              <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-primary"/>Production-ready, accessible components</li>
              <li className="flex items-center gap-2"><Clock className="size-4 text-primary"/>Easy customization with Tailwind CSS</li>
              <li className="flex items-center gap-2"><Star className="size-4 text-primary"/>One-time purchase license per project</li>
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden ring-1 ring-border shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop"
                alt="Warm ambience of Flame Restaurant"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 rounded-2xl bg-background/80 backdrop-blur border p-4 shadow">
              <p className="text-xs text-muted-foreground">Today’s Special</p>
              <p className="text-2xl font-extrabold tracking-tight">Ember Burger</p>
              <p className="text-primary font-bold">RM49</p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Highlights */}
      <section id="menu" className="container mx-auto py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Menu Highlights</h2>
            <p className="text-muted-foreground mt-2">Add to cart and order instantly.</p>
          </div>
          <a href="/menu" className="text-sm text-primary hover:underline">View full menu</a>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MENU_ITEMS.map((item) => (
            <article key={item.id} className="group rounded-2xl overflow-hidden border bg-card">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"/>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">RM{item.price.toFixed(2)}</p>
                </div>
                <Button onClick={() => addItem({ id: item.id, name: item.name, price: item.price, image: item.image })} aria-label={`Add ${item.name} to cart`}>
                  Add to cart
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="container mx-auto py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Gallery</h2>
            <p className="text-muted-foreground mt-2">A glimpse of the flame.</p>
          </div>
          <a href="/gallery" className="text-sm text-primary hover:underline">See more</a>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1481833761820-0509d3217039?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
          ].map((src, i) => (
            <img key={i} src={src} alt="Restaurant" className="h-52 w-full rounded-xl object-cover" />
          ))}
        </div>
      </section>

      {/* Reservations */}
      <section id="reserve" className="container mx-auto py-16">
        <div className="grid gap-8 lg:grid-cols-2 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Reserve a table</h2>
            <p className="text-muted-foreground mt-2">Book your experience in seconds.</p>
            <form onSubmit={reserve} className="mt-6 grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <Input name="date" type="date" required aria-label="Date" />
                <Input name="time" type="time" required aria-label="Time" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input name="name" placeholder="Full name" required />
                <Input name="party" type="number" min={1} max={20} placeholder="Party size" required />
              </div>
              <Input name="phone" type="tel" placeholder="Phone number" required />
              <Textarea name="notes" placeholder="Notes (optional)" />
              <div className="flex gap-3">
                <Button type="submit">Confirm Reservation</Button>
                <Button variant="outline" type="reset">Clear</Button>
              </div>
            </form>
          </div>
          <div id="qr" className="rounded-2xl border p-6 bg-card">
            <h3 className="font-semibold">Scan to order or visit</h3>
            <p className="text-sm text-muted-foreground mt-1">Open your camera and scan. The QR points to this website so guests can order from their phones.</p>
            <div className="mt-6 grid place-items-center">
              <img src={qrUrl} alt="QR code to open website" className="h-44 w-44" />
            </div>
            <p className="mt-4 break-all text-xs text-muted-foreground">{siteOrigin}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
