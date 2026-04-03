import React from "react";

export default function Footer() {
  return (
    <footer className="border-t mt-16">
      <div className="container mx-auto py-10 grid gap-8 md:grid-cols-3">
        <div>
          <p className="font-bold text-lg">Flame Restaurant</p>
          <p className="text-sm text-muted-foreground mt-2">Restaurant site with menu, reservations, and gallery.</p>
          <p className="text-sm text-muted-foreground mt-4">© {new Date().getFullYear()} Flame. All rights reserved.</p>
        </div>
        <div>
          <p className="font-medium">Visit us</p>
          <p className="text-sm text-muted-foreground mt-2">123 Jalan Bukit Bintang<br/>Kuala Lumpur, Malaysia</p>
          <p className="text-sm text-muted-foreground mt-2">Open daily 11:00–22:00</p>
        </div>
        <div>
          <p className="font-medium">Contact</p>
          <p className="text-sm text-muted-foreground mt-2">+60 12-345 6789</p>
          <p className="text-sm text-muted-foreground">hello@flamerestaurant.my</p>
        </div>
      </div>
    </footer>
  );
}
