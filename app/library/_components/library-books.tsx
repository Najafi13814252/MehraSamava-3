"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import BookTile, { type CatalogBook } from "@/components/book-tile"
import { loadLibraryBooks } from "@/app/actions/library"

export default function LibraryBooks({
    initialBooks,
    initialPage,
    initialTotalPages,
    query,
    category,
}: {
    initialBooks: CatalogBook[]
    initialPage: number
    initialTotalPages: number
    query: string
    category: string
}) {
    const [books, setBooks] = useState(initialBooks)
    const [page, setPage] = useState(initialPage)
    const [totalPages, setTotalPages] = useState(initialTotalPages)
    const [loading, setLoading] = useState(false)
    const [failed, setFailed] = useState(false)
    const busyRef = useRef(false)
    const sentinelRef = useRef<HTMLDivElement>(null)

    const hasMore = page < totalPages

    const loadNext = useCallback(async () => {
        if (busyRef.current || page >= totalPages) return
        busyRef.current = true
        setLoading(true)
        setFailed(false)
        try {
            const result = await loadLibraryBooks({ q: query, category, page: page + 1 })
            setBooks((prev) => {
                const seen = new Set(prev.map((b) => b.id))
                return [...prev, ...result.books.filter((b) => !seen.has(b.id))]
            })
            setPage(result.page)
            setTotalPages(result.totalPages)
        } catch {
            setFailed(true)
        } finally {
            busyRef.current = false
            setLoading(false)
        }
    }, [page, totalPages, query, category])

    useEffect(() => {
        if (!hasMore) return
        const el = sentinelRef.current
        if (!el) return
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0]?.isIntersecting) void loadNext()
            },
            { rootMargin: "200px 0px" }
        )
        observer.observe(el)
        return () => observer.disconnect()
    }, [hasMore, loadNext])

    return (
        <>
            <div className="book-grid">
                {books.map((book) => (
                    <BookTile key={book.id} book={book} />
                ))}
            </div>

            {hasMore && (
                <div
                    ref={sentinelRef}
                    role="status"
                    aria-live="polite"
                    className="flex min-h-11 items-center justify-center py-4"
                >
                    {failed ? (
                        <button
                            type="button"
                            onClick={() => void loadNext()}
                            disabled={loading}
                            className="rounded-lg border border-gray-middle bg-white px-4 py-2 text-sm text-primary duration-150 hover:border-primary"
                        >
                            بارگذاری دوباره
                        </button>
                    ) : loading ? (
                        <span className="text-sm text-foreground-2">در حال بارگذاری کتاب‌های بیشتر…</span>
                    ) : (
                        <span className="sr-only">در حال آماده‌سازی کتاب‌های بیشتر</span>
                    )}
                </div>
            )}

            {!hasMore && books.length > 0 && (
                <p className="text-center text-xs text-foreground-2">پایان فهرست کتاب‌ها</p>
            )}
        </>
    )
}
