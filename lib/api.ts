export const BASE_API_URL = 'http://localhost:5000';

export async function apiFetch(
  endpoint: string,
  options?: RequestInit
): Promise<any> {
  const url = BASE_API_URL + endpoint;
  const response = await fetch(url, options);
  return response.json();
}
