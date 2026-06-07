import type { OperationRecord } from "../types";

interface OperationsTableProps {
  records: OperationRecord[];
  onToggleStar: (key: string) => void;
}

function sortRecords(records: OperationRecord[]): OperationRecord[] {
  return [...records].sort((a, b) => {
    if (a.starred !== b.starred) {
      return a.starred ? -1 : 1;
    }
    return 0;
  });
}

export function OperationsTable({ records, onToggleStar }: OperationsTableProps) {
  const sortedRecords = sortRecords(records);

  return (
    <div className="overflow-hidden rounded-lg border border-ink/10">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-ink/5">
          <tr>
            <th className="w-10 p-3"></th>
            <th className="p-3">模块</th>
            <th className="p-3">负责人</th>
            <th className="p-3">状态</th>
            <th className="p-3">指标</th>
          </tr>
        </thead>
        <tbody>
          {sortedRecords.map((record) => (
            <tr
              className={`border-t border-ink/10 transition-colors ${
                record.starred ? "bg-amber-50/50" : ""
              }`}
              key={record.key}
            >
              <td className="p-3">
                <button
                  type="button"
                  onClick={() => onToggleStar(record.key)}
                  className="flex h-6 w-6 items-center justify-center rounded transition-all hover:bg-ink/5"
                  aria-label={record.starred ? "取消星标" : "添加星标"}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill={record.starred ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`h-4 w-4 transition-colors ${
                      record.starred ? "text-amber-500" : "text-ink/30 hover:text-amber-400"
                    }`}
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </button>
              </td>
              <td className="p-3">{record.name}</td>
              <td className="p-3">{record.owner}</td>
              <td className="p-3">{record.status}</td>
              <td className="p-3">{record.metric}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
