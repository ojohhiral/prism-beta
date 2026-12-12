export function DiagnosisSkeleton() {
  return (
    <div aria-busy="true" aria-label="Analyzing organizational impact" className="space-y-8 animate-pulse">
      <div>
        <div className="h-7 w-48 rounded-lg bg-[#123A34] mb-5" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
          {["border-t-[#52DCE3]/50", "border-t-[#C8F94C]/50", "border-t-[#DF7C5B]/50"].map(
            (borderClass, idx) => (
              <div
                key={idx}
                className={`rounded-2xl bg-[#08201E] border border-[#18423D] border-t-2 ${borderClass} p-6 space-y-5`}
              >
                <div className="h-5 w-28 rounded bg-[#123A34]" />
                <div className="space-y-2.5 pt-2">
                  <div className="h-3 w-32 rounded bg-[#10332E]" />
                  <div className="h-4 w-full rounded bg-[#10332E]" />
                  <div className="h-4 w-11/12 rounded bg-[#10332E]" />
                  <div className="h-4 w-3/4 rounded bg-[#10332E]" />
                </div>
                <div className="space-y-2.5 pt-4 border-t border-[#143934]">
                  <div className="h-3 w-28 rounded bg-[#10332E]" />
                  <div className="h-4 w-full rounded bg-[#10332E]" />
                  <div className="h-4 w-10/12 rounded bg-[#10332E]" />
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {/* Tangible Manifestations skeleton */}
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="h-7 w-56 rounded-lg bg-[#123A34]" />
          <div className="h-4 w-80 max-w-full rounded bg-[#10332E]" />
        </div>
        <div className="rounded-2xl bg-[#08201E] border border-[#18423D] border-t-2 border-t-[#52DCE3]/50 p-6 space-y-5">
          <div className="h-5 w-28 rounded bg-[#123A34]" />
          <div className="grid grid-cols-1 md:grid-cols-[220px_24px_1fr] gap-4 pt-2">
            <div className="space-y-2">
              <div className="h-3 w-28 rounded bg-[#10332E]" />
              <div className="h-5 w-44 rounded bg-[#123A34]" />
            </div>
            <div className="hidden md:block h-4 w-4 rounded bg-[#10332E] mt-3" />
            <div className="space-y-2.5">
              <div className="h-4 w-full rounded bg-[#10332E]" />
              <div className="h-4 w-5/6 rounded bg-[#10332E]" />
              <div className="h-3 w-64 rounded bg-[#123A34]" />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-[#08201E] border border-[#C8F94C]/25 p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-full bg-[#123A34]" />
          <div className="space-y-2">
            <div className="h-3 w-24 rounded bg-[#123A34]" />
            <div className="h-6 w-56 rounded bg-[#123A34]" />
          </div>
        </div>
        <div className="space-y-2.5 sm:ml-[60px] pt-2">
          <div className="h-4 w-full rounded bg-[#10332E]" />
          <div className="h-4 w-11/12 rounded bg-[#10332E]" />
          <div className="h-4 w-4/5 rounded bg-[#10332E]" />
        </div>
      </div>

      <div className="rounded-2xl bg-[#08201E] border border-[#18423D] p-6 sm:p-8 space-y-4">
        <div className="h-6 w-60 rounded bg-[#123A34]" />
        <div className="h-4 w-full rounded bg-[#10332E]" />
        <div className="rounded-xl bg-[#051614] border border-[#163D38] p-5 space-y-2.5">
          <div className="h-3 w-24 rounded bg-[#10332E]" />
          <div className="h-4 w-full rounded bg-[#0E2E2A]" />
          <div className="h-4 w-11/12 rounded bg-[#0E2E2A]" />
          <div className="h-4 w-9/12 rounded bg-[#0E2E2A]" />
        </div>
      </div>
    </div>
  );
}
