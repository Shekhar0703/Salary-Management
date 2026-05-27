import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
} from "@mui/material";
import axios from "axios";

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
        await axios.patch(`http://localhost:5000/employees/${initial.id}`, payload);
      } else {
        await axios.post(`http://localhost:5000/employees`, payload);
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
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} sm={6}>
            <TextField label="Full name" value={form.fullName} onChange={(e) => handleChange("fullName", e.target.value)} fullWidth />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Job title" value={form.jobTitle} onChange={(e) => handleChange("jobTitle", e.target.value)} fullWidth />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField label="Country" value={form.country} onChange={(e) => handleChange("country", e.target.value)} fullWidth />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField label="Department" value={form.department} onChange={(e) => handleChange("department", e.target.value)} fullWidth />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField label="Employment Type" value={form.employmentType} onChange={(e) => handleChange("employmentType", e.target.value)} fullWidth />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField label="Salary" value={form.salary} onChange={(e) => handleChange("salary", e.target.value)} fullWidth />
          </Grid>
        </Grid>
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
