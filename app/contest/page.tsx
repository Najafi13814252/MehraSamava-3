import { Suspense } from "react"

import ContestContent from "./_components/contest-content"

function ContestLoading() {
    return (
        <div className="rounded-lg border border-gray-middle p-5 text-center">
            در حال دریافت اطلاعات مسابقه...
        </div>
    )
}

async function ContestPage() {
    return (
        <section className="space-y-6">
            <Suspense fallback={<ContestLoading />}>
                <ContestContent />
            </Suspense>
        </section>
    )
}

export default ContestPage
