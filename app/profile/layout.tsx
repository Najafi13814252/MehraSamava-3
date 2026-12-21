import { privateMetadata } from "@/lib/seo"

export const metadata = privateMetadata("حساب کاربری", "مدیریت حساب کاربری، کتابخانه و سوابق خرید در خط صوتی.")

import Navbar from "@/components/custom/navbar"
import { ReactNode } from "react"
import Menu from "@/components/custom/menu"

export default function PublicLayout({ children }: { children: ReactNode }) {
    return <div className="flex min-h-screen flex-col">
        <Navbar title="حساب کاربری" link="/library"/>
        <main id="main-content" className="page-shell flex-1 pt-4 pb-12">{children}</main>
        <Menu />
        </div>
}
