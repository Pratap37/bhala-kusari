export interface ApiKey {
  id: string
  name: string
  key: string
  createdAt: string
  lastUsed?: string
  isActive: boolean
}

export interface CreateApiKeyRequest {
  name: string
}

export interface UpdateApiKeyRequest {
  name?: string
  isActive?: boolean
}
