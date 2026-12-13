import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { createClient } from 'npm:@supabase/supabase-js@2'
import { z } from 'npm:zod@3'

// Where new contact-form notifications are sent.
const NOTIFY_TO = 'REPLACE_WITH_OWNER_EMAIL'
const GATEWAY_URL = 'https://connector-gateway.lovable.dev/resend'

const Body = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(255),
  subject: z.string().trim().max(300).optional().nullable(),
  inquiry_type: z.string().trim().max(100).optional().nullable(),
  message: z.string().trim().min(1).max(5000),
})

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  const json = (b: unknown, status = 200) =>
    new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
  try {
    const parsed = Body.safeParse(await req.json())
    if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400)
    const m = parsed.data

    // Save the message first; the email is only sent for a real stored submission.
    const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
    const { error } = await supabase.from('contact_messages').insert({
      name: m.name, email: m.email, subject: m.subject ?? null,
      inquiry_type: m.inquiry_type ?? null, message: m.message, status: 'new',
    })
    if (error) { console.error('insert failed', error); return json({ error: 'Could not save message' }, 500) }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY')
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')
    if (!LOVABLE_API_KEY || !RESEND_API_KEY) { console.error('email keys missing'); return json({ saved: true, emailed: false }) }

    const html = `<h2>Nytt meddelande från kontaktformuläret</h2>
<p><b>Namn:</b> ${esc(m.name)}<br><b>E-post:</b> ${esc(m.email)}<br>
<b>Ämne:</b> ${esc(m.subject ?? '-')}<br><b>Typ:</b> ${esc(m.inquiry_type ?? '-')}</p>
<p style="white-space:pre-wrap">${esc(m.message)}</p>`
    const res = await fetch(`${GATEWAY_URL}/emails`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${LOVABLE_API_KEY}`, 'X-Connection-Api-Key': RESEND_API_KEY },
      body: JSON.stringify({
        from: 'RKG Kontaktformulär <onboarding@resend.dev>',
        to: [NOTIFY_TO], reply_to: m.email,
        subject: `Nytt meddelande: ${m.subject || m.name}`, html,
      }),
    })
    if (!res.ok) { console.error(`Resend failed [${res.status}]: ${await res.text()}`); return json({ saved: true, emailed: false }) }
    return json({ saved: true, emailed: true })
  } catch (e) {
    console.error(e); return json({ error: 'Unexpected error' }, 500)
  }
})
