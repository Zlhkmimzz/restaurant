import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Mail, Phone, Users } from "lucide-react";
import { toast } from "sonner";

export default function Reserve() {
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    toast.success(
      `We received your inquiry for ${data.get("date")} ${data.get("time")} — we'll contact you at ${data.get("email")}`,
    );
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section className="container mx-auto py-16">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground mb-4 bg-background">
            <Calendar className="size-3" /> Reservations
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Group & Event Reservations</h1>
          <p className="text-muted-foreground mt-3 max-w-prose">
            Planning a gathering, corporate dinner, birthday, or family event? Contact us for customised menus, 
            private areas, and priority scheduling. We accommodate small to large groups with flexible seating.
          </p>

          <ul className="mt-6 grid gap-2 text-sm list-disc pl-5">
            <li>Private and semi-private areas (10–40 guests)</li>
            <li>Custom set menus and dietary accommodations</li>
            <li>AV setup for presentations on request</li>
          </ul>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a href="tel:+60123456789" className="flex items-center gap-3 rounded-lg border p-4 hover:bg-accent">
              <Phone className="size-4 text-primary" />
              <div>
                <p className="font-medium leading-none">Call us</p>
                <p className="text-xs text-muted-foreground">+60 12-345 6789</p>
              </div>
            </a>
            <a href="mailto:hello@flamerestaurant.my" className="flex items-center gap-3 rounded-lg border p-4 hover:bg-accent">
              <Mail className="size-4 text-primary" />
              <div>
                <p className="font-medium leading-none">Email</p>
                <p className="text-xs text-muted-foreground">hello@flamerestaurant.my</p>
              </div>
            </a>
          </div>
        </div>

        <div className="rounded-2xl border p-6 bg-card">
          <div className="flex items-center gap-2">
            <Users className="size-4" />
            <h2 className="font-semibold">Send an event inquiry</h2>
          </div>
          <p className="text-sm text-muted-foreground mt-1">We’ll get back within one business day.</p>

          <form onSubmit={onSubmit} className="mt-4 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input name="name" placeholder="Full name" required />
              <Input name="email" type="email" placeholder="Email" required />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <Input name="date" type="date" required aria-label="Date" />
              <Input name="time" type="time" required aria-label="Time" />
              <Input name="party" type="number" min={1} max={100} placeholder="Party size" required />
            </div>
            <Textarea name="notes" placeholder="Tell us about your gathering (occasion, preferences, budget)" />
            <div className="flex gap-3">
              <Button type="submit" className="flex-1">Send inquiry</Button>
              <Button type="reset" variant="outline" className="flex-1">Clear</Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
