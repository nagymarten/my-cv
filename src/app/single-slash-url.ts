/** The same URL with one leading slash, or null when it does not start with two. */
export function singleSlashUrl(url: string): string | null {
  return url.startsWith('//') ? url.replace(/^[/\\]+/, '/') : null;
}
