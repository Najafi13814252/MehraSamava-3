import Image from "next/image"
import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth/session"
import { getCartItems } from "@/data/cart"
import CheckoutForm from "./checkout-form"
import EmptyState from "@/components/feedback/empty-state"

async function Invoice() {
    const user = await getCurrentUser()
    if (!user) redirect("/login?next=%2Fcheckout")

    const { items, total } = await getCartItems(user.id)
    if (items.length === 0) return <EmptyState title="هنوز کتابی برای پرداخت انتخاب نکرده‌اید" description="کتاب دلخواهتان را به سبد اضافه کنید؛ سپس خلاصه سفارش و مبلغ نهایی اینجا نمایش داده می‌شود." href="/library" action="انتخاب کتاب صوتی" />

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-x-2 rounded-lg border border-gray-middle p-3">
                <div className="flex -space-x-reverse -space-x-8">
                    {items.slice(0, 3).map((i) => (
                        <div key={i.bookId} className="relative aspect-3/4 w-16 shrink-0">
                            <Image src={i.imageUrl} alt={i.title} fill className="rounded-lg border-2 border-white object-cover" />
                        </div>
                    ))}
                </div>
                <span className="text-sm text-foreground-2">{items.length} کتاب</span>
            </div>

            <CheckoutForm totalPrice={total}/>
        </div>
    )
}

export default Invoice
