const hostMatches = (pattern: string, hostname: string) =>
  pattern.startsWith('*.') ? hostname.endsWith(pattern.slice(1)) : pattern === hostname;

function sourceAllows(source: string, origin: URL) {
  if (source === '*') {
    return true;
  }

  if (/^[a-z][a-z\d+.-]*:$/.test(source)) {
    return source === origin.protocol;
  }

  const match = source.match(/^(?:([a-z][a-z\d+.-]*:)\/\/)?([^/:]+)(?::(\d+|\*))?(?:\/.*)?$/);

  if (!match) {
    return false;
  }

  const [, scheme, host, port] = match;
  const defaultPort = origin.protocol === 'https:' ? '443' : '80';

  return (
    (!scheme || scheme === origin.protocol) &&
    hostMatches(host!, origin.hostname) &&
    (port === '*' || (port ?? defaultPort) === (origin.port || defaultPort))
  );
}

export function refusesFraming(headers: Headers, origin: URL) {
  const ancestors = (headers.get('content-security-policy') ?? '')
    .toLowerCase()
    .split(/[;,]/)
    .map((directive) => directive.trim().split(/\s+/))
    .filter(([name]) => name === 'frame-ancestors')
    .map(([, ...sources]) => sources);

  if (ancestors.length > 0) {
    return ancestors.some((sources) => !sources.some((source) => sourceAllows(source, origin)));
  }

  return (headers.get('x-frame-options') ?? '')
    .toLowerCase()
    .split(',')
    .some((value) => ['deny', 'sameorigin'].includes(value.trim()));
}
