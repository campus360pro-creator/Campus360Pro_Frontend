import { useCallback, useMemo, useState } from "react";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { Paper } from "@mui/material";
import {
  DataGrid,
  GridActionsCellItem,
  GridRowModes,
  useGridApiRef,
} from "@mui/x-data-grid";
import "./styles.scss";

export const DATA_GRID_ACTIONS_FIELD = "__actions";

/**
 * MUI X DataGrid wrapper.
 *
 * Custom cells: set `renderCell` on column defs, or use `createLinkRenderCell` / `createChipStatusRenderCell`
 * from `./columnRenderers.jsx` (re-exported below).
 *
 * @param {boolean} [showActionsColumn=false] — Edit / Delete (and Save / Cancel in row edit mode). Shown only if at least one handler is provided.
 * @param {(newRow, oldRow) => any | Promise<any>} [onProcessRowUpdate] — Enables row edit mode; Edit opens inline inputs for columns with `editable: true`.
 * @param {(row) => void} [onEditClick] — If `onProcessRowUpdate` is not set, Edit calls this (e.g. open a modal).
 * @param {(row) => void | Promise<void>} [onRowDelete] — Delete icon; parent updates `rows`.
 * @param {import('@mui/x-data-grid').GridRowModesModel} [rowModesModel] — Controlled row modes (optional).
 * @param {(m, details) => void} [onRowModesModelChange]
 */
export default function DataTable({
  rows,
  columns,
  checkboxSelection = false,
  height = 400,
  width = "100%",
  pageSizeOptions = [5, 10, 25],
  initialPaginationModel = { page: 0, pageSize: 10 },
  initialState,
  showActionsColumn = false,
  onProcessRowUpdate,
  onEditClick,
  onRowDelete,
  rowModesModel: rowModesModelProp,
  onRowModesModelChange: onRowModesModelChangeProp,
  className = "",
  sx,
  dataGridSx,
  ...dataGridProps
}) {
  const apiRef = useGridApiRef();

  const [rowModesModelUncontrolled, setRowModesModelUncontrolled] = useState(
    {},
  );

  const rowModesModel = rowModesModelProp ?? rowModesModelUncontrolled;
  const setRowModesModel = onRowModesModelChangeProp ?? setRowModesModelUncontrolled;

  const inlineRowEdit = typeof onProcessRowUpdate === "function";
  const canEdit = inlineRowEdit || typeof onEditClick === "function";
  const canDelete = typeof onRowDelete === "function";
  const includeActionsCol =
    showActionsColumn && (canEdit || canDelete);

  const handleDelete = useCallback(
    (id) => {
      const row = rows.find((r) => r.id === id);
      if (row) onRowDelete(row);
    },
    [rows, onRowDelete],
  );

  const mergedColumns = useMemo(() => {
    if (!includeActionsCol) return columns;

    const actionsColumn = {
      field: DATA_GRID_ACTIONS_FIELD,
      type: "actions",
      headerName: "Actions",
      width: 110,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      resizable: false,
      getActions: ({ id }) => {
        const isEditing =
          rowModesModel[id]?.mode === GridRowModes.Edit;

        if (inlineRowEdit && isEditing) {
          return [
            <GridActionsCellItem
              key="save"
              icon={<CheckIcon />}
              label="Save"
              sx={{ color: "primary.main" }}
              onClick={() => {
                apiRef.current?.stopRowEditMode({ id });
              }}
            />,
            <GridActionsCellItem
              key="cancel"
              icon={<CloseIcon />}
              label="Cancel"
              onClick={() => {
                apiRef.current?.stopRowEditMode({
                  id,
                  ignoreModifications: true,
                });
              }}
            />,
          ];
        }

        const actions = [];
        if (canEdit) {
          actions.push(
            <GridActionsCellItem
              key="edit"
              icon={<EditOutlinedIcon />}
              label="Edit"
              onClick={() => {
                if (inlineRowEdit) {
                  setRowModesModel((m) => ({
                    ...m,
                    [id]: { mode: GridRowModes.Edit },
                  }));
                } else {
                  const row = rows.find((r) => r.id === id);
                  if (row) onEditClick(row);
                }
              }}
            />,
          );
        }
        if (canDelete) {
          actions.push(
            <GridActionsCellItem
              key="delete"
              icon={<DeleteOutlineIcon />}
              label="Delete"
              sx={{ color: "error.main" }}
              onClick={() => handleDelete(id)}
            />,
          );
        }
        return actions;
      },
    };

    return [actionsColumn, ...columns];
  }, [
    columns,
    includeActionsCol,
    inlineRowEdit,
    canEdit,
    canDelete,
    rowModesModel,
    rows,
    onEditClick,
    handleDelete,
    apiRef,
    setRowModesModel,
  ]);

  const mergedInitialState = useMemo(() => {
    const base = {
      ...initialState,
      pagination: {
        ...initialState?.pagination,
        paginationModel:
          initialState?.pagination?.paginationModel ??
          initialPaginationModel,
      },
    };

    if (!includeActionsCol) return base;

    const prevLeft = initialState?.pinnedColumns?.left ?? [];
    const left = [
      DATA_GRID_ACTIONS_FIELD,
      ...prevLeft.filter((f) => f !== DATA_GRID_ACTIONS_FIELD),
    ];

    return {
      ...base,
      pinnedColumns: {
        left,
        right: initialState?.pinnedColumns?.right ?? [],
      },
    };
  }, [initialState, initialPaginationModel, includeActionsCol]);

  const handleProcessRowUpdate = useCallback(
    (newRow, oldRow, params) => onProcessRowUpdate(newRow, oldRow, params),
    [onProcessRowUpdate],
  );

  const rowEditProps = inlineRowEdit
    ? {
        editMode: "row",
        rowModesModel,
        onRowModesModelChange: setRowModesModel,
        processRowUpdate: handleProcessRowUpdate,
      }
    : {};

  return (
    <Paper
      className={["data-table-shell", className].filter(Boolean).join(" ")}
      elevation={0}
      sx={{
        height,
        width,
        overflow: "hidden",
        borderRadius: "12px",
        border: "1px solid var(--border)",
        bgcolor: "var(--surface)",
        boxShadow: "0 1px 3px rgba(15, 23, 42, 0.06)",
        ...sx,
      }}
    >
      <DataGrid
        apiRef={apiRef}
        rows={rows}
        columns={mergedColumns}
        checkboxSelection={checkboxSelection}
        disableRowSelectionOnClick
        {...rowEditProps}
        initialState={mergedInitialState}
        pageSizeOptions={pageSizeOptions}
        sx={{
          border: "none",
          "& .MuiDataGrid-actionsCell": { gap: 0.25 },
          ...dataGridSx,
        }}
        {...dataGridProps}
      />
    </Paper>
  );
}

export {
  createChipStatusRenderCell,
  createLinkRenderCell,
} from "./columnRenderers.jsx";
