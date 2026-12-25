import { getAudiobook, getBookChapters } from "@/data/book"
import { hasPurchasedBook } from "@/data/order"
import { getCurrentUser } from "@/lib/auth/session"
import { ArrowLeft, Gift } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import Image from "next/image"
import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ChapterPlayer } from "./chapter-player"
import EmptyState from "@/components/feedback/empty-state"

async function BookPlayer({
  params,
  searchParams,
}: {
  params: Promise<{ bookId: string }>
  searchParams: Promise<{ chapter?: string }>
}) {
  const [{ bookId }, { chapter: chapterId }] = await Promise.all([params, searchParams])

  const chapters = await getBookChapters(bookId)
  const initialIndex = Math.max(0, chapters.findIndex((c) => c.id === chapterId))


  const user = await getCurrentUser()
  if (!user) redirect("/login")

  const audioBook = await getAudiobook(bookId)
  if (!audioBook) notFound()

  // بررسی دسترسی در زمان درخواست (بیرون از کش)
  const canListen =
    user.role === "ADMIN" || (await hasPurchasedBook(user.id, bookId))
  if (!canListen) redirect(`/library/${bookId}`)

  return (
    <section className="pb-20">
      <div className="flex items-center gap-x-1 font-medium text-sm py-3">
        <a href={`/library/${bookId}`} className="text-foreground-2">
          کتاب صوتی
        </a>
        <HugeiconsIcon icon={ArrowLeft} className="size-4 text-foreground-2" />
        <span>{audioBook.title}</span>
      </div>

      <div className="mt-4 flex flex-col items-center gap-y-8">
        <div className="relative w-50 aspect-2/2.5 mx-auto">
          <Image src={audioBook.imageUrl} fill alt={audioBook.title} className="rounded-md object-cover" />
        </div>

        {chapters.length > 0 ? (
          <ChapterPlayer
            bookId={bookId}
            chapters={chapters}
            initialIndex={initialIndex}
            initialAutoPlay={Boolean(chapterId)}
            userId={user.id}
            bookTitle={audioBook.title}
          />
        ) : (
          <EmptyState title="فصل‌های این کتاب هنوز آماده نیستند" description="کتاب در کتابخانهٔ شما باقی می‌ماند. پس از انتشار فصل‌ها می‌توانید از همین صفحه گوش بدهید." href={`/library/${bookId}`} action="بازگشت به معرفی کتاب" />
        )}

        {/* Contest */}
        <div className="bg-primary/10 rounded-lg p-3 space-y-4">
          <div className="flex items-center gap-x-2">
            <div className="w-fit rounded-full p-1.5 bg-linear-to-b from-[#F9D5D9] to-[#FFF0F1]">
              <HugeiconsIcon icon={Gift} className="size-6 text-primary-hover" />
            </div>
            <span className="font-bold">مسابقه کتاب صوتی!</span>
          </div>
          <p className="text-sm leading-7 text-foreground-2">بعد از شنیدن، شرایط و مهلت مسابقهٔ جاری را ببینید. اگر کتاب شما مربوط به این دوره باشد، می‌توانید برداشتتان را بفرستید یا به سؤال‌ها پاسخ بدهید.</p>
          <Button>
            <Link href="/contest">
              شرایط شرکت در مسابقه
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export default BookPlayer
