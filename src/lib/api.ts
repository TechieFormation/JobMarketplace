import { User } from '../types';

const TOKEN_KEY = 'skillora_auth_token';

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export const getAuthToken = getStoredToken;

export function setStoredToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export const setAuthToken = setStoredToken;

export function clearStoredToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export const removeAuthToken = clearStoredToken;

export async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ success: boolean; message?: string; [key: string]: any }> {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(endpoint, {
      ...options,
      headers,
    });

    const text = await response.text();
    let data: any = {};

    if (text && text.trim().length > 0) {
      try {
        data = JSON.parse(text);
      } catch (parseErr) {
        console.warn(`Non-JSON response from ${endpoint}:`, text.slice(0, 120));
        return {
          success: response.ok,
          message: response.ok ? 'Success' : `Server responded with status ${response.status}`,
          raw: text,
        };
      }
    } else {
      return {
        success: response.ok,
        message: response.ok ? 'Success' : `Server responded with status ${response.status}`,
      };
    }

    if (!response.ok && data && data.success === undefined) {
      data.success = false;
      if (!data.message) {
        data.message = `Request failed with status ${response.status}`;
      }
    }

    return data;
  } catch (error: any) {
    console.error(`API Error on ${endpoint}:`, error);
    return {
      success: false,
      message: error.message || 'Network communication failure. Please verify server connection.',
    };
  }
}
