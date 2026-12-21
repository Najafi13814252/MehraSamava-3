import Image from "next/image"
import Link from "next/link"
import { Suspense } from "react"
import { getCurrentUser } from "@/lib/auth/session"
import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon, CustomerSupportIcon, ShoppingBag03Icon } from "@hugeicons/core-free-icons"

interface NavbarProps {
    title?: string
    link?: string
}

export default function Navbar({ title, link }: NavbarProps) {
    return (
        <header className="site-header">
            <div className="page-shell flex flex-wrap items-center justify-between gap-x-5 gap-y-2 py-3">
                {(title || link) ? (
                    <Link href={link ?? "/library"} className="flex items-center gap-x-1 font-bold">
                        <HugeiconsIcon icon={ArrowRight02Icon} className="size-5"/>
                        {title}
                    </Link>
                ) : (
                    <Link href="/" aria-label="خط صوتی؛ صفحه اصلی" className="flex items-center">
                        <Image src="/mehra-logo.svg" width={56} height={56} alt="مهرا" loading="eager" />
                        <span className="font-bold text-sm">خط صوتی سماوا</span>
                    </Link>
                )}
                <Suspense fallback={<Link href="/login">ورود | ثبت‌نام</Link>}>
                    <AccountLinks />
                </Suspense>
            </div>
        </header >
    )

}

async function AccountLinks() {
    const user = await getCurrentUser()
    if (!user) return (
        <Button>
            <Link href="/login">ورود | ثبت‌نام</Link>
        </Button>
    )

    return (
        <nav aria-label="حساب کاربری" className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
            <Link href="/cart">
                <HugeiconsIcon icon={ShoppingBag03Icon} className="size-6 text-foreground-1" />
            </Link>
            <Link href="/profile" aria-label="پشتیبانی" className="hidden sm:block">
                <HugeiconsIcon icon={CustomerSupportIcon} className="size-6 text-foreground-1" />
            </Link>
            {user.role === "ADMIN" &&
                <Link className="text-primary" href="/admin-panel">مدیریت</Link>}
        </nav>
    )
}
