export class URLink {
  static normalizeMediaUrl(value: string) {
    try {
      const url = new URL(value);
      url.hash = '';
      url.search = '';
      return url.toString().replace(/\/+$/, '');
    } catch {
      return value.split(/[?#]/)[0].replace(/\/+$/, '');
    }
  }

  static toSlug(value: string) {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 240);
  }
}
