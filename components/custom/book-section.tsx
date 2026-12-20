"use client"

import Link from "next/link"
import BookTile, { type CatalogBook } from "@/components/book-tile"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import { HugeiconsIcon } from "@hugeicons/react"
import {ArrowLeft02Icon } from "@hugeicons/core-free-icons"

export default function BookSection({
    title,
    label,
    href,
    books,
}: {
    title: string
    label?: string
    href: string
    books: CatalogBook[]
}) {
    return (
        <section className="space-y-4" aria-label={label ?? title}>
            <Carousel
                opts={{ direction: "rtl", align: "start", containScroll: "trimSnaps" }}
                className="space-y-4"
            >
                <div className="flex items-center justify-between gap-4">
                    <div className="section-heading">
                        <h2>{title}</h2>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                        <div className="hidden items-center gap-2 sm:flex">
                            <CarouselPrevious
                                aria-label={`کتاب‌های قبلی ${title}`}
                                className=""
                            />
                            <CarouselNext
                                aria-label={`کتاب‌های بعدی ${title}`}
                                className=""
                            />
                        </div>
                        <Link
                            href={href}
                            className="flex items-center gap-x-1 text-sm text-primary"
                        >
                            همه کتاب‌ها
                            <HugeiconsIcon icon={ArrowLeft02Icon} className="size-4"/>
                        </Link>
                    </div>
                </div>
                <CarouselContent className="-ms-4">
                    {books.map((book) => (
                        <CarouselItem
                            key={book.id}
                            className="basis-[85%] ps-4 sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
                        >
                            <BookTile book={book} />
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        </section>
    )
}
