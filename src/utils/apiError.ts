import axios from 'axios';

interface ApiErrorResponse {
  message?: unknown;
}

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const message = error.response?.data?.message;
    if (typeof message === 'string' && message.trim()) {
      return message;
    }

    if (error.code === 'ECONNABORTED') {
      return 'The request timed out. Check your connection and try again.';
    }

    if (!error.response) {
      return 'Unable to reach the ProjectFlow API. Check your connection and API URL.';
    }
  }

  return error instanceof Error && error.message ? error.message : fallback;
}
