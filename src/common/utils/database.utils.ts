/**
 * Utility type to extract only string keys from an entity.
 * This prevents passing numbers, dates, or boolean fields to the tsvector.
 */
type OnlyStringKeys<T> = {
  [K in keyof T]: T[K] extends string | null | undefined ? K : never;
}[keyof T];

export class DatabaseUtils {
  /**
   * Converts a raw search string into a PostgreSQL tsquery string formatted for prefix/partial matching.
   * * This utility sanitizes the input by removing special characters, splitting it into individual
   * tokens, limiting the number of tokens to prevent performance issues, and appending the
   * prefix operator (`:*`) to each token, combined with the logical OR (`|`) operator.
   * * @example
   * // Returns: "web:* | app:*"
   * MyClass.toPrefixTsQuery("Web & App Development");
   * * @example
   * // Returns: null
   * MyClass.toPrefixTsQuery("   @#$%   ");
   * * @param {string} value - The raw search input string from the user.
   * @returns {string | null} A formatted tsquery string (e.g., "word1:* | word2:*")
   * or `null` if no valid alphanumeric tokens remain.
   */
  static toPrefixTsQuery(value: string): string | null {
    const tokens = value
      .trim()
      .split(/\s+/)
      .map((token) => token.replace(/[^\p{L}\p{N}_]+/gu, ''))
      .filter(Boolean)
      .slice(0, 10);
    return tokens.length ? tokens.map((token) => `${token}:*`).join(' | ') : null;
  }

  /**
   * Builds a PostgreSQL to_tsvector string concatenation for full-text search.
   * * @param fields Array of entity keys to be included in the search vector.
   * @param tableAlias Optional table alias to prefix the fields (e.g., 'p').
   * @param config The text search configuration (default: 'simple').
   * @returns Formatted SQL snippet for to_tsvector.
   */
  static toTsVector<Entity>(fields: OnlyStringKeys<Entity>[], tableAlias?: string, config: 'simple' | 'english' = 'simple'): string {
    const prefix = tableAlias ? `${tableAlias}.` : '';

    // Map each field to: coalesce(prefix.field, '')
    const sqlFields = fields.map((field) => `coalesce(${prefix}${String(field)}, '')`).join(" || ' ' || ");

    return `to_tsvector('${config}'::regconfig, ${sqlFields})`;
  }
}
