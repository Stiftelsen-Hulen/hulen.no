// One category on the tech page. See index.ts in this folder.
import type { TechInfoPageContent } from './techInfoPage'

export type TechCategories = NonNullable<TechInfoPageContent['categories']>[number]
