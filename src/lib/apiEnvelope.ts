export type ApiSuccess<T, M = unknown> = {
  success: true;
  message: string;
  data: T;
  meta?: M;
};

export type ApiError = {
  success: false;
  message: string;
  code: number;
  errors?: unknown;
};

export type ApiEnvelope<T, M = unknown> = ApiSuccess<T, M> | ApiError;

export function unwrapData<T, M = unknown>(env: ApiEnvelope<T, M>): T {
  if (!env.success) {
    throw new Error(env.message);
  }
  return env.data;
}

export function unwrapMeta<T, M = unknown>(env: ApiEnvelope<T, M>): M | undefined {
  if (!env.success) return undefined;
  return env.meta;
}

