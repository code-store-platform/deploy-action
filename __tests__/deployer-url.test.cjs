const { describe, expect, test } = require('@jest/globals')
const { deployerUrl } = require('../src/deployer-url.cjs')

const apiHostname = 'api.sandbox.arctesting2.arcpublishing.com'

describe('deployer-url', () => {
  test('targets the Default experience without an mxId', () => {
    expect(deployerUrl({ apiHostname }, '/services')).toBe(
      'https://api.sandbox.arctesting2.arcpublishing.com/deployments/fusion/services',
    )
  })

  test('adds the mxId to every call', () => {
    const runContext = { apiHostname, mxId: '22f7e878' }
    expect(deployerUrl(runContext, '/bundles')).toBe(
      'https://api.sandbox.arctesting2.arcpublishing.com/deployments/fusion/bundles?mxId=22f7e878',
    )
    expect(deployerUrl(runContext, '/services/12/promote')).toBe(
      'https://api.sandbox.arctesting2.arcpublishing.com/deployments/fusion/services/12/promote?mxId=22f7e878',
    )
  })

  test('keeps the other query parameters, encoded', () => {
    const url = new URL(
      deployerUrl({ apiHostname, mxId: '22f7e878' }, '/services', { bundle: 'fi bundle-1', version: '7.2.1' }),
    )
    expect(url.searchParams.get('bundle')).toBe('fi bundle-1')
    expect(url.searchParams.get('version')).toBe('7.2.1')
    expect(url.searchParams.get('mxId')).toBe('22f7e878')
  })
})
