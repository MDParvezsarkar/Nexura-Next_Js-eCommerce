"use client";
import Link from "next/link";
import { useEffect } from "react";
import React from 'react'
import { useCartStore } from "../store/cart-store";

const SuccessPage = () => {
  const { clearCart } = useCartStore();
  useEffect(() => {
    clearCart();
  }, [clearCart]);
  return (
    <div className="container mx-auto px-4 py-8 text-center bg-[var(--color-background)]">
      <h1 className="text-3xl font-bold mb-4">Payment Successful!!</h1>
      <p className="mb-4">
        Thank you for your purchase. Your order is being processed.
      </p>
      <Link href="/products" className="text-[var(--color-accent)] font-bold hover:underline">
        Continue Shopping
      </Link>
    </div>
  );
};

export default SuccessPage;


