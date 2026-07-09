export default function Location() {
  return (
    <section id="location" className="relative w-full py-24 md:py-32">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[28px] px-6">
        <img
          src="https://picsum.photos/seed/athar-diriyah/1800/1000"
          alt="حي تاريخي في الدرعية"
          className="h-[420px] w-full rounded-[28px] object-cover sepia-[.18] saturate-[1.05] md:h-[560px]"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-[28px] bg-bg/35 px-6 text-center">
          <p className="font-display max-w-xl text-xl leading-loose text-text md:text-2xl">
            أثر يقع داخل حي تاريخي في الدرعية، على أطراف وادي حنيفة، حيث الطين
            والنخيل يرويان القصة قبل أي كلمة.
          </p>
          <p className="mt-6 text-xs tracking-[0.25em] text-muted">
            24.7386° N&nbsp;&nbsp;&nbsp;46.5761° E
          </p>
        </div>
      </div>
    </section>
  );
}
