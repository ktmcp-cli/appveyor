import axios from 'axios';
import { loadConfig } from './config.js';

export async function listProjects() {
  const config = loadConfig();

  if (!config.apiKey) {
    throw new Error('API key not configured. Run: appveyor configure');
  }

  const url = `${config.baseUrl}/projects`;

  try {
    const response = await axios.get(url, {
      headers: {
        'Authorization': `Bearer ${config.apiKey}`,
        'Content-Type': 'application/json'
      }
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(`API Error (${error.response.status}): ${error.response.data.message || error.response.statusText}`);
    }
    throw error;
  }
}

export async function listBuilds(accountName, projectSlug) {
  const config = loadConfig();

  if (!config.apiKey) {
    throw new Error('API key not configured. Run: appveyor configure');
  }

  const account = accountName || config.accountName;
  if (!account) {
    throw new Error('Account name not configured. Run: appveyor configure --account-name YOUR_ACCOUNT');
  }

  const url = `${config.baseUrl}/projects/${account}/${projectSlug}/history`;

  try {
    const response = await axios.get(url, {
      headers: {
        'Authorization': `Bearer ${config.apiKey}`,
        'Content-Type': 'application/json'
      },
      params: {
        recordsNumber: 10
      }
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(`API Error (${error.response.status}): ${error.response.data.message || error.response.statusText}`);
    }
    throw error;
  }
}

export async function getBuild(accountName, projectSlug, buildVersion) {
  const config = loadConfig();

  if (!config.apiKey) {
    throw new Error('API key not configured. Run: appveyor configure');
  }

  const account = accountName || config.accountName;
  if (!account) {
    throw new Error('Account name not configured. Run: appveyor configure --account-name YOUR_ACCOUNT');
  }

  const url = `${config.baseUrl}/projects/${account}/${projectSlug}/build/${buildVersion}`;

  try {
    const response = await axios.get(url, {
      headers: {
        'Authorization': `Bearer ${config.apiKey}`,
        'Content-Type': 'application/json'
      }
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(`API Error (${error.response.status}): ${error.response.data.message || error.response.statusText}`);
    }
    throw error;
  }
}

export async function startBuild(accountName, projectSlug, options = {}) {
  const config = loadConfig();

  if (!config.apiKey) {
    throw new Error('API key not configured. Run: appveyor configure');
  }

  const account = accountName || config.accountName;
  if (!account) {
    throw new Error('Account name not configured. Run: appveyor configure --account-name YOUR_ACCOUNT');
  }

  const url = `${config.baseUrl}/builds`;

  try {
    const response = await axios.post(url, {
      accountName: account,
      projectSlug: projectSlug,
      branch: options.branch
    }, {
      headers: {
        'Authorization': `Bearer ${config.apiKey}`,
        'Content-Type': 'application/json'
      }
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(`API Error (${error.response.status}): ${error.response.data.message || error.response.statusText}`);
    }
    throw error;
  }
}
