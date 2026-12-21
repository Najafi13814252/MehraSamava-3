import { ArrowRight02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import Link from "next/link"
import { ReactNode } from "react"
export default function TransactionLayout({ children }: { children: ReactNode }) {
 return (
        <div className="h-screen">
            <header className="border-b border-gray-middle p-3">
                <Link href="/cart" className="flex items-center gap-x-1">
                    <HugeiconsIcon icon={ArrowRight02Icon} className="size-5"/>
                    <h1 className="font-bold">فاکتور</h1>
                </Link>
            </header>
            <main id="main-content" className="transaction-shell">{children}</main>
        </div>
    )
}
