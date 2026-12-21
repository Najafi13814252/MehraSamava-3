import { connection } from "next/server"
import { redirect } from "next/navigation"

import { Gift } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { getContestPageData } from "@/data/contest"
import ContestTabs from "./contest-tabs"
import EmptyState from "@/components/feedback/empty-state"
import { getCurrentUser } from "@/lib/auth/session"
import { hasPurchasedBook } from "@/data/order"
import { loginHref } from "@/lib/navigation"

export default async function ContestContent() {
    await connection()

    const {
        contest,
        entryMode,
        voiceStatus,
    } = await getContestPageData()

    if (!contest) {
        return (
            <EmptyState title="در حال حاضر مسابقه فعالی وجود ندارد" description="دورهٔ فعلی به پایان رسیده یا دورهٔ بعد هنوز شروع نشده است. تا آن زمان می‌توانید کتاب بعدی‌تان را انتخاب کنید." href="/library" action="دیدن کتاب‌های صوتی" />
        )
    }

    if (entryMode !== null) {
        redirect("/contest/entered")
    }

    const user = await getCurrentUser()
    const owned = user && await hasPurchasedBook(user.id, contest.bookId)
    return <div className="space-y-6">
        <div className="bg-primary/5 rounded-2xl p-6 space-y-4">
            <div className="flex flex-col items-center gap-y-2">
                <div className="w-fit rounded-full p-1.5 bg-linear-to-b from-[#F9D5D9] to-[#FFF0F1]">
                    <HugeiconsIcon
                        icon={Gift}
                        className="size-10 text-primary"
                    />
                </div>

                <span className="font-bold">
                    {contest.title}
                </span>
            </div>

            {contest.description && (
                <p className="text-sm text-foreground-2 text-center">
                    {contest.description}
                </p>
            )}
        </div>

        <div className="mx-auto max-w-3xl space-y-6">
            {!user ? <EmptyState title="برای ثبت شرکت وارد شوید" description="پس از ورود به همین مسابقه برمی‌گردید. خرید کتاب مربوط به این دوره هم برای شرکت لازم است." href={loginHref("/contest")} action="ورود و ادامهٔ مسابقه" /> : !owned ? <EmptyState title="اول کتاب این دوره را تهیه کنید" description="پس از خرید، دو روش شرکت در مسابقه در همین صفحه در دسترس خواهند بود." href={`/library/${contest.bookId}`} action="مشاهده و خرید کتاب دوره" /> : (
                <ContestTabs
                    contestId={contest.id}
                    questions={contest.questions}
                    entryMode={entryMode}
                    voiceStatus={voiceStatus}
                    deadline={contest.endsAt.toLocaleDateString("fa-IR", { timeZone: "Asia/Tehran" })}
                />
            )}</div>
    </div>
}
