import { connection } from "next/server"
import { getCategories, getLibraryBooks, parseLibraryQuery } from "@/data/category"
import EmptyState from "@/components/feedback/empty-state"
import BookSearch from "./book-search"
import CategoryCarousel from "./category-carousel"
import LibraryBooks from "./library-books"

export default async function LibraryContent({
    searchParams,
}: {
    searchParams: Promise<{ q?: string; category?: string; page?: string }>
}) {
    await connection()
    const sp = await searchParams
    const { q, category } = parseLibraryQuery(sp)
    const [categories, result] = await Promise.all([
        getCategories(),
        getLibraryBooks({ q, category, page: 1 }),
    ])

    const visibleCategories = categories.filter((c) => c.count >= 1)

    return (
        <div className="space-y-6">
            <CategoryCarousel
                categories={visibleCategories}
                active={category}
                query={q}
            />

            <BookSearch initialQuery={q} />

            {result.books.length ? (
                <LibraryBooks
                    key={`${q}|${category}`}
                    initialBooks={result.books}
                    initialPage={result.page}
                    initialTotalPages={result.totalPages}
                    query={q}
                    category={category}
                />
            ) : (
                <EmptyState
                    title="کتابی با این مشخصات پیدا نشد"
                    description="عبارت جستجو یا دسته‌بندی را تغییر دهید. اگر قبلاً خرید کرده‌اید، کتابخانه شخصی‌تان همچنان در دسترس است."
                    href="/profile/my-library"
                    action="رفتن به کتابخانه من"
                />
            )}
        </div>
    )
}
