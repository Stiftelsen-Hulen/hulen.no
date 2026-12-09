// Hand-written, unlike the other types in this folder: TypeGen skips JOIN_EMAIL_FORM_API_QUERY,
// because it reads the old document type joinEmailFormApiResponse (bug B1, fixed in CMS cleanup
// step 4). Keep it in step with that query by hand until then.
import type { LanguageOptions } from '@/types/language'

export interface JoinFormEmailApi {
  positionsWrapper: {
    positions: { title: Record<LanguageOptions, string> }[]
  }
  emailForm: {
    emailResponseStatus: {
      success: Record<LanguageOptions, string>
      error: Record<LanguageOptions, string>
    }
  }
}
