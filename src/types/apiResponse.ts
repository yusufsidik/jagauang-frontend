type Meta = {
    page: number
    limit: number
    total: number
    totalpages: number
}

export type ApiResponse<T> = {
    success: boolean
    data: T
    message: string
    meta: Meta
    source?: string
}