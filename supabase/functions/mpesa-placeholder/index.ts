import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { amount, phoneNumber, bookingId } = await req.json()

    // Simulate M-Pesa Processing delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // In a real scenario, we would call Safaricom API here
    // For now, we just return a success message
    
    console.log(`Processing M-Pesa payment for ${phoneNumber} - Amount: ${amount} - Booking: ${bookingId}`)

    return new Response(
      JSON.stringify({ 
        message: "STK Push sent successfully (simulated)", 
        checkoutRequestId: `sim_${Math.random().toString(36).substr(2, 9)}` 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    )
  }
})