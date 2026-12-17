# Vilanova International Prospecting - deployment checklist

## App
- Private panel: https://leandrocuellar.online/panel-prospeccion
- Supabase project: Vilanova International Prospecting
- Project ref: qtalgtzvzprwacmsvmkt
- Region: sa-east-1
- LinkedIn OAuth callback: https://qtalgtzvzprwacmsvmkt.supabase.co/functions/v1/linkedin-oauth

## Supabase Auth
In Authentication > URL Configuration:
- Site URL: https://leandrocuellar.online
- Add redirect URL: https://leandrocuellar.online/panel-prospeccion
- Add redirect URL: https://leandrocuellar.online/**

Create the first account from the panel. Confirm the email before signing in if email confirmation is enabled.

## LinkedIn Developer app
The deployed Edge Function expects these Edge Function secrets:
- LINKEDIN_CLIENT_ID
- LINKEDIN_CLIENT_SECRET

Set them in Supabase Dashboard > Edge Functions > Secrets. Do not put the client secret, service role key, or any secret in the frontend or GitHub.

In LinkedIn Developer Portal > Auth:
- Add the callback URL above to Authorized redirect URLs.
- Enable the product "Sign In with LinkedIn using OpenID Connect".
- The app requests only: openid, profile, email.

This integration currently authenticates the LinkedIn identity and stores its profile and token server-side. It does not grant messaging, invitations, scraping, or automated outreach permissions. Those require separate LinkedIn API products and approvals.

## Security model
- Prospects and activities are protected by owner-scoped RLS policies.
- LinkedIn OAuth state and connection tables have RLS enabled and no browser-role grants; only the Edge Function's server-side service role can access them.
- The publishable key in the frontend is intended to be public. No service-role or LinkedIn client secret is shipped to the browser.


The prospecting dashboard is available at the private route listed above.
