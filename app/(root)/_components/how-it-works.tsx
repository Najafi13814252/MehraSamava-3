import { BookHeadphonesIcon, BookOpen02Icon, ChampionIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

export default function HowItWorks() {
    return (
        <section className="space-y-6">
            <div className="section-heading flex justify-center">
                <h2>سه قدم تا همراهی با کتاب</h2>
            </div>
            <ul className="grid gap-4 md:grid-cols-3">
                <li className="flex flex-col justify-center items-center gap-y-2">
                    <div className="bg-primary rounded-full p-2">
                        <HugeiconsIcon icon={BookOpen02Icon} className="size-8 p-0.5 text-white" />
                    </div>
                    <h3 className="font-bold">کتابتان را انتخاب کنید</h3>
                    <p className="text-sm leading-7 text-foreground-2">معرفی، گوینده، مدت و قیمت کتاب‌ها را ببینید.</p>
                    <svg
                        viewBox="0 0 300 120"
                        className="w-36 max-w-3xs rotate-90 mx-auto mt-8 mb-6 relative left-5 sm:hidden"
                        fill="none"
                    >
                        <path
                            d="M 10 100 C 80 0, 220 0, 290 100"
                            stroke="#767676"
                            strokeWidth="1"
                            strokeDasharray="25 25"
                            strokeLinecap="round"
                        />
                    </svg>
                </li>
                <li className="flex flex-col justify-center items-center gap-y-2">
                    <div className="bg-primary rounded-full p-2">
                        <HugeiconsIcon icon={BookHeadphonesIcon} className="size-8 p-0.5 text-white" />
                    </div>
                    <h3 className="font-bold">در مسیر گوش بدهید</h3>
                    <p className="text-sm leading-7 text-foreground-2">بعد از خرید، فصل‌های کتاب در کتابخانهٔ شما هستند.</p>
                    <svg
                        viewBox="0 0 300 120"
                        className="w-36 max-w-3xs -rotate-90 mx-auto mt-8 mb-6 relative right-5 sm:hidden"
                        fill="none"
                    >
                        <path
                            d="M 10 100 C 80 0, 220 0, 290 100"
                            stroke="#767676"
                            strokeWidth="1"
                            strokeDasharray="25 25"
                            strokeLinecap="round"
                        />
                    </svg>
                </li>
                <li className="flex flex-col justify-center items-center space-y-2">
                    <div className="bg-primary rounded-full p-2">
                        <HugeiconsIcon icon={ChampionIcon} className="size-8 p-0.5 text-white" />
                    </div>
                    <h3 className="font-bold">در مسابقه شرکت کنید</h3>
                    <p className="text-sm leading-7 text-foreground-2">شرایط دوره را ببینید و روش شرکتتان را انتخاب کنید.</p>
                </li>
            </ul>
        </section>
    )
}
