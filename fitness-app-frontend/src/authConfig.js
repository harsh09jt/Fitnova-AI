export const authConfig = {
  clientId: 'oauth2-pkce-client',
  authorizationEndpoint: 'http://localhost:8181/realms/fitness-Oauth2/protocol/openid-connect/auth',
  tokenEndpoint: 'http://localhost:8181/realms/fitness-Oauth2/protocol/openid-connect/token',
  redirectUri: 'http://localhost:5174/',
  scope: 'openid profile email offline_access',
  
  // FIX: यहाँ से event.logIn() हटा दिया, अब ये बिना क्रैश किए पेज को रिफ्रेश कर देगा
  onRefreshTokenExpire: () => {
    window.location.reload();
  },
};