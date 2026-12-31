import {author} from './author'
import {contest} from './contest'
import {faqGroup} from './faqGroup'
import {faqItem} from './faqItem'
import {guide} from './guide'
import {release} from './release'

// Document types the marketing site reads (lib/cms.tsx). Field names must match its GROQ queries.
export const schemaTypes = [guide, author, contest, release, faqGroup, faqItem]
