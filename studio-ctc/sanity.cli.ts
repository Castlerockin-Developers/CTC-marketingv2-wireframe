import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'tclremib',
    dataset: 'production'
  },
  studioHost: 'crackthecampus',
  deployment: {
    appId: 'dwbzymd9frpmsv74g07q9h0v',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
})
