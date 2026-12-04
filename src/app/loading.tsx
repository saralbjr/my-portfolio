export default function Loading() {
  return (
    <div className="container-x pb-24 pt-12 md:pt-20" aria-busy="true" aria-label="Loading page">
      <div className="max-w-3xl space-y-5">
        <div className="skeleton h-3 w-40" />
        <div className="skeleton h-12 w-full" />
        <div className="skeleton h-12 w-3/4" />
        <div className="skeleton mt-6 h-4 w-2/3" />
        <div className="flex gap-3 pt-6">
          <div className="skeleton h-11 w-36 rounded-[10px]" />
          <div className="skeleton h-11 w-28 rounded-[10px]" />
        </div>
      </div>
    </div>
  );
}
