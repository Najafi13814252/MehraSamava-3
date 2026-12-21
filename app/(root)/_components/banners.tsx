import { getActiveBanners } from "@/data/banner"
import Image from "next/image"
import Link from "next/link"
import HowItWorks from "./how-it-works"

export type HomeBanner = {
    id: string
    title: string
    imageUrl: string
    link: string | null
}

export default async function Banners() {
    const banners = await getActiveBanners()

    return (
        <main className="space-y-6">

            {/* بنر اول */}
            <BannersHandler banners={banners.slice(0, 1)} />

            <HowItWorks />

            {/* سایر بنرها */}
            <BannersHandler banners={banners.slice(1)} />

        </main>
    )
}


function BannersHandler({ banners }: { banners: HomeBanner[] }) {
    if (banners.length === 0) return null

    return (
        <section className="flex flex-col gap-4">
            {banners.map((banner) => {
                const image = (
                    <Image
                        src={banner.imageUrl}
                        alt={banner.title}
                        width={800}
                        height={600}
                        sizes="(max-width: 800px) 100vw, 1100px"
                        className="h-auto w-full rounded-2xl object-cover"
                    />
                )

                return (
                    <div key={banner.id}>
                        {banner.link ? (
                            <Link href={banner.link}>{image}</Link>
                        ) : image}
                    </div>
                )
            })}
        </section>
    )
}