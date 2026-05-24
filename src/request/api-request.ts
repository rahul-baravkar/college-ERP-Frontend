import axios, {
  type AxiosRequestConfig,
  type AxiosResponse,
  AxiosError,
} from 'axios';

import store, { logout } from '@/store';
import { errorToast } from '@/lib/toast.lib';
import { appEnv, ERROR_MESSAGE } from '@/constants';
import type { APIRequestMethodType } from '@/types/api-request.types';

export const performLogout = (): void => {
  store.dispatch(logout());
  window.location.href = '/auth/login';
};

export const axiosInstance = axios.create({
  baseURL: appEnv.BACKEND_URL,
  withCredentials: true,
});

axiosInstance.interceptors.request.use((config) => {
  return config;
});

type ApiErrorBody = {
  message?: string;
  errors?: Array<Record<string, string>>;
};

const formatFieldErrors = (errors?: Array<Record<string, string>>): string => {
  if (!Array.isArray(errors) || errors.length === 0) return '';
  return errors
    .map((entry) => {
      const [field, msg] = Object.entries(entry)[0] ?? [];
      if (!field || !msg) return '';
      return field === 'error' ? `• ${msg}` : `• ${field}: ${msg}`;
    })
    .filter(Boolean)
    .join('\n');
};

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (!error.response) {
      errorToast({
        message: ERROR_MESSAGE.NETWORK_ERROR,
      });
    } else if (error.response.status === 401) {
      performLogout();
      errorToast({ message: ERROR_MESSAGE.JWT_EXPIRED });
    } else {
      const body = (error.response.data as ApiErrorBody) ?? {};
      const baseMessage = body.message || ERROR_MESSAGE.INTERNAL_SERVER_ERROR;
      const fieldDetails = formatFieldErrors(body.errors);
      const message = fieldDetails
        ? `${baseMessage}\n${fieldDetails}`
        : baseMessage;
      errorToast({ message });
    }
    return Promise.reject(error);
  }
);

interface RequestConfig extends Omit<AxiosRequestConfig, 'url' | 'method'> {
  url: string;
  method: APIRequestMethodType;
  data?: Record<string, unknown> | FormData;
  params?: Record<string, unknown>;
  isFormData?: boolean;
}

export const apiRequest = <T = unknown>({
  url,
  data = {},
  params = {},
  isFormData,
  method,
  ...rest
}: RequestConfig): Promise<AxiosResponse<T>> => {
  return axiosInstance({
    url,
    method,
    headers: {
      'Content-Type': isFormData ? 'multipart/form-data' : 'application/json',
    },
    params,
    data,
    ...rest,
  });
};
