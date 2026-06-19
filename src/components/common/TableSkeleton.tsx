// Shared loading skeleton for tables (tables.md Rule 3).
// Renders a <tbody> of shimmer rows matching the column count and page size so
// the table keeps its structure and avoids layout shift while data loads.

interface TableSkeletonProps {
    /** Number of columns to render per row. */
    columns: number;
    /** Number of skeleton rows — should match the current pageSize. */
    rows?: number;
}

const TableSkeleton = ({ columns, rows = 10 }: TableSkeletonProps) => (
    <tbody className="divide-y divide-slate-100">
        {Array.from({ length: rows }).map((_, rowIndex) => (
            <tr key={rowIndex}>
                {Array.from({ length: columns }).map((__, colIndex) => (
                    <td key={colIndex} className="px-4 py-4">
                        <div
                            className="h-4 bg-slate-200 rounded animate-pulse"
                            // first column wider, last (actions) narrower — rough
                            // shape of a real row so the shimmer reads naturally
                            style={{
                                width:
                                    colIndex === 0
                                        ? "9rem"
                                        : colIndex === columns - 1
                                            ? "4rem"
                                            : "6rem",
                            }}
                        />
                    </td>
                ))}
            </tr>
        ))}
    </tbody>
);

export default TableSkeleton;
