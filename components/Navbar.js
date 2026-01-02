"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="nav">
      <Link href="/">Zentrix System</Link>
      <Link href="/shop">Shop</Link>
      <Link href="/repair">Reparatur</Link>
      <Link href="/buy">Ankauf</Link>
      <Link href="/contact">Kontakt</Link>
      <Link href="/cart">Warenkorb</Link>
    </nav>
  );
}
