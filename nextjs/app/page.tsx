import { connection } from 'next/server';
import { readCheckout } from './flags';

export default async function Checkout() {
  await connection();
  const express = await readCheckout('device-1');
  return <h1>{express ? 'Express checkout' : 'Standard checkout'}</h1>;
}
