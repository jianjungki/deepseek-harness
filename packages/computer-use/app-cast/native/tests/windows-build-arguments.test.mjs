import assert from 'node:assert/strict'
import { test } from 'node:test'
import { windowsBuildArguments } from '../windows-build-arguments.mjs'

test('MSVC silences the LibreOffice SDK experimental coroutine deprecation', () => {
  const compilerArguments = windowsBuildArguments({ header: 'sdk.h', source: 'Main.cpp',
    object: 'Main.obj', output: 'helper.exe', library: 'frame-forwarding.lib' })
  assert.ok(compilerArguments.includes('/D_SILENCE_EXPERIMENTAL_COROUTINE_DEPRECATION_WARNINGS'))
  assert.ok(compilerArguments.includes('/std:c++17'))
})
