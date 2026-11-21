// Supabase Edge Function: haco-care-card
// 本人が内容を確認・明示承認した「職場配慮カード（復職ナビ）」のみを期限付きトークンで発行・取得する。
// 日々の日記や匿名PoCログとは一切紐付かない。

import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const supabase = createClient(supabaseUrl, serviceRoleKey);

  try {
    if (req.method === "POST") {
      const body = await req.json();
      if (!body.approvedByUser || !body.cardPayload) {
        return new Response(
          JSON.stringify({ error: "User approval and cardPayload are required" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      const shareToken = crypto.randomUUID().replace(/-/g, "").slice(0, 16);
      const { data, error } = await supabase
        .from("haco_care_cards")
        .insert({
          share_token: shareToken,
          card_payload_json: body.cardPayload,
        })
        .select("share_token, expires_at")
        .single();

      if (error) throw error;

      return new Response(JSON.stringify(data), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (req.method === "GET") {
      const url = new URL(req.url);
      const token = url.searchParams.get("token");
      if (!token) {
        return new Response(JSON.stringify({ error: "token is required" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      const { data, error } = await supabase
        .from("haco_care_cards")
        .select("card_payload_json, expires_at, created_at")
        .eq("share_token", token)
        .gt("expires_at", new Date().toISOString())
        .single();

      if (error || !data) {
        return new Response(JSON.stringify({ error: "Card not found or expired" }), {
          status: 404,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      return new Response(JSON.stringify(data), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
