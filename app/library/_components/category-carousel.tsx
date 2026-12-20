"use client"

import Link from "next/link"
import { cn } from "@/lib/cn"
import { fa } from "@/lib/format"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"

export type CarouselCategory = { id: string; name: string; count: number }

export default function CategoryCarousel({
    categories,
    active,
    query,
}: {
    categories: CarouselCategory[]
    active: string
    query: string
}) {
    const href = (categoryId: string) => {
        const sp = new URLSearchParams()
        if (categoryId) sp.set("category", categoryId)
        if (query) sp.set("q", query)
        const qs = sp.toString()
        return qs ? `/library?${qs}` : "/library"
    }

    const chipClass = (isActive: boolean) =>
        cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm duration-150 whitespace-nowrap",
            isActive
                ? "bg-primary text-primary-foreground"
                : "border-gray-middle bg-gray-low text-foreground-2"
        )

    return (
        <Carousel
            opts={{ align: "start", dragFree: true, direction: "rtl" }}
            className="w-full"
            aria-label="دسته‌بندی کتاب‌ها"
        >
            <div className="flex items-center gap-2">
                <CarouselPrevious
                    aria-label="دسته‌بندی‌های قبلی"
                    className="static my-0 hidden sm:flex"
                />

                <div className="min-w-0 flex-1">
                    <CarouselContent className="ms-0 gap-2">
                        <CarouselItem className="basis-auto ps-0">
                            <Link
                                href={href("")}
                                className={chipClass(!active)}
                                aria-current={!active ? "true" : undefined}
                            >
                                همه
                            </Link>
                        </CarouselItem>
                        {categories.map((c) => {
                            const isActive = active === c.id
                            return (
                                <CarouselItem key={c.id} className="basis-auto ps-0">
                                    <Link
                                        href={href(c.id)}
                                        className={chipClass(isActive)}
                                        aria-current={isActive ? "true" : undefined}
                                    >
                                        <span>{c.name}</span>
                                        <span
                                            className={cn(
                                                "text-xs",
                                                isActive ? "opacity-80" : "text-foreground-2"
                                            )}
                                        >
                                            ({fa(c.count)})
                                        </span>
                                    </Link>
                                </CarouselItem>
                            )
                        })}
                    </CarouselContent>
                </div>

                <CarouselNext
                    aria-label="دسته‌بندی‌های بعدی"
                    className="static my-0 hidden sm:flex"
                />
            </div>
        </Carousel>
    )
}
