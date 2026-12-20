"use server"

import { getLibraryBooks, parseLibraryQuery } from "@/data/category"

export async function loadLibraryBooks(input: {
    q?: string
    category?: string
    page?: number
}) {
    const { q, category, page } = parseLibraryQuery({
        q: typeof input?.q === "string" ? input.q : "",
        category: typeof input?.category === "string" ? input.category : "",
        page: typeof input?.page === "number" ? String(input.page) : undefined,
    })

    return getLibraryBooks({ q, category, page })
}
