import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { validateDesktopUnsignedPackagingSource, validateDesktopUnsignedReleaseTag } from './desktop-unsigned-release-selection.mjs'

describe('Desktop unsigned release selection', () => {
  it('accepts the conditional Windows ZIP target in the current builder config', () => {
    const source = readFileSync(new URL('../apps/desktop/scripts/electron-builder-config.mjs', import.meta.url), 'utf8')
    expect(() => validateDesktopUnsignedPackagingSource(source)).not.toThrow()
  })

  it('accepts the selected product version and dated test builds', () => {
    expect(validateDesktopUnsignedReleaseTag('desktop-unsigned-v0.3.0-rc.3', '0.3.0-rc.3')).toBe('0.3.0-rc.3')
    expect(validateDesktopUnsignedReleaseTag('desktop-unsigned-v0.3.0-rc.3.20261217.1', '0.3.0-rc.3'))
      .toBe('0.3.0-rc.3.20261217.1')
  })

  it('rejects packaging sources without Windows ZIP output', () => {
    expect(() => validateDesktopUnsignedPackagingSource("target: ['nsis']"))
      .toThrow('Selected Desktop source does not include the Windows ZIP target')
  })
})
