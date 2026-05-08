import * as SecureStore from 'expo-secure-store';

const AUTH_TOKEN_KEY = 'TRUSTDRIVE_AUTH_TOKEN';
const USER_DATA_KEY = 'TRUSTDRIVE_USER_DATA';

export const SecurityService = {
  /**
   * Saves the authentication token securely.
   */
  async saveAuthToken(token: string) {
    try {
      await SecureStore.setItemAsync(AUTH_TOKEN_KEY, token, {
        keychainAccessible: SecureStore.WHEN_UNLOCKED,
      });
      return true;
    } catch (error) {
      console.error('SecureStore Error (Save):', error);
      return false;
    }
  },

  /**
   * Retrieves the authentication token.
   */
  async getAuthToken() {
    try {
      return await SecureStore.getItemAsync(AUTH_TOKEN_KEY);
    } catch (error) {
      console.error('SecureStore Error (Get):', error);
      return null;
    }
  },

  /**
   * Removes all sensitive data (Logout).
   */
  async clearSensitiveData() {
    try {
      await SecureStore.deleteItemAsync(AUTH_TOKEN_KEY);
      await SecureStore.deleteItemAsync(USER_DATA_KEY);
      return true;
    } catch (error) {
      console.error('SecureStore Error (Delete):', error);
      return false;
    }
  },

  /**
   * Saves user preferences with a requirement for biometric unlock.
   */
  async saveSecurePreference(key: string, value: string) {
    try {
      await SecureStore.setItemAsync(key, value, {
        requireAuthentication: true,
      });
      return true;
    } catch (error) {
      console.error('SecureStore Auth Error:', error);
      return false;
    }
  }
};
