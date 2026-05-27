import { useEffect, useState } from "react";
import {
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Stack,
} from "@mui/material";
import axios from "axios";
import EmployeeForm from "../components/EmployeeForm";

type Employee = {
  id: number;
  fullName: string;
  jobTitle: string;
  country: string;
  salary: number;
  department?: string;
  employmentType?: string;
};

export default function Employees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState<Employee | null>(null);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const res = await axios.get<Employee[]>("http://localhost:5000/employees");
      setEmployees(res.data);
    } catch (err) {
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleAdd = () => {
    setEditing(null);
    setOpenForm(true);
  };

  const handleEdit = (employee: Employee) => {
    setEditing(employee);
    setOpenForm(true);
  };

  const handleDelete = async (employee: Employee) => {
    if (!confirm(`Delete ${employee.fullName}?`)) return;
    try {
      await axios.delete(`http://localhost:5000/employees/${employee.id}`);
      fetchEmployees();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h4">Employees</Typography>
        <Button variant="contained" onClick={handleAdd}>
          Add Employee
        </Button>
      </Stack>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Job Title</TableCell>
              <TableCell>Country</TableCell>
              <TableCell>Salary</TableCell>
              <TableCell>Department</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {employees.map((e) => (
              <TableRow key={e.id}>
                <TableCell>{e.fullName}</TableCell>
                <TableCell>{e.jobTitle}</TableCell>
                <TableCell>{e.country}</TableCell>
                <TableCell>{e.salary}</TableCell>
                <TableCell>{e.department || "-"}</TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1}>
                    <Button size="small" variant="outlined" onClick={() => handleEdit(e)}>
                      Edit
                    </Button>
                    <Button size="small" variant="contained" color="error" onClick={() => handleDelete(e)}>
                      Delete
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <EmployeeForm open={openForm} onClose={() => setOpenForm(false)} onSaved={fetchEmployees} initial={editing ?? undefined} />
    </div>
  );
}
