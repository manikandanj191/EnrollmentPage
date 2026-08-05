import { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import type { ColDef } from "ag-grid-community";

import type { Training } from "../types/training";
import { defaultColDef } from "../utils/gridConfig";

import StatusBadge from "./StatusBadge";
import ActionButtons from "./ActionButtons";

interface TrainingGridProps {
  rowData: Training[];
}

const TrainingGrid = ({ rowData }: TrainingGridProps) => {

  const columnDefs = useMemo<ColDef[]>(() => [
    {
      headerName: "Employee",
      field: "employeeName",
    },
    {
      headerName: "Course",
      field: "courseName",
    },
    {
      headerName: "Trainer",
      field: "trainer",
    },
    {
      headerName: "Enrollment Date",
      field: "enrollmentDate",
    },
    {
      headerName: "Progress",
      field: "progress",
      cellRenderer: (params: any) => `${params.value}%`,
    },
    {
      headerName: "Status",
      field: "completionStatus",
      cellRenderer: (params: any) => (
        <StatusBadge status={params.value} />
      ),
    },
    {
      headerName: "Actions",
      sortable: false,
      filter: false,
      width: 170,
      cellRenderer: () => (
        <ActionButtons
          onView={() => alert("View")}
          onEdit={() => alert("Edit")}
          onDelete={() => alert("Delete")}
        />
      ),
    },
  ], []);

  return (
    <div
      className="ag-theme-quartz"
      style={{
        height: "600px",
        width: "100%",
      }}
    >
      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        pagination={true}
        paginationPageSize={10}
      />
    </div>
  );
};

export default TrainingGrid;