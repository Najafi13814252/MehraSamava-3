"use client"

import { useState } from "react"

import SendVoice from "./send-voice"
import SendQuestions from "./send-questions"

type Question = {
    id: string
    text: string
    options: string[]
}

type ContestTabsProps = {
    contestId: string
    questions: Question[]
    entryMode: "audio" | "questions" | null
    voiceStatus: "PENDING" | "APPROVED" | "REJECTED" | null
    deadline?: string
}

export default function ContestTabs({
    contestId,
    questions,
    entryMode,
    voiceStatus,
    deadline,
}: ContestTabsProps) {
    const [activeTab, setActiveTab] = useState<"audio" | "questions">(
        entryMode ?? "audio"
    )

    const selected = entryMode !== null

    const statusText = voiceStatus === "APPROVED"
        ? "فایل صوتی شما تأیید شده است."
        : voiceStatus === "REJECTED"
            ? "فایل صوتی شما رد شده است."
            : "فایل صوتی شما در انتظار بررسی ادمین است."

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between text-sm">
                <button
                    type="button"
                    disabled={selected && entryMode !== "audio"}
                    onClick={() => setActiveTab("audio")}
                    className={`w-full pb-2 border-b ${activeTab === "audio"
                            ? "text-primary border-primary"
                            : "text-foreground-2 border-transparent"
                        } disabled:opacity-40`}
                >
                    ارسال صوت
                </button>

                <button
                    type="button"
                    disabled={selected && entryMode !== "questions"}
                    onClick={() => setActiveTab("questions")}
                    className={`w-full pb-2 border-b ${activeTab === "questions"
                            ? "text-primary border-primary"
                            : "text-foreground-2 border-transparent"
                        } disabled:opacity-40`}
                >
                    پاسخ به سؤالات
                </button>
            </div>

            {selected && (
                <div className="rounded-lg bg-primary/10 p-3 text-sm">
                    شما قبلاً روش شرکت در این مسابقه را انتخاب کرده‌اید.
                    امکان تغییر روش شرکت وجود ندارد.
                </div>
            )}

            <ol className="text-sm space-y-2">
                {activeTab === "audio" ? (
                    <>
                        <li>1. بعد از شنیدن کتاب، برداشت شخصی‌ات را آماده کن.</li>
                        <li>2. از یک بخش یا ایده‌ای بگو که بیشتر توجهت را جلب کرد.</li>
                        <li>3. برداشتت را در قالب یک فایل صوتی ۵ دقیقه‌ای ضبط کن.</li>
                        <li>4. فایل صوتی را از دستگاهت انتخاب کن.</li>
                        <li>5. بعد از بررسی نام فایل، دکمه ارسال را بزن.</li>
                        {deadline && <li>6. مهلت شرکت در مسابقه تا تاریخ {deadline} میباشد.</li>}
                    </>
                ) : (
                    <>
                        <li>1. بعد از شنیدن کتاب به پرسش‌ها پاسخ بده.</li>
                        <li>2. رای هر سؤال یک گزینه از چهار گزینه انتخاب کن.</li>
                        <li>3. برای پاسخ‌دادن می‌توانی به فصل‌های کتاب برگردی.</li>
                        <li>4. پیش از ارسال، همه پاسخ را مرور کن.</li>
                        <li>5. در پایان، دکمه ارسال پاسخ‌ها را بزن.</li>
                        {deadline && <li>6. مهلت شرکت در مسابقه تا تاریخ {deadline} میباشد.</li>}
                    </>
                )}
            </ol>

            {activeTab === "audio" ? (
                <div className="space-y-4">
                    {selected && (
                        <p className="text-sm text-foreground-2">
                            {statusText}
                        </p>
                    )}

                    <SendVoice contestId={contestId} />
                </div>
            ) : (
                <div className="space-y-4">
                    {entryMode === "questions" ? (
                        <p className="text-sm text-foreground-2">
                            پاسخ‌های شما قبلاً ثبت شده‌اند.
                        </p>
                    ) : (
                        <SendQuestions
                            contestId={contestId}
                            questions={questions}
                        />
                    )}
                </div>
            )}
        </div>
    )
}