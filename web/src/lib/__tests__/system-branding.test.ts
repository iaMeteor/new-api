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
import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { localizeSystemName } from '../system-branding'

describe('localized system branding', () => {
  test('uses the locale translation when the configured brand has one', () => {
    const translated = localizeSystemName('tokenleilor', (key, options) =>
      key === 'tokenleilor' ? '词元来咯' : options.defaultValue
    )

    assert.equal(translated, '词元来咯')
  })

  test('preserves arbitrary configured system names without a translation', () => {
    const translated = localizeSystemName(
      'Customer Gateway',
      (_key, options) => options.defaultValue
    )

    assert.equal(translated, 'Customer Gateway')
  })
})
