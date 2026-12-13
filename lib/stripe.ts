import "server-only";
import Stripe from "stripe";

const secretKey = process.env.STRIPE_SECRET_KEY;

if (!secretKey) {
  throw new Error("La variable STRIPE_SECRET_KEY est manquante.");
}

export const stripe = new Stripe(secretKey);