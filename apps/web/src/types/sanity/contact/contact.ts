// One person in the contact page's list. See index.ts in this folder.
import type { SanityContactPageContent } from './contactPageContent'

export type ContactInfo = NonNullable<SanityContactPageContent['contactList']>[number]
