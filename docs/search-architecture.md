# Search Architecture Specification

## Purpose

This application uses PostgreSQL Full Text Search (FTS) with GIN indexes to provide scalable and relevant search results across multiple related entities.

The goal is to allow users to discover Projects not only by project content, but also by related metadata such as category information, mentor profiles, and mentor account information.

This architecture intentionally avoids Elasticsearch, Meilisearch, or external search services.

Agent MUST preserve this architecture unless explicitly instructed otherwise.

---

# Searchable Sources

The search system currently indexes and ranks content from the following entities.

## Project

Highest priority.

Fields:

```ts
Project.title;
Project.summary;
Project.description;
```

Weight:

```ts
3.0;
```

Reason:

Project content is the primary object being searched.

---

## Category

Fields:

```ts
Category.name;
Category.slug;
Category.description;
```

Weight:

```ts
2.5;
```

Reason:

Projects should be discoverable through category terminology.

---

## Mentor Profile

Fields:

```ts
MentorProfile.headline;
MentorProfile.bio;
MentorProfile.expertise;
```

Weight:

```ts
2.0;
```

Reason:

Users often search by mentor specialization rather than project title.

---

## Mentor User

Fields:

```ts
User.name;
User.email;
```

Weight:

```ts
2.0;
```

Reason:

Projects should be discoverable through mentor identity.

---

# Query Processing Rules

Search input MUST be normalized through:

```ts
toPrefixTsQuery();
```

Example:

```text
distributed queue
```

becomes:

```sql
distributed:* & queue:*
```

Purpose:

- partial word matching
- multi-keyword search
- better user experience

Agent MUST NOT replace this behavior with ILIKE-based searching.

---

# Ranking Strategy

Ranking is calculated using:

```sql
ts_rank_cd()
```

Final relevance score:

```sql
GREATEST(
    project_rank * 3.0,
    category_rank * 2.5,
    mentor_rank * 2.0,
    mentor_user_rank * 2.0
)
```

Purpose:

- prioritize direct project matches
- still allow discovery through category or mentor matches

Agent MUST preserve weighted ranking behavior.

---

# Indexing Requirements

Every searchable document MUST have a corresponding GIN index.

Example:

```sql
CREATE INDEX idx_projects_search_gin
ON projects
USING gin (
    to_tsvector(
        'simple',
        coalesce(title, '') || ' ' ||
        coalesce(summary, '') || ' ' ||
        coalesce(description, '')
    )
);
```

If a new entity becomes searchable, Agent MUST:

1. Add a searchable document expression.
2. Add a matching GIN index migration.
3. Add relevance weighting.
4. Add search coverage inside `applySearch()`.

Failure to add all four components is considered incomplete implementation.

---

# Search Configuration

Current text search configuration:

```sql
simple
```

Example:

```sql
to_tsvector('simple', ...)
```

Reason:

The platform stores:

- English content
- Technical terminology
- Programming languages
- Framework names
- Product names

Using:

```sql
english
```

would incorrectly stem technical terms.

Agent MUST use:

```sql
simple
```

unless explicitly instructed otherwise.

---

# Performance Constraints

Agent MUST follow these rules.

## Allowed

```sql
@@ to_tsquery(...)
```

```sql
ts_rank_cd(...)
```

```sql
GIN indexes
```

```sql
to_tsvector(...)
```

---

## Discouraged

```sql
ILIKE '%keyword%'
```

Reason:

Cannot use FTS indexes.

Usually causes sequential scans.

---

## Forbidden For Search Features

```sql
LOWER(column) LIKE LOWER(...)
```

```sql
REGEXP matching
```

```sql
Full table scans
```

unless explicitly required.

---

# Adding New Searchable Content

When introducing a new searchable entity:

Example:

```ts
Tag;
```

Agent MUST perform all steps.

## Step 1

Create document expression.

```sql
to_tsvector(
    'simple',
    coalesce(tag.name, '')
)
```

## Step 2

Create GIN index migration.

```sql
CREATE INDEX idx_tags_search_gin
...
```

## Step 3

Add search condition.

```sql
OR project.id IN (...)
```

or equivalent join-based strategy.

## Step 4

Assign ranking weight.

Example:

```sql
1.5
```

## Step 5

Update architecture documentation.

---

# Future Evolution

Current Architecture:

```text
PostgreSQL
    +
FTS
    +
GIN
    +
Weighted Ranking
```

Expected Scale:

```text
10K - 500K projects
```

No migration to Elasticsearch or Meilisearch should be proposed unless:

- search becomes a platform bottleneck
- typo tolerance becomes mandatory
- autocomplete quality becomes critical
- searchable records exceed current architecture limits

For current project scope, PostgreSQL FTS remains the preferred solution.

---

## Critical Rule

When modifying search functionality, Agent MUST preserve:

1. Cross-entity search capability.
2. Weighted relevance ranking.
3. Prefix search behavior.
4. GIN-backed FTS queries.
5. PostgreSQL native search architecture.

Any implementation that reduces search behavior to simple `LIKE` or `ILIKE` queries should be considered a regression.
