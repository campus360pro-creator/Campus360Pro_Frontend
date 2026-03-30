import ChipComponent from "../Chips";
import Typography from "../Typography";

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
      <Typography
        // Use SPA navigation for internal links; fallback to normal href for external.
        to={!external ? href : undefined}
        href={external ? href : undefined}
        underline="hover"
        customColor="var(--primary)"
        weight="medium"
        size="md"
      >
        {label}
      </Typography>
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
