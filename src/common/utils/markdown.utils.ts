export type TiptapNode = {
  type?: string;
  attrs?: Record<string, unknown>;
  content?: TiptapNode[];
  text?: string;
};

export type TOCItem = {
  id: string;
  title: string;
  level: number;
};

export class Markdown {
  static buildMarkdownTOC(markdown?: string): TOCItem[] {
    if (!markdown) return [];

    const usedIds = new Map<string, number>();
    return markdown
      .split(/\r?\n/)
      .map((line) => line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/))
      .filter((match): match is RegExpMatchArray => Boolean(match))
      .map((match) => {
        const title = match[2].trim();
        const baseId = this.toIdTOC(title);
        const nextCount = (usedIds.get(baseId) ?? 0) + 1;
        usedIds.set(baseId, nextCount);
        return { id: nextCount === 1 ? baseId : `${baseId}-${nextCount}`, title, level: match[1].length };
      });
  }

  static collectImageSources(contentJson?: TiptapNode): string[] {
    if (!contentJson) return [];

    const sources: string[] = [];
    const visit = (node: TiptapNode): void => {
      if (node.type === 'image' && typeof node.attrs?.src === 'string' && node.attrs.src.trim()) {
        sources.push(node.attrs.src.trim());
      }

      node.content?.forEach(visit);
    };

    visit(contentJson);
    return sources;
  }

  static buildTOC(contentJson?: TiptapNode): TOCItem[] {
    if (!contentJson) return [];

    const usedIds = new Map<string, number>();
    const toc: TOCItem[] = [];

    const visit = (node: TiptapNode): void => {
      if (node.type === 'heading') {
        const title = this.getNodeText(node).trim();
        const level = typeof node.attrs?.level === 'number' ? node.attrs.level : 1;
        if (title) {
          const baseId = this.toIdTOC(title);
          const nextCount = (usedIds.get(baseId) ?? 0) + 1;
          usedIds.set(baseId, nextCount);
          toc.push({ id: nextCount === 1 ? baseId : `${baseId}-${nextCount}`, title, level });
        }
      }

      node.content?.forEach(visit);
    };

    visit(contentJson);
    return toc;
  }

  static toIdTOC(value: string): string {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  static getNodeText(node: TiptapNode): string {
    if (typeof node.text === 'string') return node.text;
    return node.content?.map((n) => this.getNodeText(n)).join('') ?? '';
  }
}
