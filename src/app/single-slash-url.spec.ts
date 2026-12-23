import { singleSlashUrl } from './single-slash-url';

describe('singleSlashUrl', () => {
  it('keeps one of the leading slashes and everything after them', () => {
    expect(singleSlashUrl('//evil.com/x')).toBe('/evil.com/x');
    expect(singleSlashUrl('///it?a=//b')).toBe('/it?a=//b');
    expect(singleSlashUrl('//')).toBe('/');
  });

  it('leaves no backslash that a browser would read as a second slash', () => {
    expect(singleSlashUrl('//\\evil.com')).toBe('/evil.com');
  });

  it('is null for a URL that needs no change', () => {
    expect(singleSlashUrl('/')).toBeNull();
    expect(singleSlashUrl('/it//x')).toBeNull();
  });
});
