import { getBookById } from "@/data/book"
import Image from "next/image"
import Link from "next/link"
import { Button, buttonVariants } from "@/components/ui/button"
import { getFinalPrice } from "@/lib/payment/pricing"
import { getCurrentUser } from "@/lib/auth/session"
import { notFound } from "next/navigation"
import { connection } from "next/server"
import { hasPurchasedBook } from "@/data/order"
import { isInCart } from "@/data/cart"
import { formatDuration } from "@/lib/audio"
import { loginHref } from "@/lib/navigation"
import { prisma } from "@/lib/prisma"
import AddToCartButton from "./add-to-cart-button"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeft, BookHeadphonesIcon, GiftIcon } from "@hugeicons/core-free-icons"

export default async function BookDetails({ params }: { params: Promise<{ bookId: string }> }) {
    await connection()
    const { bookId } = await params
    const [book, user] = await Promise.all([getBookById(bookId), getCurrentUser()])
    if (!book) notFound()
    const isPurchased = user ? await hasPurchasedBook(user.id, book.id) : false
    const canListen = isPurchased || user?.role === "ADMIN"
    const inCart = user && !isPurchased ? await isInCart(user.id, book.id) : false
    const contest = await prisma.contest.findFirst({ where: { bookId, isActive: true, startsAt: { lte: new Date() }, endsAt: { gte: new Date() } }, select: { title: true, endsAt: true } })

    return <article className="space-y-6 mb-60">
        <div className="mx-auto max-w-2xl space-y-6">
            {/* Image */}
            <div className="relative mx-auto aspect-3/4 w-52 sm:w-full sm:max-w-52">
                <Image src={book.imageUrl} fill sizes="260px" priority alt={`جلد ${book.title}`} className="rounded-lg object-cover shadow-lg" />
            </div>
            {/* title */}
            <div className="flex items-center justify-between gap-4">
                <h1 className="text-lg font-bold leading-relaxed">{book.title}</h1>
                <span className="shrink-0 text-sm font-medium text-foreground-2">دوره {book.period.toLocaleString("fa-IR")}</span>
            </div>
            <p className="text-sm text-foreground-2 line-clamp-2">{book.description}</p>
            {/* Details */}
            <section className="space-y-2">
                <h2 className="font-bold">توضیحات کتاب</h2>
                <dl className="text-sm divide-y divide-gray-light">
                    <div className="flex items-center gap-2 py-3"><dt className="text-foreground-2">نویسنده</dt><dd className="font-medium">{book.author}</dd></div>
                    <div className="flex items-center gap-2 py-3"><dt className="text-foreground-2">گوینده</dt><dd className="font-medium">{book.narrator}</dd></div>
                    <div className="flex items-center gap-2 py-3"><dt className="text-foreground-2">ناشر</dt><dd className="font-medium">{book.publisher}</dd></div>
                    <div className="flex items-center gap-2 py-3"><dt className="text-foreground-2">نشر صوتی</dt><dd className="font-medium">{book.audioPublishing}</dd></div>
                    <div className="flex items-center gap-2 py-3"><dt className="text-foreground-2">مدت شنیدن</dt><dd className="font-medium">{formatDuration(book.durationSec)}</dd></div>
                </dl>
            </section>
            {/* Description */}
            <section className="space-y-2">
                <h2 className="font-bold">درباره کتاب</h2>
                <p className="whitespace-pre-line text-sm leading-8 text-foreground-1">{book.description}</p>
            </section>
        </div>
        {/* Listen */}
        <section className="space-y-4">
            {isPurchased &&
                <Link href={`/library/${bookId}/listen`} className="bg-gray-light rounded-lg p-2 flex items-center justify-between">
                    <div className="flex items-center gap-x-2">
                        <div className="p-1 bg-white w-fit rounded-full">
                            <div className="p-1.5 bg-primary/15 w-fit rounded-full">
                                <HugeiconsIcon icon={BookHeadphonesIcon} className="size-6 text-primary" />
                            </div>
                        </div>
                        <span>گوش دادن به کتاب صوتی</span>
                    </div>
                    <HugeiconsIcon icon={ArrowLeft} className="size-6" />
                </Link>
            }
        </section>

        {/* Buy */}
        {!canListen &&
            <section className="fixed bottom-18 right-0 z-10 w-full">
                <div className="border border-gray-middle bg-white p-4 sm:rounded-2xl">
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex flex-col items-end">
                            {book.discount > 0 &&
                                <div className="text-sm flex items-center gap-x-1">
                                    <span className="text-foreground-2 line-through">{book.price.toLocaleString("fa-IR")}</span>
                                    <span className="px-1 py-0.5 rounded bg-primary text-white">{book.discount}%</span>
                                </div>}
                            <p className="text-lg font-bold">{getFinalPrice(book).toLocaleString("fa-IR")} تومان</p>
                        </div>
                        {!user ?
                            <Link href={loginHref(`/library/${bookId}`)} className={buttonVariants({ size: "lg" })}>ورود و خرید کتاب</Link>
                            : inCart ?
                                <Button variant="outline" size="lg">
                                    <Link href="/cart">مشاهده سبد خرید</Link>
                                </Button>
                                : <AddToCartButton bookId={bookId} />}
                    </div>
                </div>
            </section>
        }
        {(contest) &&
            <section className="rounded-lg bg-primary/5 p-3">
                <div className="flex items-center gap-x-2">
                    <div className="w-fit rounded-full p-2 shadow-inner bg-linear-to-b from-[#F9D5D9] to-[#FFF0F1]">
                        <HugeiconsIcon icon={GiftIcon} className="size-7 text-primary" />
                    </div>
                    <h2 className="font-bold">{contest.title}</h2>
                </div>
                <p className="my-3 text-sm leading-7 text-foreground-2">مهلت شرکت تا {contest.endsAt.toLocaleDateString("fa-IR", { timeZone: "Asia/Tehran" })}.بعد از شنیدن، برداشتت رو بفرست یا به سؤالهای چهارگزینه‌ای جواب بده.</p>
                <Button>
                    <Link href="/contest">دیدن شرایط مسابقه</Link>
                </Button>
            </section>}
    </article>
}
