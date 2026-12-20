import { publicMetadata, serializeJsonLd, siteDescription, siteTitle, siteUrl } from "@/lib/seo"

export const metadata = publicMetadata(siteTitle, siteDescription, "/")

import { Suspense } from "react"
import PageLoading from "@/components/feedback/page-loading"
import Banners from "./_components/banners"
import Faqs from "./_components/faqs"
import HowItWorks from "./_components/how-it-works"

function HomeContent() {
    // const user = await getCurrentUser()
    // const owned = user ? await getMyLibraryBooks() : []
    return (
        <div className="space-y-12 sm:space-y-16">
            {/* {user &&
                <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-lg font-bold">سلام {user.name}، خوش آمدید</h2>
                        <Link className="text-sm text-primary" href="/profile/my-library">کتابخانه من ←</Link>
                    </div>
                    <ResumeListening userId={user.id} fallbackBook={owned?.[0]} />
                </div>
            } */}
            <Suspense>
                <Banners />
            </Suspense>

            <Suspense>
                <HowItWorks />
            </Suspense>

            <Suspense>
                <Faqs />
            </Suspense>
        </div>
    )

}

export default function Home() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd({ "@context": "https://schema.org", "@type": "WebSite", name: "خط صوتی", alternateName: "باشگاه کتاب صوتی مترو", url: siteUrl(), inLanguage: "fa-IR" }) }} />
            <Suspense fallback={<PageLoading cards label="در حال آماده‌سازی پیشنهادهای باشگاه…" />}>
                <HomeContent />
            </Suspense>
        </>
    )
}
