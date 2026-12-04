import { describe, expect, it } from 'vitest';
import pkgRaw from '../../package.json?raw';
import lockRaw from '../../package-lock.json?raw';

// GHSA-ghv9-86vm-4v8m: cross-spawn < 7.1.0 is vulnerable to command
// injection on Windows when spawning batch files.
// GHSA-x8j4-g9rr-8j87: react-router < 7.18.3 is vulnerable to a
// polynomial-time ReDoS in matchPath/matchRoutes trailing-slash handling.
// These tests guard that the repository actually resolves the patched
// releases (the router is pulled in through react-router-dom).
describe('CVE dependency versions', () => {
  const pkg = JSON.parse(pkgRaw);
  const lock = JSON.parse(lockRaw);

  it('locks cross-spawn to the patched 7.1.0 release', () => {
    const entry = lock.packages?.['node_modules/cross-spawn'];
    expect(entry).toBeDefined();
    expect(entry.version).toBe('7.1.0');
    expect(entry.resolved).toContain('/cross-spawn-7.1.0.tgz');
  });

  it('locks react-router to the patched 7.18.3 release', () => {
    const entry = lock.packages?.['node_modules/react-router'];
    expect(entry).toBeDefined();
    expect(entry.version).toBe('7.18.3');
    expect(entry.resolved).toContain('/react-router-7.18.3.tgz');
  });

  it('declares a react-router-dom range that resolves to the patched router', () => {
    const spec = pkg.dependencies?.['react-router-dom'];
    expect(spec).toBeDefined();
    expect(spec).toMatch(/7\.18\.3/);
  });
});
