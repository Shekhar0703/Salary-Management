import { useEffect, useState } from "react";
import { Grid, Paper, Typography } from "@mui/material";
import axios from "axios";

type Employee = {
  id: number;
  fullName: string;
  jobTitle: string;
  country: string;
  salary: number;
};

export default function Dashboard() {
  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    axios
      .get<Employee[]>("http://localhost:5000/employees")
      .then((res) => setEmployees(res.data))
      .catch(() => setEmployees([]));
  }, []);

  const total = employees.length;
  const avg = total ? employees.reduce((s, e) => s + e.salary, 0) / total : 0;
  const max = total ? Math.max(...employees.map((e) => e.salary)) : 0;
  const min = total ? Math.min(...employees.map((e) => e.salary)) : 0;

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle2">Total Employees</Typography>
            <Typography variant="h5">{total}</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle2">Average Salary</Typography>
            <Typography variant="h5">{avg.toFixed(2)}</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle2">Highest Salary</Typography>
            <Typography variant="h5">{max}</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle2">Lowest Salary</Typography>
            <Typography variant="h5">{min}</Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Charts and more insights will be added later */}
    </div>
  );
}
