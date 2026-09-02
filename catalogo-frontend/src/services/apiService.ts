/// <reference types="vite/client" />

import axios from 'axios'

const apiService = axios.create({
  baseURL: import.meta.env.VITE_APP_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

apiService.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      return Promise.reject(new Error('Sem conexão com o servidor.'))
    }

    const status  = error.response.status
    const message = error.response.data?.message || 'Erro inesperado.'

    if (status === 404) return Promise.reject(new Error('Recurso não encontrado.'))
    if (status === 422) return Promise.reject(error)
    if (status === 500) return Promise.reject(new Error('Erro interno no servidor.'))

    return Promise.reject(new Error(message))
  }
)

export default apiService