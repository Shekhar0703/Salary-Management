import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
} from "@mui/material";
import axios from "axios";
import { API_BASE } from "../api";

type Props = {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
  initial?: any;
};

export default function EmployeeForm({ open, onClose, onSaved, initial }: Props) {
  const [form, setForm] = useState({
    fullName: "",
    jobTitle: "",
    country: "",
    salary: "",
    department: "",
    employmentType: "",
  });

  useEffect(() => {
    if (initial) {
      setForm({
        fullName: initial.fullName || "",
        jobTitle: initial.jobTitle || "",
        country: initial.country || "",
        salary: String(initial.salary || ""),
        department: initial.department || "",
        employmentType: initial.employmentType || "",
      });
    } else {
      setForm({ fullName: "", jobTitle: "", country: "", salary: "", department: "", employmentType: "" });
    }
  }, [initial, open]);

  const handleChange = (key: string, value: string) => {
    setForm((s) => ({ ...s, [key]: value }));
  };

  const handleInputChange = (key: string) => (event: ChangeEvent<HTMLInputElement>) => {
    handleChange(key, event.target.value);
  };

  const handleSubmit = async () => {
    const payload = {
      fullName: form.fullName,
      jobTitle: form.jobTitle,
      country: form.country,
      salary: Number(form.salary),
      department: form.department,
      employmentType: form.employmentType,
    };

    try {
      if (initial && initial.id) {
        await axios.patch(`${API_BASE}/employees/${initial.id}`, payload);
      } else {
        await axios.post(`${API_BASE}/employees`, payload);
      }

      onSaved();
      onClose();
    } catch (err) {
      // Minimal error handling; UI improvements later
      console.error(err);
    }
  };

  const isValid = form.fullName.trim() !== "" && form.jobTitle.trim() !== "" && form.country.trim() !== "" && form.salary.trim() !== "" && !isNaN(Number(form.salary));

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{initial ? "Edit Employee" : "Add Employee"}</DialogTitle>
      <DialogContent>
        <Box sx={{ display: "grid", gap: 2, mt: 1, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
          <TextField label="Full name" value={form.fullName} onChange={handleInputChange("fullName")} fullWidth />
          <TextField label="Job title" value={form.jobTitle} onChange={handleInputChange("jobTitle")} fullWidth />
          <TextField label="Country" value={form.country} onChange={handleInputChange("country")} fullWidth />
          <TextField label="Department" value={form.department} onChange={handleInputChange("department")} fullWidth />
          <TextField label="Employment Type" value={form.employmentType} onChange={handleInputChange("employmentType")} fullWidth />
          <TextField label="Salary" value={form.salary} onChange={handleInputChange("salary")} fullWidth />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained" disabled={!isValid}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}
