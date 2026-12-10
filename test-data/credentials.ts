function requireEnvironmentVariable(name: string): string {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(
      `Missing required environment variable "${name}". Copy .env.example to .env and set all required values.`,
    );
  }

  return value;
}

export function getValidCredentials(): Readonly<{
  username: string;
  password: string;
}> {
  return {
    username: requireEnvironmentVariable("SAUCE_USERNAME"),
    password: requireEnvironmentVariable("SAUCE_PASSWORD"),
  };
}

export function getInvalidCredentials(): Readonly<{
  username: string;
  password: string;
}> {
  return {
    username: requireEnvironmentVariable("SAUCE_USERNAME"),
    password: requireEnvironmentVariable("SAUCE_INVALID_PASSWORD"),
  };
}
