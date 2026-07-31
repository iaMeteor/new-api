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
import {
  Braces,
  KeyRound,
  ListTree,
  MessageSquareText,
  Send,
  ShieldCheck,
  TriangleAlert,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { PublicLayout } from '@/components/layout'
import { PageTransition } from '@/components/page-transition'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const QUICK_START_STEPS = [
  {
    icon: KeyRound,
    number: '01',
    title: 'tokenleilor.docs.accountTitle',
    description: 'tokenleilor.docs.accountDescription',
  },
  {
    icon: ShieldCheck,
    number: '02',
    title: 'tokenleilor.docs.keyTitle',
    description: 'tokenleilor.docs.keyDescription',
  },
  {
    icon: Send,
    number: '03',
    title: 'tokenleilor.docs.requestTitle',
    description: 'tokenleilor.docs.requestDescription',
  },
] as const

const ENDPOINTS = [
  {
    icon: MessageSquareText,
    path: '/v1/chat/completions',
    title: 'tokenleilor.docs.chatTitle',
    description: 'tokenleilor.docs.chatDescription',
  },
  {
    icon: Braces,
    path: '/v1/responses',
    title: 'tokenleilor.docs.responsesTitle',
    description: 'tokenleilor.docs.responsesDescription',
  },
  {
    icon: ListTree,
    path: '/v1/models',
    title: 'tokenleilor.docs.modelsTitle',
    description: 'tokenleilor.docs.modelsDescription',
  },
] as const

const REQUEST_EXAMPLE = `curl https://tokenleilor.com/v1/chat/completions \\
  -H "Authorization: Bearer $TOKENLEILOR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "YOUR_MODEL_ID",
    "messages": [
      {"role": "user", "content": "Hello"}
    ]
  }'`

export function Docs() {
  const { t } = useTranslation()

  return (
    <PublicLayout showMainContainer={false}>
      <PageTransition className='relative mx-auto w-full max-w-6xl px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:px-8'>
        <div
          aria-hidden
          className='pointer-events-none absolute top-10 right-0 -z-10 h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl dark:bg-cyan-400/10'
        />

        <header className='max-w-3xl'>
          <span className='tokenleilor-eyebrow text-primary inline-flex min-h-8 items-center rounded-full border px-3 text-xs font-semibold tracking-[0.14em] uppercase'>
            {t('tokenleilor.docs.eyebrow')}
          </span>
          <h1 className='mt-6 text-4xl leading-tight font-bold tracking-tight sm:text-5xl'>
            {t('tokenleilor.docs.title')}
          </h1>
          <p className='text-muted-foreground mt-5 max-w-2xl text-base leading-7 sm:text-lg'>
            {t('tokenleilor.docs.intro')}
          </p>
        </header>

        <section
          aria-labelledby='base-url-title'
          className='mt-10 rounded-3xl border border-blue-500/20 bg-blue-500/[0.06] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-xl sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6'
        >
          <div>
            <h2 id='base-url-title' className='font-semibold'>
              {t('tokenleilor.docs.baseUrlTitle')}
            </h2>
            <p className='text-muted-foreground mt-1 text-sm leading-6'>
              {t('tokenleilor.docs.baseUrlDescription')}
            </p>
          </div>
          <code className='bg-background/70 mt-4 block overflow-x-auto rounded-2xl border px-4 py-3 font-mono text-sm text-blue-600 sm:mt-0 dark:text-blue-300'>
            https://tokenleilor.com/v1
          </code>
        </section>

        <section aria-labelledby='quick-start-title' className='mt-14'>
          <div className='max-w-2xl'>
            <h2 id='quick-start-title' className='text-2xl font-semibold'>
              {t('tokenleilor.docs.quickStartTitle')}
            </h2>
            <p className='text-muted-foreground mt-2 text-base leading-7'>
              {t('tokenleilor.docs.quickStartDescription')}
            </p>
          </div>
          <ol className='mt-6 grid gap-5 md:grid-cols-3'>
            {QUICK_START_STEPS.map((step) => {
              const Icon = step.icon
              return (
                <li key={step.number}>
                  <Card className='h-full rounded-3xl py-6'>
                    <CardHeader className='gap-4 px-6'>
                      <div className='flex items-center justify-between'>
                        <div className='bg-primary/10 text-primary flex size-11 items-center justify-center rounded-2xl border border-blue-500/15'>
                          <Icon aria-hidden className='size-5' />
                        </div>
                        <span className='text-muted-foreground font-mono text-xs'>
                          {step.number}
                        </span>
                      </div>
                      <CardTitle className='text-lg'>{t(step.title)}</CardTitle>
                      <CardDescription className='text-sm leading-6'>
                        {t(step.description)}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </li>
              )
            })}
          </ol>
        </section>

        <section
          aria-labelledby='first-request-title'
          className='mt-14 grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-start'
        >
          <div>
            <h2 id='first-request-title' className='text-2xl font-semibold'>
              {t('tokenleilor.docs.firstRequestTitle')}
            </h2>
            <p className='text-muted-foreground mt-3 text-base leading-7'>
              {t('tokenleilor.docs.firstRequestDescription')}
            </p>
            <p className='text-muted-foreground mt-4 text-sm leading-6'>
              {t('tokenleilor.docs.modelHint')}
            </p>
            <Button
              variant='outline'
              className='mt-6 min-h-11'
              render={<Link to='/pricing' />}
            >
              {t('View Pricing')}
            </Button>
          </div>
          <div className='overflow-hidden rounded-3xl border border-blue-500/20 bg-slate-950 shadow-2xl shadow-blue-950/20'>
            <div className='flex h-11 items-center gap-1.5 border-b border-white/10 px-5'>
              <span className='size-2.5 rounded-full bg-blue-400' />
              <span className='size-2.5 rounded-full bg-cyan-400' />
              <span className='size-2.5 rounded-full bg-white/35' />
              <span className='ml-3 text-xs text-slate-400'>
                {t('tokenleilor.docs.requestExample')}
              </span>
            </div>
            <pre className='overflow-x-auto p-5 text-sm leading-6 text-slate-200'>
              <code>{REQUEST_EXAMPLE}</code>
            </pre>
          </div>
        </section>

        <section aria-labelledby='endpoints-title' className='mt-14'>
          <h2 id='endpoints-title' className='text-2xl font-semibold'>
            {t('tokenleilor.docs.endpointsTitle')}
          </h2>
          <p className='text-muted-foreground mt-2 max-w-2xl text-base leading-7'>
            {t('tokenleilor.docs.endpointsDescription')}
          </p>
          <div className='mt-6 grid gap-5 md:grid-cols-3'>
            {ENDPOINTS.map((endpoint) => {
              const Icon = endpoint.icon
              return (
                <Card key={endpoint.path} className='rounded-3xl py-6'>
                  <CardHeader className='gap-3 px-6'>
                    <Icon aria-hidden className='text-primary size-5' />
                    <code className='w-fit rounded-lg bg-blue-500/10 px-2.5 py-1 font-mono text-xs text-blue-600 dark:text-blue-300'>
                      {endpoint.path}
                    </code>
                    <CardTitle className='text-lg'>
                      {t(endpoint.title)}
                    </CardTitle>
                    <CardDescription className='text-sm leading-6'>
                      {t(endpoint.description)}
                    </CardDescription>
                  </CardHeader>
                </Card>
              )
            })}
          </div>
        </section>

        <section
          aria-labelledby='security-title'
          className='mt-14 grid gap-6 rounded-3xl border p-6 sm:p-8 lg:grid-cols-[0.75fr_1.25fr]'
        >
          <div>
            <ShieldCheck aria-hidden className='text-primary size-7' />
            <h2 id='security-title' className='mt-4 text-2xl font-semibold'>
              {t('tokenleilor.docs.securityTitle')}
            </h2>
            <p className='text-muted-foreground mt-3 text-base leading-7'>
              {t('tokenleilor.docs.securityDescription')}
            </p>
          </div>
          <ul className='grid gap-3 text-sm leading-6'>
            {[
              'tokenleilor.docs.securityServer',
              'tokenleilor.docs.securityScope',
              'tokenleilor.docs.securityRotate',
              'tokenleilor.docs.securityHttps',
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
        </section>

        <section
          aria-labelledby='errors-title'
          className='mt-6 rounded-3xl border p-6 sm:p-8'
        >
          <div className='flex items-start gap-4'>
            <div className='flex size-11 shrink-0 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-300'>
              <TriangleAlert aria-hidden className='size-5' />
            </div>
            <div>
              <h2 id='errors-title' className='text-xl font-semibold'>
                {t('tokenleilor.docs.errorsTitle')}
              </h2>
              <p className='text-muted-foreground mt-2 text-sm leading-6'>
                {t('tokenleilor.docs.errorsDescription')}
              </p>
            </div>
          </div>
          <dl className='mt-6 grid gap-3 sm:grid-cols-3'>
            {[
              ['401', 'tokenleilor.docs.error401'],
              ['429', 'tokenleilor.docs.error429'],
              ['5xx', 'tokenleilor.docs.error5xx'],
            ].map(([code, key]) => (
              <div key={code} className='bg-muted/35 rounded-2xl border p-4'>
                <dt className='font-mono text-sm font-semibold text-blue-600 dark:text-blue-300'>
                  {code}
                </dt>
                <dd className='text-muted-foreground mt-2 text-sm leading-6'>
                  {t(key)}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </PageTransition>
    </PublicLayout>
  )
}
