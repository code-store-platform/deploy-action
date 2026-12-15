const { deployerUrl } = require('../deployer-url.cjs')

const promoteNewVersion = async (runContext) => {
  const { core, client, newestVersion: versionToPromote } = runContext
  try {
    if (!versionToPromote) {
      core.setFailed('Unable to detect the new version')
    }

    const url = deployerUrl(runContext, `/services/${versionToPromote}/promote`)
    return await client.post(url)
  } catch (err) {
    core.setFailed(err.message)
  }
}

module.exports = { promoteNewVersion }
