"use client"

import { cn } from "@/lib/cn"
import { Book02Icon, BookOpen02Icon, User02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navigation = [
    { id: 1, icon: Book02Icon, title: 'کتاب‌ها', link: '/library' },
    { id: 2, icon: BookOpen02Icon, title: 'کتابخانه من', link: '/profile/my-library' },
    { id: 3, icon: User02Icon, title: 'حساب کاربری', link: '/profile' }
]

function Menu() {
    const pathname = usePathname()
    return (
        <section className="fixed bottom-0 w-full flex items-center py-2 px-4 justify-between bg-gray-light">
            {navigation.map(item => (
                <Link key={item.id} href={item.link} className={cn(
                    "flex flex-col items-center gap-y-1",
                    pathname === item.link ? "text-primary" : "text-foreground-2")}>
                    <div className={cn(
                        "text-foreground-2",
                        pathname === item.link ? "bg-primary/15 rounded-lg p-1.5 text-primary" : ""
                    )}>
                        <HugeiconsIcon icon={item.icon} className="size-5" />
                    </div>
                    <span className="text-sm">{item.title}</span>
                </Link>
            ))}
        </section>
    )
}

export default Menu