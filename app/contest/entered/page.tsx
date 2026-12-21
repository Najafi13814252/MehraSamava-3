import { redirect } from "next/navigation"
import Link from "next/link"

import { getContestPageData } from "@/data/contest"
import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@hugeicons/react"
import { Gift } from "@hugeicons/core-free-icons"

export default async function ContestEnteredPage() {

    const { contest, entryMode } = await getContestPageData()

    if (!contest || entryMode === null) {
        redirect("/contest")
    }

    const methodText = entryMode === "audio"
        ? "فایل صوتی شما قبلاً ثبت شده است."
        : "پاسخ‌های شما قبلاً ثبت شده است."

    return (
        <section className="flex flex-col items-center justify-center h-screen">
            <div className="flex flex-col items-center gap-y-4">
                <div className="w-fit rounded-full p-4 bg-linear-to-b from-[#F9D5D9] to-[#FFF0F1]">
                    <HugeiconsIcon
                        icon={Gift}
                        className="size-12 text-primary"
                    />
                </div>
                <h1 className="text-lg font-bold">
                    شما قبلاً در این مسابقه شرکت کرده‌اید.
                </h1>

                <p className="text-sm leading-7 text-foreground-2 text-center">
                    {methodText} طبق قوانین مسابقه، با خرید هر کتاب تنها یک بار امکان شرکت در رقابت آن وجود دارد.
                </p>

                <section className="fixed bottom-0 right-0 p-4 w-full flex items-center justify-center gap-x-2">
                    
                        <Button className="w-1/2" size="lg">
                            <Link
                                href={`/library/${contest.bookId}`}>
                                گوش دادن به کتاب
                            </Link>
                        </Button>

                        <Button className="w-1/2" size="lg" variant="outline">
                            <Link
                                href="/contest/results">
                                مشاهده نتایج مسابقه
                            </Link>
                        </Button>
                    
                </section>
            </div>
        </section>
    )
}
