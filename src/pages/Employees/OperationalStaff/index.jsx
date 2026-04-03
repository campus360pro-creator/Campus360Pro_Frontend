import OperationalStaffView from "./components/OperationalStaffView";
import usePageTitle from "../../../hooks/usePageTitle";

export default function OperationalStaff() {
  usePageTitle("Operational Staff");
  return <OperationalStaffView />;
}
