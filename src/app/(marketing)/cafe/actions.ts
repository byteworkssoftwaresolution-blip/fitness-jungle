"use server";

import { createCafeOrder } from "@/actions/cafe";

export async function placeOrder(input: unknown) {
  return createCafeOrder(input);
}