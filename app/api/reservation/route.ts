import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  const body = await req.json();

  const { atelier_id, name, email, phone } = body;

  const { error } = await supabase.from("reservations").insert({
    atelier_id,
    name,
    email,
    phone,
    status: "pending",
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}