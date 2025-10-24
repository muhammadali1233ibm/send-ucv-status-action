# Send UCV Status Action

![Repository Logo](assets/logo.png)

This GitHub Action sends User Code Validation (UCV) status to a specified API endpoint.

## Features

- Sends deployment status with detailed metadata
- Supports custom environments and applications
- Easy integration with GitHub workflows

## Inputs

| Name              | Description                                                                 | Required |
|-------------------|-----------------------------------------------------------------------------|----------|
| `buildDisplayName`| The display name of the build (used for version_name and version_id_external). | Yes      |
| `tenantId`        | The tenant ID associated with the deployment.                               | Yes      |
| `appName`         | The name of the application being deployed.                                | Yes      |
| `envId`           | The environment ID where the deployment is happening.                      | Yes      |
| `envName`         | The environment name where the deployment is happening.                    | Yes      |
| `start_time`      | The start time of the deployment (in epoch format).                        | Yes      |
| `end_time`        | The end time of the deployment (in epoch format).                          | Yes      |
| `endpoint`        | The API endpoint to send the payload to.                                   | Yes      |
| `token`           | The authorization token for the API.                                       | Yes      |

## Example Usage

```yaml
name: Deploy Application

on:
  push:
    branches:
      - main

jobs:
  ucv:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Run UCV Action
        uses: your-username/send-ucv-status-action@v1.0.0
        with:
          buildDisplayName: "Build-12345"
          tenantId: "tenant-001"
          appName: "MyApp"
          envId: "env-001"
          envName: "Production"
          start_time: "1697040000"
          end_time: "1697043600"
          endpoint: "https://example.com/api/ucv"
          token: "your-api-token"