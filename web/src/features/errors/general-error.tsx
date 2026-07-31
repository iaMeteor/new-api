/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { useNavigate, useRouter } from '@tanstack/react-router'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { isStaleAssetError } from '@/lib/stale-asset-recovery'
import { cn } from '@/lib/utils'

const STALE_ASSET_RECOVERY_KEY = 'tokenleilor:stale-asset-recovery'
const STALE_ASSET_RECOVERY_WINDOW_MS = 30_000

type GeneralErrorProps = React.HTMLAttributes<HTMLDivElement> & {
  minimal?: boolean
  error?: unknown
}

function getHttpStatus(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null) return undefined
  const response = (error as Record<string, unknown>).response
  if (typeof response !== 'object' || response === null) return undefined
  const status = (response as Record<string, unknown>).status
  return typeof status === 'number' ? status : undefined
}

export function GeneralError({
  className,
  minimal = false,
  error,
}: GeneralErrorProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { history } = useRouter()
  const status = getHttpStatus(error)
  const isStaleAsset = isStaleAssetError(error)
  const isRateLimited = status === 429

  useEffect(() => {
    if (!isStaleAsset) return

    try {
      const now = Date.now()
      const href = window.location.href
      const previous = JSON.parse(
        window.sessionStorage.getItem(STALE_ASSET_RECOVERY_KEY) || 'null'
      ) as { href?: string; attemptedAt?: number } | null
      const attemptedRecently =
        previous?.href === href &&
        typeof previous.attemptedAt === 'number' &&
        now - previous.attemptedAt < STALE_ASSET_RECOVERY_WINDOW_MS

      if (attemptedRecently) return

      window.sessionStorage.setItem(
        STALE_ASSET_RECOVERY_KEY,
        JSON.stringify({ href, attemptedAt: now })
      )
      window.location.reload()
    } catch {
      // Avoid a reload loop when session storage is unavailable.
    }
  }, [isStaleAsset])

  let title = `${t('Oops! Something went wrong')} ${`:')`}`
  let description = t('Please try again later.')
  if (isStaleAsset) {
    title = t('tokenleilor.error.updateTitle')
    description = t('tokenleilor.error.updateDescription')
  } else if (isRateLimited) {
    title = t('Too many requests')
    description = t('Please wait a moment before trying again.')
  }

  return (
    <div className={cn('h-svh w-full', className)}>
      <div className='m-auto flex h-full w-full flex-col items-center justify-center gap-2'>
        {!minimal && (
          <h1 className='text-[7rem] leading-tight font-bold'>
            {isStaleAsset ? 503 : (status ?? 500)}
          </h1>
        )}
        <span className='font-medium'>{title}</span>
        <p className='text-muted-foreground text-center'>
          {t('We apologize for the inconvenience.')} <br /> {description}
        </p>
        {!minimal && !isStaleAsset && (
          <p className='text-muted-foreground text-center text-sm'>
            {t('tokenleilor.error.supportHint')}
          </p>
        )}
        {!minimal && (
          <div className='mt-6 flex flex-wrap justify-center gap-4'>
            <Button variant='outline' onClick={() => history.go(-1)}>
              {t('Go Back')}
            </Button>
            {isStaleAsset && (
              <Button
                variant='outline'
                onClick={() => window.location.reload()}
              >
                {t('Refresh')}
              </Button>
            )}
            <Button onClick={() => navigate({ to: '/' })}>
              {t('Back to Home')}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
