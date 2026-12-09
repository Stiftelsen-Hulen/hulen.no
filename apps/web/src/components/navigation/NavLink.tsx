import type { SanityNavSubElement } from '@/types/sanity'
import { useLanguage } from '@/util/LanguageContext/LanguageContext'
import { ArrowDownward } from '@mui/icons-material'
import { Stack } from '@mui/material'
import type { MouseEventHandler } from 'react'
import { LinkWrapper } from './LinkWrapper'
import { localized } from '@/util/helpers'

/**
 * Navigation Link
 * Shows an arrow above the link if isCurrentPath is true
 */
export const NavLink = ({
  navElement,
  isCurrentPath,
  onClick,
}: {
  navElement: SanityNavSubElement
  isCurrentPath: boolean
  onClick: MouseEventHandler
}) => {
  const { language } = useLanguage()

  return (
    <Stack alignItems='center'>
      <ArrowDownward sx={{ visibility: isCurrentPath ? 'visible' : 'hidden' }} />
      <LinkWrapper
        href={navElement.subUrl ?? ''}
        variant='menuLink'
        passHref
        onClick={onClick}
        aria-current={isCurrentPath ? 'page' : undefined}
      >
        {localized(navElement.title, language)}
      </LinkWrapper>
    </Stack>
  )
}
