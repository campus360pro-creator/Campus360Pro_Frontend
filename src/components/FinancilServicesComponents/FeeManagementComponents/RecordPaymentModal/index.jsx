import React from "react";
import "./style.scss"
import { Plus } from "lucide-react";

export default function RecordPaymentModal({
  open,
  onClose,
  students = [],
  feeTypes = [],
  methods = [],
  onSubmit,
}) {
  const [form, setForm] = React.useState({
    studentId: "",
    feeType: "",
    amount: "",
    method: methods[0] || "Cash",
    discountType: "Percentage",
    discountValue: "0",
    notes: "",
  });

  React.useEffect(() => {
    if (!open) return;
    setForm((f) => ({ ...f, method: methods[0] || f.method }));
  }, [open, methods]);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(form);
  };

  if (!open) return null;

  return (
    <div className="record-modal" role="dialog" aria-modal={true}>
      <div className="record-modal__backdrop" onClick={onClose} />
      <div className="record-modal__panel">
        <div className="record-modal__header">
          <h3 className="record-modal__title">Record Payment</h3>
          <button className="record-modal__close" onClick={onClose} aria-label="Close" />
        </div>

        <div className="record-modal__content">
          <form className="record-modal__form" onSubmit={handleSubmit}>
            <div className="record-modal__grid">
              <label className="record-modal__field">
                <span className="record-modal__label">Student</span>
                <select
                  className="record-modal__input"
                  value={form.studentId}
                  onChange={(e) => handleChange("studentId", e.target.value)}
                >
                  <option value="">Select student</option>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </label>

              <label className="record-modal__field">
                <span className="record-modal__label">Fee Type</span>
                <select
                  className="record-modal__input"
                  value={form.feeType}
                  onChange={(e) => handleChange("feeType", e.target.value)}
                >
                  <option value="">Select fee type</option>
                  {feeTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </label>

              <label className="record-modal__field">
                <span className="record-modal__label">Amount</span>
                <input
                  className="record-modal__input"
                  type="number"
                  min="0"
                  placeholder="0"
                  value={form.amount}
                  onChange={(e) => handleChange("amount", e.target.value)}
                />
              </label>

              <label className="record-modal__field">
                <span className="record-modal__label">Payment Method</span>
                <select
                  className="record-modal__input"
                  value={form.method}
                  onChange={(e) => handleChange("method", e.target.value)}
                >
                  {methods.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </label>

              <label className="record-modal__field">
                <span className="record-modal__label">Discount Type</span>
                <select
                  className="record-modal__input"
                  value={form.discountType}
                  onChange={(e) => handleChange("discountType", e.target.value)}
                >
                  {['Percentage','Amount'].map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </label>

              <label className="record-modal__field">
                <span className="record-modal__label">Discount Value</span>
                <input
                  className="record-modal__input"
                  type="number"
                  min="0"
                  placeholder="0"
                  value={form.discountValue}
                  onChange={(e) => handleChange("discountValue", e.target.value)}
                />
              </label>
            </div>

            <label className="record-modal__field">
              <span className="record-modal__label">Notes</span>
              <textarea
                className="record-modal__textarea"
                placeholder="Additional notes..."
                rows={3}
                value={form.notes}
                onChange={(e) => handleChange("notes", e.target.value)}
              />
            </label>

            <div className="record-modal__actions">
              <button type="button" className="record-modal__btn record-modal__btn--ghost" onClick={onClose}>Cancel</button>
              <button type="submit" className="record-modal__btn record-modal__btn--primary">Record Payment</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

// import React from "react";
// import "./style.scss"
// import { Plus } from "lucide-react";

// export default function RecordPaymentModal({
//   open,
//   onClose,
//   students = [],
//   feeTypes = [],
//   methods = [],
//   onSubmit,
// }) {
//   const [form, setForm] = React.useState({
//     studentId: "",
//     feeType: "",
//     amount: "",
//     method: methods[0] || "Cash",
//     discountType: "Percentage",
//     discountValue: "0",
//     notes: "",
//   });

//   React.useEffect(() => {
//     if (!open) return;
//     setForm((f) => ({ ...f, method: methods[0] || f.method }));
//   }, [open, methods]);

//   const handleChange = (key, value) => {
//     setForm((prev) => ({ ...prev, [key]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSubmit?.(form);
//   };

//   if (!open) return null;

//   return (
//     <div className="record-modal" role="dialog" aria-modal={true}>
//       <div className="record-modal__backdrop" onClick={onClose} />
//       <div className="record-modal__panel">
//         <div className="record-modal__header">
//           <h3 className="record-modal__title">Record Payment</h3>
//           <button className="record-modal__close" onClick={onClose} aria-label="Close" />
//         </div>

//         <form className="record-modal__form" onSubmit={handleSubmit}>
//           <div className="record-modal__grid">
//             <label className="record-modal__field">
//               <span className="record-modal__label">Student</span>
//               <select
//                 className="record-modal__input"
//                 value={form.studentId}
//                 onChange={(e) => handleChange("studentId", e.target.value)}
//               >
//                 <option value="">Select student</option>
//                 {students.map((s) => (
//                   <option key={s.id} value={s.id}>{s.name}</option>
//                 ))}
//               </select>
//             </label>

//             <label className="record-modal__field">
//               <span className="record-modal__label">Fee Type</span>
//               <select
//                 className="record-modal__input"
//                 value={form.feeType}
//                 onChange={(e) => handleChange("feeType", e.target.value)}
//               >
//                 <option value="">Select fee type</option>
//                 {feeTypes.map((t) => (
//                   <option key={t} value={t}>{t}</option>
//                 ))}
//               </select>
//             </label>

//             <label className="record-modal__field">
//               <span className="record-modal__label">Amount</span>
//               <input
//                 className="record-modal__input"
//                 type="number"
//                 min="0"
//                 placeholder="0"
//                 value={form.amount}
//                 onChange={(e) => handleChange("amount", e.target.value)}
//               />
//             </label>

//             <label className="record-modal__field">
//               <span className="record-modal__label">Payment Method</span>
//               <select
//                 className="record-modal__input"
//                 value={form.method}
//                 onChange={(e) => handleChange("method", e.target.value)}
//               >
//                 {methods.map((m) => (
//                   <option key={m} value={m}>{m}</option>
//                 ))}
//               </select>
//             </label>

//             <label className="record-modal__field">
//               <span className="record-modal__label">Discount Type</span>
//               <select
//                 className="record-modal__input"
//                 value={form.discountType}
//                 onChange={(e) => handleChange("discountType", e.target.value)}
//               >
//                 {['Percentage','Amount'].map((d) => (
//                   <option key={d} value={d}>{d}</option>
//                 ))}
//               </select>
//             </label>

//             <label className="record-modal__field">
//               <span className="record-modal__label">Discount Value</span>
//               <input
//                 className="record-modal__input"
//                 type="number"
//                 min="0"
//                 placeholder="0"
//                 value={form.discountValue}
//                 onChange={(e) => handleChange("discountValue", e.target.value)}
//               />
//             </label>
//           </div>

//           <label className="record-modal__field">
//             <span className="record-modal__label">Notes</span>
//             <textarea
//               className="record-modal__textarea"
//               placeholder="Additional notes..."
//               rows={3}
//               value={form.notes}
//               onChange={(e) => handleChange("notes", e.target.value)}
//             />
//           </label>

//           <div className="record-modal__actions">
//             <button type="button" className="record-modal__btn record-modal__btn--ghost" onClick={onClose}>Cancel</button>
//             <button type="submit" className="record-modal__btn record-modal__btn--primary">Record Payment</button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }