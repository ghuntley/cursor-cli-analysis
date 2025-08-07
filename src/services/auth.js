/**
 * Authentication Service
 * Handles user authentication, API key management, and session state
 */

import { randomBytes } from "crypto";

/**
 * Authentication configuration
 */
const AUTH_CONFIG = {
  cursorUrl: "https://cursor.com",
  apiBaseUrl: "https://api2.cursor.sh",
  pollMaxAttempts: 150,
  maxConsecutiveErrors: 3,
  baseDelayMs: 1000,
  maxDelayMs: 10000,
  backoffFactor: 1.2
};

/**
 * Generates a secure verifier for OAuth flow
 */
function generateVerifier() {
  return randomBytes(32).toString("base64url");
}

/**
 * Creates a UUID for the authentication session
 */
function generateUUID() {
  return crypto.randomUUID();
}

/**
 * Generates OAuth login parameters
 */
function generateLoginParams() {
  const uuid = generateUUID();
  const verifier = generateVerifier();
  const loginUrl = `${AUTH_CONFIG.cursorUrl}/loginDeepControl?uuid=${uuid}&verifier=${verifier}`;
  
  return {
    uuid,
    verifier,
    loginUrl
  };
}

/**
 * Authentication result handler
 */
class AuthResult {
  constructor(accessToken = null, refreshToken = null, error = null) {
    this.accessToken = accessToken;
    this.refreshToken = refreshToken;
    this.error = error;
    this.isValid = !!(accessToken && refreshToken);
  }

  static success(accessToken, refreshToken) {
    return new AuthResult(accessToken, refreshToken);
  }

  static failure(error) {
    return new AuthResult(null, null, error);
  }
}

/**
 * Main authentication service class
 */
class AuthenticationService {
  constructor(credentialManager) {
    this.credentialManager = credentialManager;
    this.currentSession = null;
  }

  /**
   * Initiates the login flow
   */
  startLogin() {
    const loginParams = generateLoginParams();
    this.currentSession = {
      uuid: loginParams.uuid,
      verifier: loginParams.verifier,
      startTime: Date.now()
    };

    return {
      metadata: {
        uuid: loginParams.uuid,
        verifier: loginParams.verifier
      },
      loginUrl: loginParams.loginUrl
    };
  }

  /**
   * Authenticates using an API key
   */
  async loginWithApiKey(apiKey, options = {}) {
    const endpoint = options.endpoint || AUTH_CONFIG.apiBaseUrl;
    
    try {
      const response = await fetch(`${endpoint}/auth/exchange_user_api_key`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({})
      });

      if (!response.ok) {
        return AuthResult.failure(`API key authentication failed: ${response.status}`);
      }

      const data = await response.json();
      
      if (data?.accessToken && data?.refreshToken) {
        return AuthResult.success(data.accessToken, data.refreshToken);
      }

      return AuthResult.failure("Invalid API key response format");
    } catch (error) {
      return AuthResult.failure(`API key authentication error: ${error.message}`);
    }
  }

  /**
   * Waits for OAuth authentication completion
   */
  async waitForLoginResult(metadata) {
    const { uuid, verifier } = metadata;
    let consecutiveErrors = 0;

    for (let attempt = 0; attempt < AUTH_CONFIG.pollMaxAttempts; attempt++) {
      try {
        const pollUrl = `${AUTH_CONFIG.apiBaseUrl}/auth/poll?uuid=${uuid}&verifier=${verifier}`;
        const response = await fetch(pollUrl, {
          headers: {
            "Content-Type": "application/json"
          }
        });

        if (response.status === 404) {
          // Authentication not ready yet
          consecutiveErrors = 0;
          await this.delay(this.calculateBackoffDelay(attempt));
          continue;
        }

        if (!response.ok) {
          consecutiveErrors++;
          if (consecutiveErrors >= AUTH_CONFIG.maxConsecutiveErrors) {
            return AuthResult.failure("Too many authentication errors");
          }
          await this.delay(this.calculateBackoffDelay(attempt));
          continue;
        }

        consecutiveErrors = 0;
        const data = await response.json();
        
        if (data?.accessToken && data?.refreshToken) {
          return AuthResult.success(data.accessToken, data.refreshToken);
        }

        return AuthResult.failure("Invalid authentication response");
      } catch (error) {
        consecutiveErrors++;
        if (consecutiveErrors >= AUTH_CONFIG.maxConsecutiveErrors) {
          return AuthResult.failure(`Authentication polling failed: ${error.message}`);
        }
        await this.delay(this.calculateBackoffDelay(attempt));
      }
    }

    return AuthResult.failure("Authentication timeout");
  }

  /**
   * Performs complete login flow with URL opening
   */
  async login(urlOpener) {
    const { metadata, loginUrl } = this.startLogin();
    
    try {
      await urlOpener.openUrl(loginUrl);
      return await this.waitForLoginResult(metadata);
    } catch (error) {
      return AuthResult.failure(`Login flow failed: ${error.message}`);
    }
  }

  /**
   * Checks if user is currently authenticated
   */
  async isAuthenticated() {
    try {
      const accessToken = await this.credentialManager.getAccessToken();
      return !!accessToken;
    } catch (error) {
      return false;
    }
  }

  /**
   * Gets current access token
   */
  async getAccessToken() {
    return await this.credentialManager.getAccessToken();
  }

  /**
   * Sets authentication credentials
   */
  async setAuthentication(accessToken, refreshToken, apiKey = null) {
    await this.credentialManager.setAuthentication(accessToken, refreshToken, apiKey);
  }

  /**
   * Clears authentication credentials
   */
  async logout() {
    await this.credentialManager.clearAuthentication();
    this.currentSession = null;
  }

  /**
   * Validates authentication with API key
   */
  async validateApiKey(apiKey, endpoint) {
    const result = await this.loginWithApiKey(apiKey, { endpoint });
    return result.isValid;
  }

  /**
   * Calculates exponential backoff delay
   */
  calculateBackoffDelay(attempt) {
    const delay = Math.min(
      Math.pow(AUTH_CONFIG.backoffFactor, attempt) * AUTH_CONFIG.baseDelayMs,
      AUTH_CONFIG.maxDelayMs
    );
    return delay;
  }

  /**
   * Helper method for delays
   */
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Gets authentication status and source
   */
  async getAuthenticationStatus(options = {}) {
    const { apiKey } = options;
    const envApiKey = process.env.CURSOR_API_KEY;
    const usingApiKeyFromEnv = !apiKey && !!envApiKey;
    
    const keyToUse = apiKey || envApiKey;
    
    if (!keyToUse) {
      return {
        isAuthenticated: false,
        usingApiKeyFromEnv: false,
        source: "none"
      };
    }

    const authResult = await this.loginWithApiKey(keyToUse, options);
    
    if (authResult.isValid) {
      await this.setAuthentication(authResult.accessToken, authResult.refreshToken, keyToUse);
      return {
        isAuthenticated: true,
        usingApiKeyFromEnv,
        source: usingApiKeyFromEnv ? "env" : (apiKey ? "flag" : "login")
      };
    }

    return {
      isAuthenticated: false,
      usingApiKeyFromEnv,
      source: "invalid"
    };
  }
}

/**
 * Credential manager interface
 */
class CredentialManager {
  constructor() {
    this.credentials = {
      accessToken: null,
      refreshToken: null,
      apiKey: null
    };
  }

  async getAccessToken() {
    return this.credentials.accessToken;
  }

  async getRefreshToken() {
    return this.credentials.refreshToken;
  }

  async getApiKey() {
    return this.credentials.apiKey;
  }

  async setAuthentication(accessToken, refreshToken, apiKey = null) {
    this.credentials = {
      accessToken,
      refreshToken,
      apiKey
    };
  }

  async clearAuthentication() {
    this.credentials = {
      accessToken: null,
      refreshToken: null,
      apiKey: null
    };
  }

  async hasValidCredentials() {
    return !!(this.credentials.accessToken && this.credentials.refreshToken);
  }
}

/**
 * Creates an authentication service with the given credential manager
 */
export function createAuthService(credentialManager) {
  return new AuthenticationService(credentialManager);
}

/**
 * Creates a basic credential manager
 */
export function createCredentialManager() {
  return new CredentialManager();
}

/**
 * Authenticates using environment variables or provided API key
 */
export async function authenticateWithApiKey(credentialManager, options = {}) {
  const authService = createAuthService(credentialManager);
  return await authService.getAuthenticationStatus(options);
}

/**
 * Checks if the current session is authenticated
 */
export async function isAuthenticated(credentialManager) {
  const authService = createAuthService(credentialManager);
  return await authService.isAuthenticated();
}

/**
 * Performs logout operation
 */
export async function logout(credentialManager) {
  const authService = createAuthService(credentialManager);
  await authService.logout();
}

// Export the main classes
export { AuthenticationService, CredentialManager, AuthResult };
