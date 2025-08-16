import { useEffect, useState } from 'react';
import { getDiscordSdk } from '../lib/discord';

const CLIENT_ID = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID!; // set in env

export default function Home() {
  const [status, setStatus] = useState<'boot'|'ready'|'authed'|'error'>('boot');
  const [user, setUser] = useState<{username:string, id:string}|null>(null);
  const [context, setContext] = useState<any>(null);

  useEffect(() => {
    const run = async () => {
      try {
        const sdk = getDiscordSdk(CLIENT_ID);
        await sdk.ready();
        setStatus('ready');

        // Ask Discord client for an auth code (no redirect; in-iframe)
        const { code } = await sdk.commands.authorize({
          client_id: CLIENT_ID,
          response_type: 'code',
          scope: ['identify'],
          prompt: 'none'
        });

        // Exchange the code on our server for an access token
        const res = await fetch('/api/discord/exchange', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code })
        });
        if (!res.ok) throw new Error('token exchange failed');
        const data = await res.json();

        // Hand the access token back to the SDK to complete auth
        await sdk.commands.authenticate({ access_token: data.access_token });

        const ctx = {
          guildId: sdk.guildId,
          channelId: sdk.channelId,
          locationId: sdk.locationId,
          platform: sdk.platform,
          instanceId: sdk.instanceId,
          customId: sdk.customId,
          referrerId: sdk.referrerId,
          sdkVersion: sdk.sdkVersion,
          mobileAppVersion: sdk.mobileAppVersion,
        };
        setContext(ctx);
        setUser({ username: data.user.username, id: data.user.id });
        setStatus('authed');
      } catch (e) {
        console.error(e);
        setStatus('error');
      }
    };
    run();
  }, []);

  return (
    <main style={{ fontFamily: 'Inter, system-ui', padding: 24 }}>
      <h1>🛠️ Cohort Console (Activity)</h1>
      <p style={{ opacity: 0.8 }}>
        Status: <b>{status}</b>
      </p>
      {user && (
        <p>Signed in as <b>{user.username}</b> ({user.id})</p>
      )}
      {context && (
        <pre style={{ background: '#111', color: '#0f0', padding: 12, borderRadius: 8 }}>
{JSON.stringify(context, null, 2)}
        </pre>
      )}
      <section style={{ marginTop: 24 }}>
        <h2>Today</h2>
        <ul>
          <li>Pick kit → set metric</li>
          <li>Submit PRD v1</li>
          <li>Run Stakeholder Sim</li>
        </ul>
      </section>
    </main>
  );
}

