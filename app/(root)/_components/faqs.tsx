import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { getFaqs } from "@/data/home-content"

export type FaqItem = {
    id: string
    question: string
    answer: string
}

export default async function Faqs() {
    const faqs: FaqItem[] = await getFaqs()
    if (faqs.length === 0) return null

    return (
        <section id="questions" className="mx-auto max-w-3xl space-y-5">
            <div className="section-heading flex justify-center">
                <h2>پرسش‌های متداول</h2>
            </div>
            <Accordion className="gap-3">
                {faqs.map((faq) =>
                    <AccordionItem key={faq.id} value={faq.id} className="rounded-xl border border-gray-middle px-5">
                        <AccordionTrigger className="py-4 text-base font-medium">{faq.question}</AccordionTrigger>
                        <AccordionContent className="pb-4">
                            <p className="text-sm leading-8 text-foreground-2">{faq.answer}</p>
                        </AccordionContent>
                    </AccordionItem>
                )}
            </Accordion>
        </section>
    )
}
