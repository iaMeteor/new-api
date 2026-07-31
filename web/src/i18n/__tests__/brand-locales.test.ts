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

import { resources } from '../config'
import {
  convertDetectedLanguage,
  INTERFACE_LANGUAGE_OPTIONS,
  isSimplifiedChineseLocale,
  toIntlLocale,
} from '../languages'

describe('Tokenleilor locale contract', () => {
  test('preserves every existing interface language', () => {
    assert.deepEqual(
      INTERFACE_LANGUAGE_OPTIONS.map((language) => language.code),
      ['zhCN', 'en', 'fr', 'ru', 'ja', 'vi', 'zhTW']
    )
  })

  test('uses the Chinese brand name in both Chinese locale variants', () => {
    assert.equal(resources.zhCN.translation.tokenleilor, '词元来咯')
    assert.equal(resources.zhTW.translation.tokenleilor, '詞元來咯')
    assert.equal(resources.en.translation.tokenleilor, 'tokenleilor')
  })

  test('provides the approved landing copy in English and both Chinese variants', () => {
    assert.equal(
      resources.en.translation['One secure gateway for'],
      'One secure gateway for'
    )
    assert.equal(resources.en.translation['every AI model.'], 'every AI model.')
    assert.equal(
      resources.en.translation[
        'Manage models, keys, and usage in one place, so your team can connect to AI services with confidence.'
      ],
      'Manage models, keys, and usage in one place, so your team can connect to AI services with confidence.'
    )
    assert.equal(
      resources.zhCN.translation['One secure gateway for'],
      '统一、安全、可靠的'
    )
    assert.equal(
      resources.zhCN.translation['every AI model.'],
      'AI 模型访问平台'
    )
    assert.equal(
      resources.zhCN.translation[
        'Manage models, keys, and usage in one place, so your team can connect to AI services with confidence.'
      ],
      '集中管理模型、密钥与用量，让团队更轻松地连接 AI 服务。'
    )
    assert.equal(
      resources.zhTW.translation['One secure gateway for'],
      '統一、安全、可靠的'
    )
    assert.equal(
      resources.zhTW.translation['every AI model.'],
      'AI 模型存取平台'
    )
    assert.equal(
      resources.zhTW.translation[
        'Manage models, keys, and usage in one place, so your team can connect to AI services with confidence.'
      ],
      '集中管理模型、金鑰與用量，讓團隊更輕鬆地連接 AI 服務。'
    )
  })

  test('defaults browser Simplified Chinese to Traditional without overriding a saved choice', () => {
    assert.equal(convertDetectedLanguage('zh-CN'), 'zhTW')
    assert.equal(convertDetectedLanguage('zh-Hans'), 'zhTW')
    assert.equal(convertDetectedLanguage('zh'), 'zhTW')
    assert.equal(convertDetectedLanguage('zhCN'), 'zhCN')
    assert.equal(convertDetectedLanguage('zhTW'), 'zhTW')
  })

  test('publishes standards-based HTML language tags', () => {
    assert.equal(toIntlLocale('zhCN'), 'zh-CN')
    assert.equal(toIntlLocale('zhTW'), 'zh-TW')
    assert.equal(toIntlLocale('en'), 'en')
  })

  test('shows the mainland China notice only for an explicitly selected Simplified Chinese interface', () => {
    assert.equal(isSimplifiedChineseLocale('zhCN'), true)
    assert.equal(isSimplifiedChineseLocale('zhTW'), false)
    assert.equal(isSimplifiedChineseLocale('en'), false)
    assert.equal(
      resources.zhCN.translation['footer.mainlandChinaAccessNotice'],
      '本网站不对中国内地用户开放'
    )
  })

  test('provides first-party documentation and about copy in English and both Chinese variants', () => {
    assert.equal(
      resources.en.translation['tokenleilor.docs.title'],
      'Connect to tokenleilor'
    )
    assert.equal(
      resources.zhCN.translation['tokenleilor.docs.title'],
      '接入词元来咯'
    )
    assert.equal(
      resources.zhTW.translation['tokenleilor.docs.title'],
      '接入詞元來咯'
    )
    assert.equal(
      resources.en.translation['tokenleilor.about.title'],
      'A clearer way to connect with AI'
    )
    assert.equal(
      resources.zhCN.translation['tokenleilor.about.title'],
      '更清晰地连接 AI'
    )
    assert.equal(
      resources.zhTW.translation['tokenleilor.about.title'],
      '更清晰地連接 AI'
    )
  })
})
