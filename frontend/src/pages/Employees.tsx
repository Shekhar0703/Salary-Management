import { useEffect, useState, type ChangeEvent } from "react";
import type { SelectChangeEvent } from "@mui/material";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  TextField,
  Select,
  MenuItem,
  TablePagination,
  FormControl,
  InputLabel,
  Stack,
} from "@mui/material";
import axios from "axios";
import EmployeeForm from "../components/EmployeeForm";
import { API_BASE } from "../api";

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
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [countryFilter, setCountryFilter] = useState<string | undefined>(undefined);
  const [countries, setCountries] = useState<string[]>([]);

  const fetchEmployees = async (pageIndex = page, limit = rowsPerPage) => {
    setLoading(true);
    try {
      const params: any = { page: pageIndex + 1, limit };
      if (search) params.search = search;
      if (countryFilter) params.country = countryFilter;

      const res = await axios.get(`${API_BASE}/employees`, { params });
      setEmployees(res.data.data);
      setTotal(res.data.total ?? 0);
    } catch (err) {
      setEmployees([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
    // load country options for filter
    axios
      .get(`${API_BASE}/insights/by-country`)
      .then((res) => setCountries(res.data.map((c: any) => c.country)))
      .catch(() => setCountries([]));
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
      await axios.delete(`${API_BASE}/employees/${employee.id}`);
      fetchEmployees();
    } catch (err) {
      console.error(err);
    }
  };

  const handleChangePage = (_: any, newPage: number) => {
    setPage(newPage);
    fetchEmployees(newPage, rowsPerPage);
  };

  const handleChangeRowsPerPage = (event: any) => {
    const newLimit = parseInt(event.target.value, 10);
    setRowsPerPage(newLimit);
    setPage(0);
    fetchEmployees(0, newLimit);
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(0);
    fetchEmployees(0, rowsPerPage);
  };

  const handleCountryFilter = (value: string | undefined) => {
    setCountryFilter(value);
    setPage(0);
    fetchEmployees(0, rowsPerPage);
  };

  return (
    <div>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2, flexWrap: "wrap", gap: 2 }}>
        <Typography variant="h4">Employees</Typography>
        <Button variant="contained" onClick={handleAdd}>
          Add Employee
        </Button>
      </Box>

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mb: 2 }}>
        <TextField
          placeholder="Search name or job"
          value={search}
          onChange={(e: ChangeEvent<HTMLInputElement>) => handleSearch(e.target.value)}
          size="small"
        />

        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Country</InputLabel>
          <Select
            label="Country"
            value={countryFilter ?? ""}
            onChange={(e: SelectChangeEvent<string>) => handleCountryFilter(e.target.value || undefined)}
          >
            <MenuItem value="">All</MenuItem>
            {countries.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {loading ? (
        <Typography variant="body1" sx={{ mb: 2 }}>
          Loading employees...
        </Typography>
      ) : null}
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

      <TablePagination
        component="div"
        count={total}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />

      <EmployeeForm open={openForm} onClose={() => setOpenForm(false)} onSaved={fetchEmployees} initial={editing ?? undefined} />
    </div>
  );
}
