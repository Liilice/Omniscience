import {getApiPath} from '../constants/apiConstant';

type ApiPingResult =
  | {ok: true; status: number; body: unknown}
  | {ok: false; status: number; error: string};

const getStatus = async (apiPath: string): Promise<ApiPingResult> => {
  try {
    const res = await fetch(`${apiPath}`);
    const ct = res.headers.get('content-type') ?? '';
    const body = ct.includes('application/json')
      ? await res.json()
      : await res.text();
    if (body.status === 'unhealthy') {
      return {
        ok: false,
        status: res.status,
        error: typeof body === 'string' ? body : JSON.stringify(body),
      };
    }
    return {ok: true, status: res.status, body};
  } catch (e: any) {
    return {ok: false, status: 0, error: e?.message ?? 'Network error'};
  }
};

export const useApi = () => {
  const isConnectNestApi = async (): Promise<ApiPingResult> => {
    return getStatus(getApiPath().urlNest);
  };

  const isConnectNeoApi = async (): Promise<ApiPingResult> => {
    return getStatus(`${getApiPath().urlNeo}/db-health`);
  };

  return {isConnectNeoApi, isConnectNestApi};
};
