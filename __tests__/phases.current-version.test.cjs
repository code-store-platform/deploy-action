const fs = require('node:fs/promises')
const { describe, expect, test } = require('@jest/globals')
const core = require('@actions/core')

const { getCurrentVersions } = require('../src/phases/current-versions')

const client = {
  get: async () => {
    return Promise.resolve({
      readBody: async () => {
        return fs.readFile('./__tests__/sample-data/versions.json', 'utf-8')
      },
    })
  },
}

describe('current-version.js', () => {
  test('should return the current version', async () => {
    const runContext = {
      client,
      core,
      apiHostname: 'api.sandbox.arctesting2.arcpublishing.com',
    }
    const response = await getCurrentVersions(runContext)
    expect(response).toMatchSnapshot()
    expect(response).toHaveLength(2)
    expect(parseInt(response[1])).toBeGreaterThan(parseInt(response[0]))
  })

  test('should ask the Micro Experience for its versions', async () => {
    const urls = []
    const runContext = {
      client: { get: async (url) => urls.push(url) && client.get(url) },
      core,
      apiHostname: 'api.sandbox.arctesting2.arcpublishing.com',
      mxId: '22f7e878',
    }
    await getCurrentVersions(runContext)
    expect(urls).toHaveLength(2)
    for (const url of urls) expect(new URL(url).searchParams.get('mxId')).toBe('22f7e878')
  })
})
