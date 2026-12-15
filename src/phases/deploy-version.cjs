const { deployerUrl } = require('../deployer-url.cjs')

const deployLatestVersion = async (runContext) => {
  const { core, client, bundleName, pagebuilderVersion } = runContext
  try {
    const url = deployerUrl(runContext, '/services', {
      bundle: bundleName,
      version: pagebuilderVersion ?? 'latest',
    })
    return await client.post(url)
  } catch (err) {
    core.setFailed(err.message)
  }
}

module.exports = { deployLatestVersion }
