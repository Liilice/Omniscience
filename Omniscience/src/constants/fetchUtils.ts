import {API_URL} from '@env';

interface FetchOptions {
  url: string;
  method?: string;
  bearer?: string | null;
  dataObject?: any;
}

export const FetchUtils = async ({
  url,
  method = 'GET',
  bearer = null,
  dataObject = null,
}: FetchOptions) => {
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (bearer) {
      headers['Authorization'] = `Bearer ${bearer}`;
    }

    const options: RequestInit = {
      method,
      headers,
    };

    if (
      (method !== 'GET' && dataObject) ||
      (method !== 'DELETE' && dataObject)
    ) {
      options.body = JSON.stringify(dataObject);
    }

    const response = await fetch(`${API_URL}/${url}`, options);
    console.log(response)
    if (!response.ok) {
      console.error(`HTTP error ${response.status}`);
      return await response.json();
    }

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return await response.json();
    }

    return null;
  } catch (error) {
    console.log('ici');
    console.error('FetchUtils error:', error);
    return null;
  }
};
