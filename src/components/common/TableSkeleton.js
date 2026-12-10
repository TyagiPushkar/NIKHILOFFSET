import React from "react";
import { Skeleton, TableCell, TableRow } from "@mui/material";

/**
 * Reusable table skeleton rows for paginated tables while data is loading.
 * Supports both MUI <TableBody> ("mui") and plain HTML <tbody> ("html").
 */
function TableSkeleton({
  rows = 5,
  columns = 5,
  variant = "html",
  rowHeight = 24,
}) {
  const safeRows = Math.max(1, Math.min(rows || 5, 15));
  const safeCols = Math.max(1, columns || 5);

  return Array.from({ length: safeRows }).map((_, rowIdx) => {
    if (variant === "mui") {
      return (
        <TableRow key={`skeleton-row-${rowIdx}`}>
          {Array.from({ length: safeCols }).map((__, colIdx) => (
            <TableCell key={`skeleton-cell-${rowIdx}-${colIdx}`}>
              <Skeleton
                variant="rounded"
                animation="wave"
                height={rowHeight}
                width={colIdx === 0 ? "70%" : "85%"}
              />
            </TableCell>
          ))}
        </TableRow>
      );
    }

    return (
      <tr key={`skeleton-row-${rowIdx}`}>
        {Array.from({ length: safeCols }).map((__, colIdx) => (
          <td key={`skeleton-cell-${rowIdx}-${colIdx}`}>
            <Skeleton
              variant="rounded"
              animation="wave"
              height={rowHeight}
              width={colIdx === 0 ? "70%" : "85%"}
            />
          </td>
        ))}
      </tr>
    );
  });
}

export default TableSkeleton;
