import type { NextApiRequest, NextApiResponse } from 'next';

const DISCORD_TOKEN_URL = 'https://discord.com/api/oauth2/token';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const { code } = req.body as { code?: string };
  if (!code) return res.status(400).json({ error: 'Missing code' });

  const params = new URLSearchParams();
  params.set('client_id', process.env.DISCORD_CLIENT_ID!);
  params.set('client_secret', process.env.DISCORD_CLIENT_SECRET!);
  params.set('grant_type', 'authorization_code');
  params.set('code', code);
  // In embedded flows, redirect_uri is typically not required; include it if you set one.
  if (process.env.DISCORD_REDIRECT_URI) {
    params.set('redirect_uri', process.env.DISCORD_REDIRECT_URI);
  }

  const tokenResp = await fetch(DISCORD_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params
  });

  if (!tokenResp.ok) {
    const text = await tokenResp.text();
    return res.status(400).json({ error: 'OAuth exchange failed', details: text });
  }

  const token = await tokenResp.json() as { access_token: string; token_type: string };

  // Fetch user for convenience (client will also be authed in SDK)
  const meResp = await fetch('https://discord.com/api/users/@me', {
    headers: { Authorization: `Bearer ${token.access_token}` }
  });
  const user = await meResp.json();

  return res.status(200).json({ access_token: token.access_token, user });
}

