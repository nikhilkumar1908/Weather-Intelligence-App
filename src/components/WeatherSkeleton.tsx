export default function WeatherSkeleton() {
  return (
    <div className="space-y-8 animate-pulse" id="weather-skeleton">
      {/* Current Weather Skeleton */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-2">
            <div className="h-8 w-48 bg-slate-200 rounded-lg"></div>
            <div className="h-4 w-32 bg-slate-200 rounded-lg"></div>
          </div>
          <div className="h-6 w-24 bg-slate-200 rounded-lg"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-50">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-slate-200 rounded-2xl"></div>
            <div className="space-y-2">
              <div className="h-10 w-20 bg-slate-200 rounded-lg"></div>
              <div className="h-4 w-16 bg-slate-200 rounded-lg"></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:col-span-2">
            <div className="bg-slate-50 rounded-2xl p-4 space-y-2">
              <div className="h-4 w-16 bg-slate-200 rounded-lg"></div>
              <div className="h-6 w-24 bg-slate-200 rounded-lg"></div>
            </div>
            <div className="bg-slate-50 rounded-2xl p-4 space-y-2">
              <div className="h-4 w-16 bg-slate-200 rounded-lg"></div>
              <div className="h-6 w-24 bg-slate-200 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations Skeleton */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
        <div className="h-6 w-56 bg-slate-200 rounded-lg mb-2"></div>
        <div className="space-y-3">
          <div className="h-12 bg-slate-50 rounded-2xl w-full"></div>
          <div className="h-12 bg-slate-50 rounded-2xl w-full"></div>
        </div>
      </div>

      {/* Forecast Skeleton */}
      <div className="space-y-4">
        <div className="h-6 w-40 bg-slate-200 rounded-lg mb-2"></div>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4">
          {Array.from({ length: 7 }).map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col items-center space-y-3"
            >
              <div className="h-4 w-12 bg-slate-200 rounded-lg"></div>
              <div className="w-10 h-10 bg-slate-200 rounded-full"></div>
              <div className="h-5 w-16 bg-slate-200 rounded-lg"></div>
              <div className="h-3 w-10 bg-slate-200 rounded-lg"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
