import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { EmptyState } from './EmptyState';
import { ErrorState } from './ErrorState';
import { LoadingState } from './LoadingState';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  align?: 'left' | 'right';
  render: (row: T) => React.ReactNode;
}

export interface DataTableFilterOption {
  value: string;
  label: string;
}

interface DataTableProps<T> {
  rows: T[];
  columns: DataTableColumn<T>[];
  getRowKey: (row: T) => string;
  searchable?: boolean;
  searchFilter?: (row: T, query: string) => boolean;
  filterOptions?: DataTableFilterOption[];
  activeFilter?: string;
  onFilterChange?: (value: string) => void;
  onRowClick?: (row: T) => void;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
  surface?: 'dark' | 'light';
}

export function DataTable<T>({
  rows,
  columns,
  getRowKey,
  searchable = false,
  searchFilter,
  filterOptions,
  activeFilter,
  onFilterChange,
  onRowClick,
  loading = false,
  error = null,
  onRetry,
  emptyTitle,
  emptyDescription,
  surface = 'dark',
}: DataTableProps<T>) {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');

  const filteredRows = useMemo(() => {
    if (!searchable || !query.trim() || !searchFilter) return rows;
    const normalized = query.trim().toLowerCase();
    return rows.filter((row) => searchFilter(row, normalized));
  }, [rows, searchable, query, searchFilter]);

  const isLight = surface === 'light';

  if (loading) {
    return <LoadingState surface={surface} />;
  }

  if (error) {
    return <ErrorState description={error} onRetry={onRetry} surface={surface} />;
  }

  return (
    <div className="space-y-4">
      {(searchable || (filterOptions && filterOptions.length > 0)) && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {searchable && (
            <div className="relative w-full sm:max-w-xs">
              <Search
                className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${
                  isLight ? 'text-slate-400' : 'text-[#8292A8]'
                }`}
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.common.searchPlaceholder}
                aria-label={t.common.searchPlaceholder}
                className={`w-full pl-9 pr-3 py-2 text-sm rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-[#1677FF] ${
                  isLight
                    ? 'bg-white border-slate-300 text-[#080F1D] placeholder:text-slate-400'
                    : 'bg-[#080F1D] border-[#1E3354] text-white placeholder:text-[#8292A8]'
                }`}
              />
            </div>
          )}

          {filterOptions && filterOptions.length > 0 && onFilterChange && (
            <div
              className={`inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border ${
                isLight
                  ? 'bg-slate-100 border-slate-200'
                  : 'bg-[#080F1D] border-[#1E3354]'
              }`}
              role="group"
            >
              {filterOptions.map((opt) => {
                const active = activeFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onFilterChange(opt.value)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#1677FF] text-white'
                        : isLight
                          ? 'text-slate-600 hover:text-[#080F1D]'
                          : 'text-[#8292A8] hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {filteredRows.length === 0 ? (
        <EmptyState
          title={emptyTitle ?? t.common.noResults}
          description={emptyDescription ?? t.common.noResultsDesc}
          surface={surface}
        />
      ) : (
        <div
          className={`rounded-xl border overflow-hidden ${
            isLight
              ? 'bg-white border-slate-200'
              : 'bg-[#111E32] border-[#1E3354]'
          }`}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr
                  className={`border-b text-xs font-semibold ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-600'
                      : 'bg-[#080F1D]/70 border-[#1E3354] text-[#8292A8]'
                  }`}
                >
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      scope="col"
                      className={`px-4 py-3 whitespace-nowrap ${
                        col.align === 'right' ? 'text-right' : 'text-left'
                      }`}
                    >
                      {col.header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody
                className={`divide-y text-sm ${
                  isLight ? 'divide-slate-100' : 'divide-[#1E3354]'
                }`}
              >
                {filteredRows.map((row) => (
                  <tr
                    key={getRowKey(row)}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    className={`transition-colors ${
                      onRowClick ? 'cursor-pointer' : ''
                    } ${
                      isLight
                        ? 'hover:bg-slate-50 text-[#080F1D]'
                        : 'hover:bg-[#162742] text-slate-100'
                    }`}
                  >
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={`px-4 py-3.5 whitespace-nowrap tabular-nums ${
                          col.align === 'right' ? 'text-right' : 'text-left'
                        }`}
                      >
                        {col.render(row)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
