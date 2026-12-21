"use client"

import { CheckCircle } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"

type ContestSuccessSheetProps = {
    open: boolean
    onOpenChange: (open: boolean) => void
    variant: "audio" | "questions"
    message?: string
}

export default function ContestSuccessSheet({
    open,
    onOpenChange,
    variant,
    message,
}: ContestSuccessSheetProps) {
    const title = variant === "audio"
        ? message || "فایل صوتی شما با موفقیت ارسال شد."
        : "پاسخ‌های شما با موفقیت ثبت شد."

    const desc = variant === "audio"
        ? message || "صدای شما دریافت شد و پس از بررسی تیم داوری، در قرعه‌کشی این مسابقه شرکت داده خواهید شد. نتیجه مسابقه و وضعیت قرعه‌کشی از طریق پیامک به اطلاع شما خواهد رسید."
        : "پاسخ‌های شما به سؤالات مسابقه دریافت شد و شما در قرعه‌کشی این کتاب قرار گرفتید. نتیجه نهایی و برندگان از طریق پیامک اطلاع‌رسانی خواهد شد."

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent side="bottom" className="rounded-t-lg">
                <SheetHeader>
                    <SheetTitle>شرکت در مسابقه</SheetTitle>
                </SheetHeader>

                <div className="flex flex-col items-center justify-center gap-y-5 px-4">
                    <div className="p-4 w-fit rounded-full bg-green-500/15">
                        <HugeiconsIcon
                            icon={CheckCircle}
                            className="size-8 fill-green-500 text-white"
                        />
                    </div>

                    <p role="status" className="font-bold text-lg text-center">
                        {title}
                    </p>
                    <p className="text-foreground-2 text-sm mb-5 text-center">{desc}</p>
                </div>
            </SheetContent>
        </Sheet>
    )
}
