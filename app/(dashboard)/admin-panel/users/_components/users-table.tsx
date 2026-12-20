import Form from "next/form"
import Link from "next/link"
import { getUsers } from "@/data/users"
import { fa, formatDateTime, normalizeDigits, parsePage } from "@/lib/format"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import Badge from "@/app/(dashboard)/_components/badge"
import EmptyState from "@/components/feedback/empty-state"
import { getCurrentUser } from "@/lib/auth/session"
import RoleSelect from "./role-select"

const basePath = "/admin-panel/users"

function pageHref(page: number, q: string) {
    const sp = new URLSearchParams()
    if (q) sp.set("q", q)
    sp.set("page", String(page))
    return `${basePath}?${sp.toString()}`
}

function getPageNumbers(page: number, totalPages: number): (number | "ellipsis")[] {
    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, i) => i + 1)
    }

    const pages: (number | "ellipsis")[] = [1]
    const start = Math.max(2, page - 1)
    const end = Math.min(totalPages - 1, page + 1)

    if (start > 2) pages.push("ellipsis")
    for (let p = start; p <= end; p++) pages.push(p)
    if (end < totalPages - 1) pages.push("ellipsis")

    pages.push(totalPages)
    return pages
}

export default async function UsersTable({
    searchParams,
}: {
    searchParams: Promise<{ q?: string; page?: string }>
}) {
    const sp = await searchParams
    const q = normalizeDigits((sp.q ?? "").trim())
    const page = parsePage(sp.page)

    const { total, totalPages, users } = await getUsers({ q, page })
    const currentUser = await getCurrentUser()

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <Form action={basePath} className="flex w-full flex-wrap gap-2 sm:w-auto">
                    <Input
                        name="q"
                        defaultValue={q}
                        placeholder="جست‌وجوی نام یا شماره موبایل"
                        aria-label="جست‌وجوی کاربران"
                        className="w-full bg-white sm:w-72"
                    />
                    <Button type="submit">جست‌وجو</Button>
                </Form>
                <p className="text-xs text-foreground-2">{fa(total)} کاربر</p>
            </div>

            <div className="rounded-lg border border-gray-middle bg-white">
                <Table>
                    <TableHeader className="bg-gray-light text-foreground-2">
                        <TableRow>
                            <TableHead className="px-4 py-3 text-start">نام</TableHead>
                            <TableHead className="px-4 py-3 text-start">موبایل</TableHead>
                            <TableHead className="px-4 py-3 text-start">عضویت</TableHead>
                            <TableHead className="px-4 py-3 text-start">نقش</TableHead>
                            <TableHead className="px-4 py-3 text-start">خرید موفق</TableHead>
                            <TableHead className="px-4 py-3" />
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="p-4">
                                    <EmptyState
                                        title="موردی یافت نشد."
                                        description="هنوز رکوردی برای نمایش در این فهرست وجود ندارد. اگر جست‌وجو کرده‌اید، عبارت یا فیلتر را تغییر دهید."
                                    />
                                </TableCell>
                            </TableRow>
                        ) : (
                            users.map((u) => {
                                const paid = u.orders.filter((o) => o.status === "PAID")
                                const sum = paid.reduce((s, o) => s + o.amount, 0)

                                return (
                                    <TableRow key={u.id}>
                                        <TableCell className="px-4 py-3">{u.name}</TableCell>
                                        <TableCell className="px-4 py-3">
                                            <span dir="ltr">{u.mobile}</span>
                                        </TableCell>
                                        <TableCell className="px-4 py-3">
                                            {formatDateTime(u.createdAt)}
                                        </TableCell>
                                        <TableCell className="px-4 py-3">
                                            <RoleSelect
                                                userId={u.id}
                                                role={u.role}
                                                disabled={u.id === currentUser?.id}
                                            />
                                        </TableCell>
                                        <TableCell className="px-4 py-3">
                                            {paid.length === 0 ? (
                                                <Badge>ندارد</Badge>
                                            ) : (
                                                <Badge tone="success">
                                                    {fa(paid.length)} سفارش · {fa(sum)} تومان
                                                </Badge>
                                            )}
                                        </TableCell>
                                        <TableCell className="px-4 py-3">
                                            <div className="flex justify-end">
                                                <Link href={`${basePath}/${u.id}`}>
                                                    <Button variant="user">جزئیات</Button>
                                                </Link>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )
                            })
                        )}
                    </TableBody>
                </Table>
            </div>

            {totalPages > 1 && (
                <div className="flex items-center justify-between gap-3">
                    <span className="text-xs text-foreground-2">
                        صفحه‌ی {fa(page)} از {fa(totalPages)}
                    </span>
                    <Pagination className="mx-0 w-auto" aria-label="صفحه‌بندی">
                        <PaginationContent>
                            <PaginationItem>
                                {page > 1 ? (
                                    <PaginationPrevious
                                        href={pageHref(page - 1, q)}
                                        text="قبلی"
                                        aria-label="صفحه‌ی قبلی"
                                    />
                                ) : (
                                    <PaginationPrevious
                                        text="قبلی"
                                        aria-disabled="true"
                                        aria-label="صفحه‌ی قبلی"
                                        className="pointer-events-none opacity-50"
                                    />
                                )}
                            </PaginationItem>
                            {getPageNumbers(page, totalPages).map((p, i) => (
                                <PaginationItem key={p === "ellipsis" ? `ellipsis-${i}` : p}>
                                    {p === "ellipsis" ? (
                                        <PaginationEllipsis />
                                    ) : (
                                        <PaginationLink
                                            href={pageHref(p, q)}
                                            isActive={p === page}
                                            aria-label={`صفحه‌ی ${fa(p)}`}
                                        >
                                            {fa(p)}
                                        </PaginationLink>
                                    )}
                                </PaginationItem>
                            ))}
                            <PaginationItem>
                                {page < totalPages ? (
                                    <PaginationNext
                                        href={pageHref(page + 1, q)}
                                        text="بعدی"
                                        aria-label="صفحه‌ی بعدی"
                                    />
                                ) : (
                                    <PaginationNext
                                        text="بعدی"
                                        aria-disabled="true"
                                        aria-label="صفحه‌ی بعدی"
                                        className="pointer-events-none opacity-50"
                                    />
                                )}
                            </PaginationItem>
                        </PaginationContent>
                    </Pagination>
                </div>
            )}
        </div>
    )
}
