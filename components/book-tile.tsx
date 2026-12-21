"use client"

import { useState, useTransition } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { getFinalPrice } from "@/lib/payment/pricing"
import { formatDuration } from "@/lib/audio"
import { addToCart } from "@/app/actions/cart"
import { HugeiconsIcon } from "@hugeicons/react"
import { AlertCircleIcon, CheckCircle, Circle, Clock, ShoppingBagAddIcon } from "@hugeicons/core-free-icons"
import { Button } from "@/components/ui/button"
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetFooter,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"

export type CatalogBook = { id: string; imageUrl: string; title: string; price: number; discount: number; author: string; narrator: string; durationSec: number; period: number }

type SheetStatus = "added" | "purchased" | "in-cart"

export default function BookTile({ book }: { book: CatalogBook }) {
    const router = useRouter()
    const [pending, start] = useTransition()
    const [sheet, setSheet] = useState<SheetStatus | null>(null)
    const [error, setError] = useState("")

    function handleAdd() {
        setError("")

        start(async () => {
            try {
                const result = await addToCart(book.id)

                if (!result.ok) {
                    if ("reason" in result && result.reason === "purchased") {
                        setSheet("purchased")
                    } else if ("reason" in result && result.reason === "in-cart") {
                        setSheet("in-cart")
                    } else {
                        setError(result.message)
                    }
                    return
                }

                setSheet("added")
                router.refresh()
            } catch {
                setError("افزودن کتاب انجام نشد. اتصال را بررسی کنید و دوباره تلاش کنید.")
            }
        })
    }

    return (
        <div className="bg-gray-light group p-4 rounded-lg">
            <Link href={`/library/${book.id}`} className="block">
                <div className="relative w-60 sm:w-full aspect-9/10 mx-auto">
                    <Image src={book.imageUrl} alt={`جلد ${book.title}`} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px" className="object-cover rounded-lg" />
                </div>
                <div className="space-y-3 p-1 pt-4">
                    <h2 className="text-base font-bold leading-7">{book.title}</h2>
                    <div className="text-sm text-foreground-2 flex items-center gap-x-2">
                        دوره {book.period.toLocaleString("fa-IR")}
                        <HugeiconsIcon icon={Circle} className="size-1.5 text-gray-300 fill-gray-300" />
                        <div className="flex items-center gap-x-1">
                            <HugeiconsIcon icon={Clock} className="size-3" />
                            {formatDuration(book.durationSec)}
                        </div>
                    </div>
                </div>
            </Link>

            <div>
                <div className="flex items-center justify-between gap-2 border-t border-gray-light pt-3">
                    <button
                        type="button"
                        onClick={handleAdd}
                        disabled={pending}
                        aria-label={`افزودن ${book.title} به سبد خرید`}
                        className="rounded-md p-1 text-foreground-1 duration-150 hover:text-primary disabled:opacity-50"
                    >
                        <HugeiconsIcon icon={ShoppingBagAddIcon} className="size-6" />
                    </button>

                    {book.discount > 0 ? (
                        <div className="flex flex-col items-start">
                            <div className="flex items-center gap-x-2">
                                <span className="line-through text-foreground-2">{book.price.toLocaleString('fa-ir')}</span>
                                <span className="bg-primary text-white text-xs py-0.5 px-1.5 rounded">{book.discount.toLocaleString("fa-ir")}%</span>
                            </div>
                            <span className="text-lg font-bold">{getFinalPrice(book).toLocaleString("fa-IR")} تومان</span>
                        </div>
                    ) : (
                        <span className="text-lg font-bold">{book.price.toLocaleString('fa-ir')} تومان</span>
                    )}
                </div>

                {error && (
                    <p role="alert" className="mt-2 text-xs text-red-500">
                        {error}
                    </p>
                )}
            </div>

            <Sheet open={sheet !== null} onOpenChange={(open) => { if (!open) setSheet(null) }}>
                <SheetContent side="bottom" className="rounded-t-2xl">
                    {sheet === "added" && (
                        <>
                            <SheetHeader>
                                <SheetTitle>سبد خرید</SheetTitle>
                            </SheetHeader>
                            <div className="flex flex-col items-center justify-center gap-y-5 px-4">
                                <div className="p-4 w-fit rounded-full bg-green-500/15">
                                    <HugeiconsIcon icon={CheckCircle} className=" size-8 fill-green-500 text-white" />
                                </div>
                                <p className="font-bold text-lg text-center">«{book.title}» با موفقیت به سبد خرید شما اضافه شد.</p>
                            </div>
                            <SheetFooter>
                                <div className="flex w-full gap-2 justify-center">
                                    <Button className="w-1/2">
                                        <Link href="/cart">
                                            مشاهده سبد خرید
                                        </Link>
                                    </Button>
                                    <SheetClose className="w-1/2" render={<Button variant="outline" />}>
                                        ادامه خرید
                                    </SheetClose>
                                </div>
                            </SheetFooter>
                        </>
                    )}

                    {sheet === "in-cart" && (
                        <>
                            <SheetHeader>
                                <SheetTitle>سبد خرید</SheetTitle>
                            </SheetHeader>
                            <div className="flex flex-col items-center justify-center gap-y-5 px-4">
                                <div className="p-4 w-fit rounded-full bg-yellow-400/15">
                                    <HugeiconsIcon icon={AlertCircleIcon} className=" size-8 fill-yellow-400 text-white" />
                                </div>
                                <p className="font-bold text-lg text-center">«{book.title}» در سبد خرید شما موجود میباشد.</p>
                            </div>
                            <SheetFooter>
                                <div className="flex w-full gap-2 justify-center">
                                    <Button className="w-1/2">
                                        <Link href="/cart">
                                            مشاهده سبد خرید
                                        </Link>
                                    </Button>
                                    <SheetClose className="w-1/2" render={<Button variant="outline" />}>
                                        بستن
                                    </SheetClose>
                                </div>
                            </SheetFooter>
                        </>
                    )}

                    {sheet === "purchased" && (
                        <>
                            <SheetHeader>
                                <SheetTitle>سبد خرید</SheetTitle>
                            </SheetHeader>
                            <div className="flex flex-col items-center justify-center gap-y-5 px-4">
                                <div className="p-4 w-fit rounded-full bg-yellow-400/15">
                                    <HugeiconsIcon icon={AlertCircleIcon} className=" size-8 fill-yellow-400 text-white" />
                                </div>
                                <p className="font-bold text-lg text-center">«{book.title}» قبلا خریداری شده است.</p>
                            </div>
                            <SheetFooter>
                                <div className="flex w-full gap-2 justify-center">
                                    <Button className="w-1/2">
                                        <Link href="/profile/my-library">
                                            مشاهده کتابخانه من
                                        </Link>
                                    </Button>
                                    <SheetClose className="w-1/2" render={<Button variant="outline" />}>
                                        بستن
                                    </SheetClose>
                                </div>
                            </SheetFooter>
                        </>
                    )}
                </SheetContent>
            </Sheet>
        </div>
    )
}
