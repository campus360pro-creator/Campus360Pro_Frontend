import React, { useCallback, useMemo, useState } from "react";
import { Box } from "@mui/material";
import AttachMoneyOutlinedIcon from "@mui/icons-material/AttachMoneyOutlined";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import "./styles.scss";
import usePageTitle from "../../../hooks/usePageTitle";
import Card from "../../../components/Card";
import ChipComponent from "../../../components/Chips";
import CustomListInput from "../../../components/Form/Select";
import Button from "../../../components/Form/Button";
import Tabs from "../../../components/tabs";
import Typography from "../../../components/Typography";
import feeManagementData from "../../../data/feeManagement.json";
import Overview from "./tabs/overview";
import Payments from "./tabs/payments";
import Reports from "./tabs/reports";
import Students from "./tabs/students";

const ICONS = {
  dollar: AttachMoneyOutlinedIcon,
  people: PeopleOutlineIcon,
  clock: AccessTimeOutlinedIcon,
  warning: WarningAmberOutlinedIcon,
};

const FEE_MGMT_TAB_ITEMS = [
  { value: "overview", label: "Overview" },
  { value: "students", label: "Students" },
  { value: "payments", label: "Payemnts" },
  { value: "reports", label: "Reports" },
];

function SummaryCard({ card, selectValue, onSelectChange }) {

  const title = (
    <Box className="fee-mgmt-card__title-row">
      <Typography as="span" size="lg" weight="medium" color="label">
        {card.title}
      </Typography>
    </Box>
  );

  const actions = (
    <Box sx={{ minWidth: 120, maxWidth: 160, flex: "0 1 auto" }}>
      <CustomListInput
        type="select"
        singleSelect
        value={selectValue}
        onChange={onSelectChange}
        options={card.select.options}
        className="card-metric-select"
      />
    </Box>
  );

  return (
    <Card
      layout="metric"
      variant="outlined"
      title={title}
      value={card.mainValue}
      actions={actions}
      className="fee-mgmt-card"
    >
      <ChipComponent
        label={card.footerChip.label}
        variant="simple"
        colorScheme={card.footerChip.colorScheme}
        size="sm"
        rounded="lg"
      />
    </Card>
  );
}

export default function FeeManagement() {
  usePageTitle("Fee Management");

  const { summaryCards } = feeManagementData;

  const initialSelect = useMemo(
    () =>
      Object.fromEntries(
        summaryCards.map((c) => [c.id, c.select.defaultValue])
      ),
    [summaryCards]
  );

  const [selectByCard, setSelectByCard] = useState(initialSelect);
  const [activeTab, setActiveTab] = useState(FEE_MGMT_TAB_ITEMS[0].value);

  const handleSelect = useCallback(
    (cardId) => (value) => {
      setSelectByCard((prev) => ({ ...prev, [cardId]: value }));
    },
    []
  );

  return (
    <Box className="fee-mgmt">
      {/* TOP SECTION */}
      <Box className="fee-mgmt__top">
        <Box className="fee-mgmt__top-inner">
          <Button
            colorType="primary"
            variant="contained"
            size="md"
            className="fee-mgmt__record-btn"
            onClick={() => {}}
          >
            Record Payment
          </Button>

          {/* CARDS */}
          <Box className="fee-mgmt__cards">
            {summaryCards.map((card) => (
              <Box key={card.id} className="fee-mgmt__card-slot">
                <SummaryCard
                  card={card}
                  selectValue={selectByCard[card.id]}
                  onSelectChange={handleSelect(card.id)}
                />
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* TABS SECTION */}
      <Box className="fee-mgmt__tabs-section">
        <Tabs
          items={FEE_MGMT_TAB_ITEMS}
          value={activeTab}
          onChange={(e, val) => setActiveTab(val)}
          ariaLabel="Fee management sections"
        />

        {/* TAB CONTENT */}
        <Box mt={2} className="fee-mgmt__tab-body">
          {activeTab === "overview" && <Overview />}
          {activeTab === "payments" && <Payments />}
          {activeTab === "reports" && <Reports />}
          {activeTab === "students" && <Students />}
        </Box>
      </Box>
    </Box>
  );
}