import { publicMetadata } from "@/lib/seo"
import { Suspense } from "react"
import PageLoading from "@/components/feedback/page-loading"
import LibraryContent from "./_components/library-content"

export const metadata = publicMetadata("کتاب‌های صوتی باشگاه مترو", "کتاب‌های صوتی باشگاه مترو را مرور کنید؛ معرفی کتاب، نویسنده و گوینده را بخوانید و قیمت و تخفیف هر کتاب را پیش از خرید ببینید.", "/library")

export default function LibraryPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string; category?: string; page?: string }>
}) {
    return (
        <section>
            <Suspense fallback={<PageLoading cards label="در حال دریافت کتاب‌های صوتی…" />}>
                <LibraryContent searchParams={searchParams} />
            </Suspense>
        </section>
    )
}
