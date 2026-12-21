import Image from "next/image"
import Link from "next/link"
import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth/session"
import { getCartItems } from "@/data/cart"
import { Button } from "@/components/ui/button"
import EmptyState from "@/components/feedback/empty-state"
import RemoveButton from "./remove-button"
import { getFinalPrice } from "@/lib/payment/pricing"

const fa = (n: number) => n.toLocaleString("fa-IR")

export default async function CartContent() {
    const user = await getCurrentUser()
    if (!user) redirect("/login?next=%2Fcart")

    const { items, total } = await getCartItems(user.id)

    if (items.length === 0) {
        return (
            <EmptyState title="سبد خرید شما خالی است" description="برای شروع، یک کتاب انتخاب کنید. کتاب‌های قبلی شما در کتابخانه من باقی می‌مانند." href="/library" action="مشاهده کتاب‌ها" />
        )
    }

    return (
        <>
            <ul className="divide-y divide-gray-middle">
                {items.map((item) => (
                    <li key={item.bookId} className="flex items-center gap-x-3 py-4">
                        <div className="relative aspect-3/4 w-20 shrink-0">
                            <Image src={item.imageUrl} alt={item.title} fill className="rounded-md object-cover" />
                        </div>

                        <div className="flex-1 space-y-2">
                            <p className="font-medium text-sm">{item.title}</p>
                            <p className="text-xs text-foreground-2">نویسنده {item.author}</p>
                            {item.discount > 0 ? (
                                <div className="flex flex-col items-end pt-2 w-fit">
                                    <div className="flex items-center gap-x-2">
                                        <span className="line-through text-sm text-foreground-2">{item.price.toLocaleString('fa-ir')}</span>
                                        <span className="bg-primary text-white text-xs py-0.5 px-1 rounded">{item.discount.toLocaleString("fa-ir")}%</span>
                                    </div>
                                    <span className="font-bold text-base">{getFinalPrice(item).toLocaleString("fa-IR")} تومان</span>
                                </div>
                            ) : (
                                <span className="font-bold text-base pt-2">{item.price.toLocaleString('fa-ir')} تومان</span>
                            )}
                        </div>

                        <RemoveButton bookId={item.bookId} />
                    </li>
                ))}
            </ul>

            <div className="mt-4 flex items-center justify-between rounded-lg bg-gray-light p-3">
                <span className="text-foreground-2 text-sm">قابل پرداخت</span>
                <span className="font-bold">{fa(total)} تومان</span>
            </div>

            <section className="fixed bottom-0 right-0 p-4 w-full">
                <Button size="lg" className="w-full">
                    <Link href="/checkout">
                        انتخاب روش پرداخت
                    </Link>
                </Button>
            </section>
        </>
    )
}
