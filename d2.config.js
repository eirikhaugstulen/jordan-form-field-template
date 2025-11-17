/** @type {import('@dhis2/cli-app-scripts').D2Config} */
const config = {
    type: 'app',
    pluginType: 'DASHBOARD',
    customAuthorities: ['F_FETCH_MOI_INTEGRATION_DATA'],

    entryPoints: {
        app: './src/App.tsx',
        plugin: './src/Plugin.tsx',
    },
}

module.exports = config
