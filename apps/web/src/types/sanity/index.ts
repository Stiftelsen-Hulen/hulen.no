/**
 * The Sanity types the components use, by name.
 *
 * None of them is written by hand. Each one is taken from a type that Sanity TypeGen generates in
 * src/util/sanity/sanity.types.ts: one result type per query in src/util/sanity/groqQueries.ts
 * (NOT_FOUND_PAGE_QUERY gives NOT_FOUND_PAGE_QUERY_RESULT). Change a query, run
 * `pnpm --filter hulen_cms typegen`, and these types follow.
 *
 * Two TypeScript tools appear everywhere in this folder:
 * - NonNullable<X> removes `null` from X. The generated types allow null wherever Sanity may have
 *   no value; the fetchers already stop when a whole document is missing, so the document types
 *   here drop that null. Fields inside can still be null: components check them.
 * - X['field'] picks the type of one field, and X[number] the type of one item in a list.
 *
 * The one exception is JoinFormEmailApi (joinFormEmailApi/), still hand-written until bug B1 is
 * fixed.
 */
export * from './navBarElements'
export * from './sanityImage'
