import Menu from "@/components/custom/menu"
import Navbar from "@/components/custom/navbar"
import { ReactNode } from "react"

export default function PublicLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex flex-col">
            <Navbar title="کتاب‌های صوتی" link="/" />
            <main id="main-content" className="page-shell flex-1 pt-4 pb-12">{children}</main>
            <Menu />
        </div>
    )

}
