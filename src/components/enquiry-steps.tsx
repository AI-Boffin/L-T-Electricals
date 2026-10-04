export function EnquirySteps() {
  return <section aria-labelledby="enquiry-steps-title" className="py-10 sm:py-14">
    <div className="mx-auto max-w-7xl px-6 sm:px-8">
      <div className="rounded-[2rem] border border-[#ffd33d]/25 bg-[#ffd33d]/6 p-7 sm:p-10">
        <p className="section-label">A straightforward service</p>
        <h2 id="enquiry-steps-title" className="mt-4 font-heading text-3xl font-semibold sm:text-4xl">From your first call to the finished job.</h2>
        <ol className="mt-8 grid gap-7 md:grid-cols-3">
          {[
            ["Tell Liam what you need", "Share your postcode, a few details and any useful photos. Small jobs and larger projects are welcome."],
            ["Talk through the options", "Liam will discuss your property, requirements and budget, with honest advice on the work involved."],
            ["Get the work done properly", "A personal, professional approach, clear communication and care for your home or business."],
          ].map(([title, description], index) => <li key={title} className="flex items-start gap-4"><span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#ffd33d] font-heading text-lg font-bold text-[#0c1a4b]">{index + 1}</span><div><h3 className="font-heading text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-7 text-white/80">{description}</p></div></li>)}
        </ol>
      </div>
    </div>
  </section>;
}
