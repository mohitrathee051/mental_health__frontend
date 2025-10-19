const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export interface Profile {
  nickname?: string;
  age?: number;
  occupation?: string;
  medical_conditions?: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface DiaryEntry {
  id: string;
  date: string;
  content: string;
  created_at: string;
}

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new ApiError(response.status, errorText || 'API request failed');
  }

  return response.json();
}

export const api = {
  profile: {
    get: () => fetchApi<Profile>('/profile'),
    update: (data: Profile) =>
      fetchApi<{ message: string }>('/profile', {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
  },

  chat: {
    send: (message: string) =>
      fetchApi<{ response: string }>('/chat', {
        method: 'POST',
        body: JSON.stringify({ message }),
      }),
  },

  diary: {
    list: () => fetchApi<DiaryEntry[]>('/diary'),
    create: (date: string, content: string) =>
      fetchApi<{ message: string; entry_id: string }>('/diary', {
        method: 'POST',
        body: JSON.stringify({ date, content }),
      }),
    delete: (id: string) =>
      fetchApi<{ message: string }>(`/diary/${id}`, {
        method: 'DELETE',
      }),
  },
};
