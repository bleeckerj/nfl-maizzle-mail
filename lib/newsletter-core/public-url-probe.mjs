import { isIP } from 'node:net';

// Registry links and controlled delivery require a real public destination.
// Keep the checks here separate from the legacy preview validator's warnings.
export function requirePublicHttps(value) {
  const url = URL.canParse(value) ? new URL(value) : null;
  const hostname = url?.hostname.replace(/^\[|\]$/g, '').replace(/\.$/, '');
  const privateDestination = !hostname?.includes('.') || isIP(hostname)
    || /\.(localhost|local|internal|test|invalid)$/i.test(hostname);
  if (url?.protocol !== 'https:' || url.username || url.password || privateDestination) {
    throw new Error('Expected a public HTTPS URL without credentials.');
  }
  if ([...url.searchParams.keys()].some((key) => /^(?:x-amz-|token$|signature$|access_token$)/i.test(key))) {
    throw new Error('Public email links cannot carry signed credentials or tokens.');
  }
  if ((hostname === 'discord.gg' || hostname.endsWith('.discord.gg') ||
       (hostname.endsWith('discord.com') && url.pathname.startsWith('/invite/')))
      || (hostname === 'peak.nearfuturelaboratory.com' && /^\/[tou]\//.test(url.pathname))) {
    throw new Error('Private Discord invitations and subscriber-specific URLs are unavailable in controlled delivery.');
  }
  return url;
}

// A successful redirect alone is insufficient. Check the final response and
// reject any redirect to a destination the sender could not link to directly.
export async function probePublicHttps(value) {
  let url = requirePublicHttps(value);
  const signal = AbortSignal.timeout(10_000);
  try {
    for (let redirects = 0; redirects <= 5; redirects++) {
      const response = await fetch(url, { redirect: 'manual', signal });
      await response.body?.cancel();
      const location = response.headers.get('location');
      if ([301, 302, 303, 307, 308].includes(response.status) && location) {
        url = requirePublicHttps(new URL(location, url).href);
        continue;
      }
      return {
        valid: response.ok,
        status: response.status,
        url: url.href,
        contentType: response.headers.get('content-type'),
      };
    }
    return { valid: false, error: 'Too many HTTP redirects' };
  } catch (error) {
    return { valid: false, error: error.cause?.code || error.message };
  }
}
