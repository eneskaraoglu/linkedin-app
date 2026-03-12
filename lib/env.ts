function readEnv(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

export const env = {
  appBaseUrl: readEnv("APP_BASE_URL"),
  linkedinClientId: readEnv("LINKEDIN_CLIENT_ID"),
  linkedinClientSecret: readEnv("LINKEDIN_CLIENT_SECRET"),
  linkedinRedirectUri: readEnv("LINKEDIN_REDIRECT_URI"),
  linkedinScope: process.env.LINKEDIN_SCOPE ?? "openid profile email w_member_social"
};
