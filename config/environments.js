const environments = {
  dev: {
    baseUrl: 'https://restful-booker.herokuapp.com',
    isPublicInstance: true,
  },
  local: {
    baseUrl: 'http://localhost:3001',
    isPublicInstance: false,
  },
  staging: {
    baseUrl: __ENV.BASE_URL,
    isPublicInstance: false,
  },
};

const name = __ENV.ENVIRONMENT || 'dev';
const selected = environments[name];

if (!selected) {
  throw new Error(
    `Unknown ENVIRONMENT "${name}". Expected one of: ${Object.keys(environments).join(', ')}`
  );
}

export const environment = {
  name,
  ...selected,
  baseUrl: __ENV.BASE_URL || selected.baseUrl,
};

if (!environment.baseUrl) {
  throw new Error(`BASE_URL must be set for the "${name}" environment`);
}

// The documented demo credentials of the public Restful Booker instance.
// Override them for any other environment.
export const credentials = {
  username: __ENV.ADMIN_USERNAME || 'admin',
  password: __ENV.ADMIN_PASSWORD || 'password123',
};
