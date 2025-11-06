'use client'

import { HTMLAttributes, ReactNode } from 'react'

interface Column {
  key: string
  title: string
  width?: string
  align?: 'left' | 'center' | 'right'
  render?: (value: any, record: any) => ReactNode
}

interface DataTableProps extends HTMLAttributes<HTMLDivElement> {
  columns: Column[]
  data: any[]
  loading?: boolean
  emptyMessage?: string
}

export default function DataTable({
  columns,
  data,
  loading = false,
  emptyMessage = 'No data available',
  className = '',
  ...props
}: DataTableProps) {
  if (loading) {
    return (
      <div className={`data-table ${className}`} {...props}>
        <div className="p-12 text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-2 border-accent-primary border-t-transparent"></div>
          <p className="text-text-secondary mt-4">Loading...</p>
        </div>
      </div>
    )
  }

  if (!data || data.length === 0) {
    return (
      <div className={`data-table ${className}`} {...props}>
        <div className="p-12 text-center">
          <p className="text-text-tertiary">{emptyMessage}</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`data-table overflow-hidden ${className}`} {...props}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`text-xs font-semibold text-text-secondary uppercase tracking-wider ${
                    column.align === 'right' ? 'text-right' : 
                    column.align === 'center' ? 'text-center' : 'text-left'
                  }`}
                  style={{ width: column.width }}
                >
                  {column.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {data.map((record, index) => (
              <tr 
                key={record.id || index} 
                className="hover:bg-bg-interactive transition duration-200"
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`text-sm ${
                      column.align === 'right' ? 'text-right' : 
                      column.align === 'center' ? 'text-center' : 'text-left'
                    }`}
                  >
                    {column.render 
                      ? column.render(record[column.key], record)
                      : record[column.key]
                    }
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}