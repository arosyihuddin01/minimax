// Skeleton Loading Components untuk dark theme trading app

export function SkeletonCard() {
  return (
    <div className="bg-[#181818] border border-gray-800 rounded-2xl p-6 animate-pulse">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="h-5 bg-gray-800 rounded w-32 mb-2"></div>
          <div className="h-4 bg-gray-800 rounded w-24"></div>
        </div>
        <div className="h-6 bg-gray-800 rounded-full w-16"></div>
      </div>
      
      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between">
          <div className="h-4 bg-gray-800 rounded w-24"></div>
          <div className="h-4 bg-gray-800 rounded w-16"></div>
        </div>
        <div className="flex items-center justify-between">
          <div className="h-4 bg-gray-800 rounded w-20"></div>
          <div className="h-4 bg-gray-800 rounded w-16"></div>
        </div>
        <div className="flex items-center justify-between">
          <div className="h-4 bg-gray-800 rounded w-28"></div>
          <div className="h-4 bg-gray-800 rounded w-20"></div>
        </div>
      </div>
      
      <div className="flex items-center gap-2 pt-4 border-t border-gray-800">
        <div className="flex-1 h-9 bg-gray-800 rounded-lg"></div>
        <div className="h-9 w-9 bg-gray-800 rounded-lg"></div>
        <div className="h-9 w-9 bg-gray-800 rounded-lg"></div>
      </div>
    </div>
  )
}

export function SkeletonTable() {
  return (
    <div className="bg-[#181818] border border-gray-800 rounded-2xl overflow-hidden animate-pulse">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#101010] border-b border-gray-800">
            <tr>
              {[1, 2, 3, 4, 5].map((i) => (
                <th key={i} className="px-6 py-4">
                  <div className="h-3 bg-gray-800 rounded w-24"></div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {[1, 2, 3, 4, 5].map((i) => (
              <tr key={i}>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-800 rounded-lg"></div>
                    <div className="h-4 bg-gray-800 rounded w-32"></div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 bg-gray-800 rounded w-48"></div>
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 bg-gray-800 rounded w-24"></div>
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="h-6 bg-gray-800 rounded-full w-20 mx-auto"></div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <div className="h-9 w-9 bg-gray-800 rounded-lg"></div>
                    <div className="h-9 w-9 bg-gray-800 rounded-lg"></div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function SkeletonStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="bg-[#181818] border border-gray-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="h-4 bg-gray-800 rounded w-24"></div>
            <div className="w-10 h-10 bg-gray-800 rounded-lg"></div>
          </div>
          <div className="h-8 bg-gray-800 rounded w-32 mb-2"></div>
          <div className="h-3 bg-gray-800 rounded w-20"></div>
        </div>
      ))}
    </div>
  )
}

export function SkeletonList() {
  return (
    <div className="space-y-4 animate-pulse">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="bg-[#181818] border border-gray-800 rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            <div className="w-12 h-12 bg-gray-800 rounded-lg"></div>
            <div className="flex-1">
              <div className="h-4 bg-gray-800 rounded w-48 mb-2"></div>
              <div className="h-3 bg-gray-800 rounded w-32"></div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-9 w-20 bg-gray-800 rounded-lg"></div>
            <div className="h-9 w-9 bg-gray-800 rounded-lg"></div>
          </div>
        </div>
      ))}
    </div>
  )
}
