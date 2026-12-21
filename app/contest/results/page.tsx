import { connection } from "next/server"

import { getContestResults } from "@/data/contest"
import EmptyState from "@/components/feedback/empty-state"

export default async function ContestResultsPage() {
    await connection()

    const contest = await getContestResults()

    if (!contest) {
        return (
            <EmptyState
                title="هنوز نتیجه‌ای اعلام نشده است"
                description="پس از برگزاری قرعه‌کشی، برندگان اینجا نمایش داده می‌شوند."
                href="/contest"
                action="بازگشت به مسابقه"
            />
        )
    }

    return (
        <section className="mx-auto max-w-2xl space-y-4">
            <h1 className="font-bold">
                نتایج {contest.title}
            </h1>

            <ul className="space-y-2 text-sm">
                {contest.winners.map((winner) => (
                    <li
                        key={winner.id}
                        className="flex items-center justify-between rounded-lg border border-gray-middle p-3"
                    >
                        <span>{winner.user.name}</span>
                        <span className="text-foreground-2">{winner.prize.title}</span>
                    </li>
                ))}
            </ul>
        </section>
    )
}
