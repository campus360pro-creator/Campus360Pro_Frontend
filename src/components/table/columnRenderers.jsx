import Link from "@mui/material/Link";
import ChipComponent from "../Chips";

/**
 * Use as column.renderCell — e.g. `renderCell: createLinkRenderCell({ getHref: (row) => \`/users/\${row.id}\` })`
 */
export function createLinkRenderCell({
  getHref,
  getLabel = (params) => params.value ?? "",
  external = false,
}) {
  return function LinkCell(params) {
    const href = getHref(params.row);
    const label = getLabel(params);
    return (
      <Link
        href={href}
        underline="hover"
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        sx={{ color: "var(--primary)", fontWeight: 500, fontSize: "0.8125rem" }}
      >
        {label}
      </Link>
    );
  };
}

/**
 * Status / label cell using ChipComponent.
 * mapValueToScheme: (value, row) => Chip colorScheme key (e.g. "completed", "danger", "muted")
 */
export function createChipStatusRenderCell({
  mapValueToScheme = () => "muted",
  emptyLabel = "—",
}) {
  return function ChipStatusCell(params) {
    const raw = params.value;
    const label =
      raw == null || raw === "" ? emptyLabel : String(raw);
    const scheme =
      typeof mapValueToScheme === "function"
        ? mapValueToScheme(raw, params.row)
        : "muted";
    return (
      <ChipComponent
        label={label}
        variant="simple"
        colorScheme={scheme}
        size="sm"
        rounded="md"
      />
    );
  };
}
