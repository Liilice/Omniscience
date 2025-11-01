import {
  API_LOCAL_NEST,
  API_PROD_NEST,
  API_LOCAL_NEO,
  API_PROD_NEO,
  ENVIRONMENT,
} from '@env';

type Environment = 'DEV' | 'PRODUCTION';

const config: Record<Environment, { urlNest: string; urlNeo: string }> = {
  DEV: {
    urlNest: API_LOCAL_NEST,
    urlNeo: API_LOCAL_NEO,
  },
  PRODUCTION: {
    urlNest: API_PROD_NEST,
    urlNeo: API_PROD_NEO,
  },
};

export const getApiPath = () => {
  const env = (ENVIRONMENT as Environment);
  return config[env];
};
