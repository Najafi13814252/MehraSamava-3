
"use client"

import { useState } from "react"

import ContestSuccessSheet from "@/components/custom/contest-success-sheet"
import { Button } from "@/components/ui/button"
import { errorMessage } from "@/lib/ui-error"
import { Mic01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { useRouter } from "next/navigation"

export default function SendVoice({
    contestId,
}: {
    contestId: string
}) {
    const [file, setFile] = useState<File | null>(null)
    const [uploading, setUploading] = useState(false)
    const [sheetOpen, setSheetOpen] = useState(false)
    const [message, setMessage] = useState("")
    const [error, setError] = useState("")
    const router = useRouter()

    async function submit() {
        if (!file) {
            setError("ابتدا فایل صوتی را انتخاب کنید.")
            return
        }

        setError("")
        setUploading(true)

        try {
            const form = new FormData()
            form.append("file", file)

            const response = await fetch(
                `/api/contests/${contestId}/voice`,
                {
                    method: "POST",
                    body: form,
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(
                    data.message ?? "خطا در ارسال فایل صوتی."
                )
            }

            setMessage(data.message ?? "")
            setFile(null)
            setSheetOpen(true)
        } catch (e) {
            const text = errorMessage(e, "ارتباط برقرار نشد. فایل انتخاب‌شده حفظ شده است؛ دوباره تلاش کنید.")

            if (text.includes("قبلاً")) {
                router.push("/contest/entered")
                return
            }

            setError(text)
        } finally {
            setUploading(false)
        }
    }

    return (
        <div className="space-y-4">
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-primary rounded-lg focus-within:outline-2 focus-within:outline-primary py-4 cursor-pointer hover:bg-muted/50 transition">
                <div className="flex items-center gap-x-2 text-primary">
                    <HugeiconsIcon
                        icon={Mic01Icon}
                        className="size-5"
                    />

                    <span className="text-sm font-bold">
                        انتخاب فایل صوتی
                    </span>
                </div>

                <input
                    type="file"
                    accept="audio/mpeg,audio/wav,audio/mp4,audio/x-m4a"
                    className="sr-only"
                    disabled={uploading}
                    onChange={(e) => {
                        const selected =
                            e.target.files?.[0] ?? null

                        e.target.value = ""

                        setError("")
                        setFile(selected)
                    }}
                />
            </label>

            {file && (
                <div className="bg-muted rounded-lg p-3 space-y-1">
                    <p className="text-sm font-medium break-all">
                        {file.name}
                    </p>

                    <p className="text-xs text-muted-foreground">
                        حجم فایل:{" "}
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                </div>
            )}

            {error && (
                <p role="alert" className="text-sm text-red-500">
                    {error}
                </p>
            )}

            <ContestSuccessSheet
                open={sheetOpen}
                onOpenChange={setSheetOpen}
                variant="audio"
                message={message}
            />

            <div className="fixed bottom-0 right-0 w-full p-4 bg-white">
                <div className="flex flex-col items-center gap-y-2">
                    <span className="text-center text-foreground-2 text-xs">پس از ثبت، امکان تغییر روش شرکت وجود ندارد.</span>
                    <Button
                        className="w-full"
                        onClick={submit}
                        disabled={!file || uploading}
                    >
                        {uploading
                            ? "در حال ارسال..."
                            : "ارسال فایل صوتی"}
                    </Button>
                </div>
            </div>
        </div>
    )
}
