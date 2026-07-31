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
import { Link } from '@tanstack/react-router'
import { Blocks, KeyRound, ShieldCheck, SlidersHorizontal } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { PublicLayout } from '@/components/layout'
import { PageTransition } from '@/components/page-transition'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const PRINCIPLES = [
  {
    icon: Blocks,
    title: 'tokenleilor.about.unifiedTitle',
    description: 'tokenleilor.about.unifiedDescription',
  },
  {
    icon: SlidersHorizontal,
    title: 'tokenleilor.about.controlTitle',
    description: 'tokenleilor.about.controlDescription',
  },
  {
    icon: ShieldCheck,
    title: 'tokenleilor.about.securityTitle',
    description: 'tokenleilor.about.securityDescription',
  },
] as const

export function About() {
  const { t } = useTranslation()

  return (
    <PublicLayout showMainContainer={false}>
      <PageTransition className='relative mx-auto w-full max-w-6xl px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:px-8'>
        <div
          aria-hidden
          className='pointer-events-none absolute top-8 left-1/2 -z-10 h-72 w-[min(90vw,52rem)] -translate-x-1/2 rounded-full bg-blue-500/15 blur-3xl dark:bg-blue-500/10'
        />

        <header className='mx-auto max-w-3xl text-center'>
          <span className='tokenleilor-eyebrow text-primary inline-flex min-h-8 items-center rounded-full border px-3 text-xs font-semibold tracking-[0.14em] uppercase'>
            {t('tokenleilor.about.eyebrow')}
          </span>
          <h1 className='mt-6 text-4xl leading-tight font-bold tracking-tight sm:text-5xl'>
            {t('tokenleilor.about.title')}
          </h1>
          <p className='text-muted-foreground mx-auto mt-5 max-w-2xl text-base leading-7 sm:text-lg'>
            {t('tokenleilor.about.intro')}
          </p>
        </header>

        <section
          aria-labelledby='about-principles'
          className='mt-14 grid gap-5 md:grid-cols-3'
        >
          <h2 id='about-principles' className='sr-only'>
            {t('tokenleilor.about.principlesTitle')}
          </h2>
          {PRINCIPLES.map((principle) => {
            const Icon = principle.icon
            return (
              <Card key={principle.title} className='rounded-3xl py-6'>
                <CardHeader className='gap-4 px-6'>
                  <div className='bg-primary/10 text-primary flex size-11 items-center justify-center rounded-2xl border border-blue-500/15'>
                    <Icon aria-hidden className='size-5' />
                  </div>
                  <CardTitle className='text-lg'>
                    {t(principle.title)}
                  </CardTitle>
                  <CardDescription className='text-sm leading-6'>
                    {t(principle.description)}
                  </CardDescription>
                </CardHeader>
              </Card>
            )
          })}
        </section>

        <section className='mt-6 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]'>
          <Card className='rounded-3xl py-7'>
            <CardHeader className='px-6 sm:px-8'>
              <CardTitle className='text-2xl'>
                {t('tokenleilor.about.serviceTitle')}
              </CardTitle>
              <CardDescription className='max-w-2xl text-base leading-7'>
                {t('tokenleilor.about.serviceDescription')}
              </CardDescription>
            </CardHeader>
            <CardContent className='px-6 sm:px-8'>
              <ul className='grid gap-3 text-sm leading-6 sm:grid-cols-2'>
                {[
                  'tokenleilor.about.serviceModels',
                  'tokenleilor.about.serviceKeys',
                  'tokenleilor.about.serviceUsage',
                  'tokenleilor.about.serviceCompatibility',
                ].map((key) => (
                  <li
                    key={key}
                    className='bg-muted/35 flex min-h-12 items-center rounded-2xl border border-white/10 px-4'
                  >
                    <span className='bg-primary mr-3 size-1.5 shrink-0 rounded-full' />
                    {t(key)}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className='rounded-3xl py-7'>
            <CardHeader className='px-6'>
              <div className='bg-primary/10 text-primary flex size-11 items-center justify-center rounded-2xl border border-blue-500/15'>
                <KeyRound aria-hidden className='size-5' />
              </div>
              <CardTitle className='mt-2 text-xl'>
                {t('tokenleilor.about.startTitle')}
              </CardTitle>
              <CardDescription className='text-sm leading-6'>
                {t('tokenleilor.about.startDescription')}
              </CardDescription>
            </CardHeader>
            <CardContent className='flex flex-wrap gap-3 px-6'>
              <Button className='min-h-11' render={<Link to='/sign-up' />}>
                {t('Sign up')}
              </Button>
              <Button
                variant='outline'
                className='min-h-11'
                render={<Link to='/docs' />}
              >
                {t('Docs')}
              </Button>
            </CardContent>
          </Card>
        </section>

        <aside className='text-muted-foreground mx-auto mt-10 max-w-4xl border-t pt-6 text-center text-xs leading-5'>
          {t('tokenleilor.about.openSourcePrefix')}{' '}
          <a
            href='https://github.com/QuantumNous/new-api'
            target='_blank'
            rel='noopener noreferrer'
            className='text-foreground underline decoration-blue-500/40 underline-offset-4 hover:decoration-blue-500'
          >
            New API
          </a>
          {t('tokenleilor.about.openSourceSuffix')}{' '}
          <a
            href='https://github.com/QuantumNous/new-api/blob/main/LICENSE'
            target='_blank'
            rel='noopener noreferrer'
            className='text-foreground underline decoration-blue-500/40 underline-offset-4 hover:decoration-blue-500'
          >
            AGPLv3
          </a>
          .
        </aside>
      </PageTransition>
    </PublicLayout>
  )
}
