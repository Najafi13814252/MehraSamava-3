
import { getMyLibraryBooks } from "@/data/users";
import { formatDuration } from "@/lib/audio";
import {
    Clock,
    HeadphonesIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";

const numberFormatter = new Intl.NumberFormat("fa-IR");

export default async function UserLibrary() {
    const books = await getMyLibraryBooks();

    if (!books) {
        return (
            <section className="py-6">
                <h1 className="font-bold">کتاب‌های خریداری شده</h1>

                <p className="py-10 text-center text-sm text-gray-500">
                    برای مشاهده کتابخانه ابتدا وارد حساب کاربری شوید.
                </p>
                <Link href="/login" className="inline-flex min-h-11 items-center px-4 text-sm text-primary">ورود و مشاهده کتابخانه</Link>
            </section>
        );
    }

    return (
        <section className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h1 className="font-bold">کتاب‌های خریداری شده</h1>

                <span className="text-xs text-gray-500">
                    {numberFormatter.format(books.length)} کتاب
                </span>
            </div>

            {books.length === 0 ? (
                <div className="rounded-xl border border-gray-light px-4 py-10 text-center">
                    <HugeiconsIcon
                        icon={HeadphonesIcon}
                        className="mx-auto mb-4 size-10 text-gray-400"
                    />

                    <p className="font-medium">
                        کتابخانه شما خالی است
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                        بعد از خرید کتاب صوتی، آن را در این قسمت مشاهده می‌کنید.
                    </p>

                    <Link
                        href="/library"
                        className="mt-5 inline-flex rounded-lg bg-primary px-5 py-2.5 text-sm text-white"
                    >
                        مشاهده کتاب‌های صوتی
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 divide-y divide-gray-light min-[400px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {books.map((book) => (
                        <Link
                            key={book.id}
                            href={`/library/${book.id}/listen`}
                            className="flex items-center gap-x-2 py-5"
                        >
                            <div className="relative w-20 aspect-3/3.5 overflow-hidden rounded-lg">
                                <Image
                                    src={book.imageUrl}
                                    alt={book.title}
                                    fill
                                    sizes="(max-width: 640px) 50vw, 200px"
                                    className="object-cover"
                                />
                            </div>

                            <div className="space-y-2 pt-3">
                                <p className="line-clamp-2 text-sm font-bold">
                                    {book.title}
                                </p>

                                <div className="text-sm text-foreground-2 flex items-center gap-x-1">
                                    <HugeiconsIcon icon={Clock} className="size-3.5"/>
                                    <span>{formatDuration(book.durationSec)}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </section>
    );
}
