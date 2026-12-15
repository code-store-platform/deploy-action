/**
 * A Deployer API URL. With `mxId` the call targets that Micro Experience; without it, Arc
 * sends it to the Default experience (the action's behaviour before `mx-id` existed).
 * @argument {Object} runContext - `apiHostname` and the optional `mxId`.
 * @argument {string} path - The path after `/deployments/fusion`, e.g. `/services`.
 * @argument {Object} [params] - Query parameters; empty values are left out.
 * @returns {string}
 */
const deployerUrl = ({ apiHostname, mxId }, path, params = {}) => {
  const url = new URL(`https://${apiHostname}/deployments/fusion${path}`)
  for (const [key, value] of Object.entries({ ...params, mxId })) {
    if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, value)
  }
  return url.toString()
}

module.exports = { deployerUrl }
