import React, { useState } from "react";
import Input from "../../components/Form/Input";
import CalenderInput from "../../components/Form/Calender";
import CustomListInput from "../../components/Form/Select";
import TextArea from "../../components/Form/TextArea";
import DraggablePopup from "../../components/Popup";
import Button from "../../components/Form/Button";
import { BookOpen } from "lucide-react";

export default function Home() {
  const [date, setDate] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [amount, setAmount] = useState("");
  const [skills, setSkills] = useState([]);
  const [open, setOpen] = useState(false);

  const handleAddSkill = (item) => {
    if (!skills.includes(item)) {
      setSkills([...skills, item]);
    }
  };

  const handleRemoveSkill = (index) => {
    const updated = skills.filter((_, i) => i !== index);
    setSkills(updated);
  };

  const [role, setRole] = useState("");
  const [description, setDescription] = useState("");
  const options = [
    { label: "Select Class", value: "" },
    { label: "Class 1", value: "class1" },
    { label: "Class 2", value: "class2" },
    { label: "Class 3", value: "class3" },
  ];
  return (
    <div>
      Compenents
      <Input label="Name" placeholder="Enter name" isRequired />
      <Input label="Password" placeholder="Enter password" type="password" />
      <Input
        label="Amount"
        placeholder="Enter amount"
        type="text"
        regex={/^\d*\.?\d*$/} // only numbers
        value={amount}
        onChange={setAmount}
      />
      <CalenderInput
        label="Select Date"
        mode="single"
        value={date}
        onChange={setDate}
        isRequired
      />
      <CalenderInput
        label="Select Date Range"
        mode="range"
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={setStartDate}
        onEndDateChange={setEndDate}
        isRequired
      />
      <CustomListInput
        label="Skills"
        type="text"
        listItems={skills}
        onAddItem={handleAddSkill}
        onRemoveItem={handleRemoveSkill}
        placeholder="Enter skill"
        isRequired
      />
      <CustomListInput
        label="Role"
        type="select"
        value={role}
        options={options}
        onChange={setRole}
        singleSelect
        isRequired
      />
      <TextArea
        label="Description"
        placeholder="Enter description..."
        value={description}
        onChange={setDescription}
        isRequired
        height="70px"
      />
      <div>
        <Button onClick={() => setOpen(true)} variant="outlined" endIcon={<BookOpen size={18} />}>
          Open Popup
        </Button>
        <DraggablePopup
          open={open}
          onClose={() => setOpen(false)}
          title="Add Student"
          actions={
            <>
              <Button onClick={() => setOpen(false)} variant="outlined">
                Cancel
              </Button>
              <Button variant="contained">Save</Button>
            </>
          }
        >
          <Input label="Student Name" placeholder="Enter name" />
          <Input label="Amount" placeholder="Enter fee" />
        </DraggablePopup>
      </div>
      <Button variant="contained" colorType="primary">
        Save
      </Button>
      <Button fullWidth>Submit</Button>
      <Button size="sm" startIcon={<BookOpen size={18} />}>Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}
