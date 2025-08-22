import ProductList from '@/components/product-list';
import { stripe } from '@/lib/stripe';
import React from 'react'

 export default async function Productspage  () {
   const products = await stripe.products.list({
    expand: ["data.default_price"],
   });
   return <div className="text-[var(--color-accent)] ">
    <h2 className='text-3xl text-center py-4 font-bold'>All Products</h2>
    <ProductList products={products.data} />
   </div>;
 };

