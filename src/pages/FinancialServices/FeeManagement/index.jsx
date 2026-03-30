import React, { useCallback, useMemo, useState } from "react";
import { Box } from "@mui/material";
import "./styles.scss";
import usePageTitle from "../../../hooks/usePageTitle";
import Card from "../../../components/Card";
import ChipComponent from "../../../components/Chips";
import Input from "../../../components/Form/Input";
import CustomListInput from "../../../components/Form/Select";
import Button from "../../../components/Form/Button";
import TextArea from "../../../components/Form/TextArea";
import Tabs from "../../../components/tabs";
import Typography from "../../../components/Typography";
import feeManagementData from "../../../data/feeManagement.json";
import { validateForm } from "../../../helpers/validation";
import Popup from "../../../components/Popup";
import Overview from "./tabs/overview";
import Payments from "./tabs/payments";
import Reports from "./tabs/reports";
import Students from "./tabs/students";


const FEE_MGMT_TAB_ITEMS = [
  { value: "overview", label: "Overview" },
  { value: "students", label: "Students" },
  { value: "payments", label: "Payments" },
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

const RECORD_PAYMENT_FORM_RULES = [
  { key: "studentId", label: "Student", required: true },
  { key: "feeType", label: "Fee Type", required: true },
  {
    key: "amount",
    label: "Amount",
    required: true,
    validate: (v) => {
      const n = Number(v);
      if (Number.isNaN(n)) return "Amount must be a valid number";
      if (n <= 0) return "Amount must be greater than 0";
      return null;
    },
  },
  { key: "paymentMethod", label: "Payment Method", required: true },
  { key: "discountType", label: "Discount Type", required: true },
  {
    key: "discountValue",
    label: "Discount Value",
    required: true,
    validate: (v, all) => {
      const n = Number(v);
      if (Number.isNaN(n)) return "Discount value must be a valid number";
      if (n < 0) return "Discount value cannot be negative";
      if (all.discountType === "Percentage" && n > 100)
        return "Percentage discount cannot exceed 100";
      return null;
    },
  },
];

export default function FeeManagement() {
  usePageTitle("Fee Management");

  const { summaryCards } = feeManagementData;
  const studentOptions = useMemo(() => {
    const rows = feeManagementData.students?.rows ?? [];
    return rows.map((r) => ({ label: r.name, value: r.studentId }));
  }, []);

  const feeTypeOptions = useMemo(() => {
    const options = feeManagementData.payments?.feeTypeOptions ?? [];
    return options.filter((o) => o.value !== "");
  }, []);

  const initialSelect = useMemo(
    () =>
      Object.fromEntries(
        summaryCards.map((c) => [c.id, c.select.defaultValue])
      ),
    [summaryCards]
  );

  const [selectByCard, setSelectByCard] = useState(initialSelect);
  const [activeTab, setActiveTab] = useState(FEE_MGMT_TAB_ITEMS[0].value);
  const [isRecordPaymentOpen, setIsRecordPaymentOpen] = useState(false);

  const [recordStudentId, setRecordStudentId] = useState("");
  const [recordFeeType, setRecordFeeType] = useState("");
  const [recordAmount, setRecordAmount] = useState(0);
  const [recordPaymentMethod, setRecordPaymentMethod] = useState("Cash");
  const [recordDiscountType, setRecordDiscountType] = useState("Percentage");
  const [recordDiscountValue, setRecordDiscountValue] = useState(0);
  const [recordNotes, setRecordNotes] = useState("");
  const [recordPaymentErrors, setRecordPaymentErrors] = useState({});

  const PAYMENT_METHOD_OPTIONS = useMemo(
    () => [
      { label: "Cash", value: "Cash" },
      { label: "Card", value: "Card" },
      { label: "UPI", value: "UPI" },
    ],
    [],
  );

  const DISCOUNT_TYPE_OPTIONS = useMemo(
    () => [
      { label: "Percentage", value: "Percentage" },
      { label: "Fixed", value: "Fixed" },
    ],
    [],
  );

  const handleSelect = useCallback(
    (cardId) => (value) => {
      setSelectByCard((prev) => ({ ...prev, [cardId]: value }));
    },
    []
  );

  const clearRecordPaymentFieldError = useCallback((fieldKey) => {
    setRecordPaymentErrors((prev) => {
      if (!prev[fieldKey]) return prev;
      const next = { ...prev };
      delete next[fieldKey];
      return next;
    });
  }, []);

  const openRecordPayment = useCallback(() => {
    // Defaults match the screenshot placeholders
    setRecordStudentId("");
    setRecordFeeType("");
    setRecordAmount(0);
    setRecordPaymentMethod("Cash");
    setRecordDiscountType("Percentage");
    setRecordDiscountValue(0);
    setRecordNotes("");
    setRecordPaymentErrors({});
    setIsRecordPaymentOpen(true);
  }, []);

  const closeRecordPayment = useCallback(() => {
    setRecordPaymentErrors({});
    setIsRecordPaymentOpen(false);
  }, []);

  const handleRecordPaymentSubmit = useCallback(() => {
    const values = {
      studentId: recordStudentId,
      feeType: recordFeeType,
      amount: recordAmount,
      paymentMethod: recordPaymentMethod,
      discountType: recordDiscountType,
      discountValue: recordDiscountValue,
    };
    const { ok, errors } = validateForm(values, RECORD_PAYMENT_FORM_RULES);
    if (!ok) {
      setRecordPaymentErrors(errors);
      return;
    }
    setRecordPaymentErrors({});
    setIsRecordPaymentOpen(false);
  }, [
    recordStudentId,
    recordFeeType,
    recordAmount,
    recordPaymentMethod,
    recordDiscountType,
    recordDiscountValue,
  ]);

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
            onClick={openRecordPayment}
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

      {/* RECORD PAYMENT POPUP */}
      <Popup
        open={isRecordPaymentOpen}
        onClose={closeRecordPayment}
        title="Record Payment"
        width="720px"
        actions={
          <Box className="fee-mgmt-record-payment__footer">
            <Button
              type="button"
              variant="outlined"
              colorType="secondary"
              size="md"
              onClick={closeRecordPayment}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="contained"
              colorType="primary"
              size="md"
              onClick={handleRecordPaymentSubmit}
            >
              Record Payment
            </Button>
          </Box>
        }
      >
        <Box className="fee-mgmt-record-payment">
          <Box className="fee-mgmt-record-payment__grid">
            <Box className="fee-mgmt-record-payment__field">
              <CustomListInput
                label="Student"
                type="select"
                singleSelect
                value={recordStudentId}
                onChange={(v) => {
                  clearRecordPaymentFieldError("studentId");
                  setRecordStudentId(v);
                }}
                options={studentOptions}
                placeholder="Select student"
                error={recordPaymentErrors.studentId}
              />
            </Box>
            <Box className="fee-mgmt-record-payment__field">
              <CustomListInput
                label="Fee Type"
                type="select"
                singleSelect
                value={recordFeeType}
                onChange={(v) => {
                  clearRecordPaymentFieldError("feeType");
                  setRecordFeeType(v);
                }}
                options={feeTypeOptions}
                placeholder="Select fee type"
                error={recordPaymentErrors.feeType}
              />
            </Box>

            <Box className="fee-mgmt-record-payment__field">
              <Input
                label="Amount"
                type="number"
                value={recordAmount}
                onChange={(v) => {
                  clearRecordPaymentFieldError("amount");
                  setRecordAmount(v);
                }}
                placeholder="0"
                error={recordPaymentErrors.amount}
              />
            </Box>

            <Box className="fee-mgmt-record-payment__field">
              <CustomListInput
                label="Payment Method"
                type="select"
                singleSelect
                value={recordPaymentMethod}
                onChange={(v) => {
                  clearRecordPaymentFieldError("paymentMethod");
                  setRecordPaymentMethod(v);
                }}
                options={PAYMENT_METHOD_OPTIONS}
                placeholder="Cash"
                error={recordPaymentErrors.paymentMethod}
              />
            </Box>

            <Box className="fee-mgmt-record-payment__field">
              <CustomListInput
                label="Discount Type"
                type="select"
                singleSelect
                value={recordDiscountType}
                onChange={(v) => {
                  clearRecordPaymentFieldError("discountType");
                  clearRecordPaymentFieldError("discountValue");
                  setRecordDiscountType(v);
                }}
                options={DISCOUNT_TYPE_OPTIONS}
                placeholder="Percentage"
                error={recordPaymentErrors.discountType}
              />
            </Box>

            <Box className="fee-mgmt-record-payment__field">
                 <Input
                label="Discount Value"
                type="number"
                value={recordDiscountValue}
                onChange={(v) => {
                  clearRecordPaymentFieldError("discountValue");
                  setRecordDiscountValue(v);
                }}
                placeholder="0"
                error={recordPaymentErrors.discountValue}
              />
            </Box>

            <Box className="fee-mgmt-record-payment__field fee-mgmt-record-payment__notes">
              <TextArea
                label="Notes"
                placeholder="Additional notes..."
                value={recordNotes}
                onChange={setRecordNotes}
                height={120}
              />
            </Box>
          </Box>
        </Box>
      </Popup>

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