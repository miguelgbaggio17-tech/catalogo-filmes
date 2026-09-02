import apiService from "./apiService"

export interface MoviePayload {
    name: string
    synopsis: string
    year: number
    category_id: number
    cover?: File | string
    link: string
    user_id: number
}

export const movieService = {
    async index() {
        const response = await apiService.get('/movies')
        return response.data.data
    },
    async categories() {
        const response = await apiService.get('/categories')
        return response.data
    },
    async users() {
        const response = await apiService.get('/users')
        return response.data
    },
    async show(id: number | string) {
        const response = await apiService.get('/movies/' + id)
        return response.data.data
    },
    async create(movie: MoviePayload) {
        const response = await apiService.post('/movies', createFormData(movie), {
            headers: { 'Content-Type': 'multipart/form-data' },
        })

        return response.data.data
    },
    async update(id: number | string, movie: MoviePayload) {
        const formData = createFormData(movie)
        formData.append('_method', 'PUT')

        const response = await apiService.post('/movies/' + id, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        })

        return response.data.data
    },
    async remove(id: number | string) {
        await apiService.delete('/movies/' + id)
    }
}

function createFormData(movie: MoviePayload) {
    const formData = new FormData()

    Object.entries(movie).forEach(([key, value]) => {
        if (value !== undefined) {
            formData.append(key, value instanceof File ? value : String(value))
        }
    })

    return formData
}
