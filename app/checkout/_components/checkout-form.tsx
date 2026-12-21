"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/cn"
import { errorMessage } from "@/lib/ui-error"

type Method = "mehra" | "online"

const methods: {
    id: Method
    title: string
    description: string
}[] = [
        {
            id: "mehra",
            title: "پرداخت با مهراکارت",
            description: "پرداخت آسان با مهرا",
        },
        {
            id: "online",
            title: "پرداخت آنلاین",
            description: "خرید از طریق کارت‌های بانکی",
        },
    ]

    interface CheckoutFormProps {
        totalPrice: number
    }

function CheckoutForm({totalPrice}: CheckoutFormProps) {
    const [method, setMethod] = useState<Method | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    async function handleConfirm() {
        if (!method || loading) return

        setError("")
        setLoading(true)

        try {
            const response = await fetch("/api/payments", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ method }),
            })

            const result = await response.json().catch(() => null)

            if (!response.ok || !result?.paymentUrl) {
                throw new Error(
                    result?.message || "خطا در ایجاد پرداخت"
                )
            }

            window.location.assign(result.paymentUrl)
        } catch (err) {
            setError(
                errorMessage(err, "ارتباط با سرویس پرداخت برقرار نشد. اتصال را بررسی و دوباره تلاش کنید.")
            )
            setLoading(false)
        }
    }

    return (
        <>
            <section className="space-y-3">
                <h2 className="font-bold">روش پرداخت</h2>

                {methods.map((item) => (
                    <label
                        key={item.id}
                        className={cn(
                            "flex items-center gap-x-3 rounded-lg border bg-white p-3 transition-colors cursor-pointer",
                            method === item.id
                                ? "border-primary"
                                : "border-gray-middle",
                            loading && "pointer-events-none opacity-60"
                        )}
                    >
                        {item.id === "mehra" ? (
                            <Image
                                src="/mehra-logo.svg"
                                width={40}
                                height={40}
                                alt="مهراکارت"
                            />
                        ) : (
                            <Image
                                src="/sep-logo.png"
                                width={40}
                                height={40}
                                alt="sep"
                            />
                        )}

                        <div className="flex-1">
                            <p className="text-sm font-bold">
                                {item.title}
                            </p>

                            <p className="text-xs text-foreground-2">
                                {item.description}
                            </p>
                        </div>

                        <input
                            type="radio"
                            name="method"
                            value={item.id}
                            checked={method === item.id}
                            disabled={loading}
                            onChange={() => setMethod(item.id)}
                            className="size-5 accent-primary"
                        />
                    </label>
                ))}

                {error && (
                    <p role="alert" className="text-sm text-red-500">
                        {error}
                    </p>
                )}
            </section>

            <section className="fixed right-0 bottom-0 p-4 w-full space-y-4 border-t border-t-gray-middle">
                <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground-2">قابل پرداخت</span>
                    <span className="font-bold">{totalPrice.toLocaleString('fa-ir')} تومان</span>
                </div>
                <div className="w-full flex items-center gap-x-2 justify-center">
                    <Button
                    onClick={handleConfirm}
                    disabled={!method || loading}
                    className="flex-1 py-3 w-1/2 disabled:opacity-50"
                >
                    {loading ? "در حال انتقال..." : "پرداخت"}
                </Button>

                <Button variant="outline" className="w-1/2">
                    <Link
                        href="/cart"
                        aria-disabled={loading}
                        className={cn(

                            "flex-1 py-3 text-center",
                            loading && "pointer-events-none opacity-50"
                        )}
                    >
                        بازگشت به سبد
                    </Link>
                </Button>
                </div>
            </section>
        </>
    )
}

export default CheckoutForm
