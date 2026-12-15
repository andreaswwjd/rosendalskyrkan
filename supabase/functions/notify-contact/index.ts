import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { createClient } from 'npm:@supabase/supabase-js@2'

// Where new contact-form notifications are sent.
const NOTIFY_TO = 'hej@resend.rosendalskyrkan.se'
const GATEWAY_URL = 'https://connector-gateway.lovable.dev/resend'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface Body {
  name: string
  email: string
  subject: string | null
  inquiry_type: string | null
  message: string
}

type Parsed = { ok: true; data: Body } | { ok: false; errors: Record<string, string> }

const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

function parseBody(raw: unknown): Parsed {
  const o = (raw ?? {}) as Record<string, unknown>
  const errors: Record<string, string> = {}

  const name = text(o.name)
  const email = text(o.email)
  const message = text(o.message)
  const subject = o.subject == null ? null : text(o.subject)
  const inquiry_type = o.inquiry_type == null ? null : text(o.inquiry_type)

  if (!name) errors.name = 'Name is required.'
  else if (name.length > 200) errors.name = 'Name must be 200 characters or fewer.'

  if (!email) errors.email = 'Email is required.'
  else if (!EMAIL.test(email) || email.length > 255) errors.email = 'Enter a valid email address.'

  if (!message) errors.message = 'Message is required.'
  else if (message.length > 5000) errors.message = 'Message must be 5000 characters or fewer.'

  if (subject !== null && subject.length > 300) errors.subject = 'Subject must be 300 characters or fewer.'
  if (inquiry_type !== null && inquiry_type.length > 100) errors.inquiry_type = 'Inquiry type must be 100 characters or fewer.'

  if (Object.keys(errors).length) return { ok: false, errors }
  return { ok: true, data: { name, email, subject, inquiry_type, message } }
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  const json = (b: unknown, status = 200) =>
    new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
  try {
    const parsed = parseBody(await req.json())
    if (!parsed.ok) return json({ error: parsed.errors }, 400)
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
        from: 'RKG Kontaktformulär <hej@resend.rosendalskyrkan.se>',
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
