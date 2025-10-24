const core = require('@actions/core');
const axios = require('axios');

async function run() {
  try {
    // Get inputs from the action
    const buildDisplayName = core.getInput('buildDisplayName');
    const tenantId = core.getInput('tenantId');
    const appName = core.getInput('appName');
    const envId = core.getInput('envId');
    const envName = core.getInput('envName');
    const startTime = core.getInput('start_time');
    const endTime = core.getInput('end_time');
    const endpoint = core.getInput('endpoint');
    const token = core.getInput('token');
    const actor = process.env.GITHUB_ACTOR; // GitHub actor (user who triggered the workflow)

    // Construct the payload
    const payload = {
      version_name: buildDisplayName,
      version_id_external: buildDisplayName,
      type: "Github",
      tenant_id: tenantId,
      application: { name: appName },
      environment_id: envId,
      environment_name: envName,
      description: `${appName} ${envName} Deployment`,
      by_user: actor,
      result: "true",
      start_time: parseInt(startTime, 10),
      end_time: parseInt(endTime, 10),
    };

    // Log the payload for debugging
    core.info(`Payload: ${JSON.stringify(payload, null, 2)}`);

    // Send the request
    const response = await axios.post(endpoint, payload, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    // Log the response
    core.info(`Response: ${response.status} - ${response.statusText}`);
  } catch (error) {
    // Handle errors
    core.setFailed(`Action failed with error: ${error.message}`);
  }
}

run();