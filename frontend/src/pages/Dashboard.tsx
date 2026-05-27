import { useEffect, useState, useMemo } from "react";
import { Grid, Paper, Typography } from "@mui/material";
import axios from "axios";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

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

  const salaryByCountry = useMemo(() => {
    const map: Record<string, { country: string; total: number; count: number }> = {};
    employees.forEach((e) => {
      if (!map[e.country]) map[e.country] = { country: e.country, total: 0, count: 0 };
      map[e.country].total += e.salary;
      map[e.country].count += 1;
    });
    return Object.values(map).map((v) => ({ country: v.country, avg: v.total / v.count }));
  }, [employees]);

  const salaryByJob = useMemo(() => {
    const map: Record<string, { job: string; total: number; count: number }> = {};
    employees.forEach((e) => {
      if (!map[e.jobTitle]) map[e.jobTitle] = { job: e.jobTitle, total: 0, count: 0 };
      map[e.jobTitle].total += e.salary;
      map[e.jobTitle].count += 1;
    });
    return Object.values(map).map((v) => ({ job: v.job, avg: v.total / v.count }));
  }, [employees]);

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={2} sx={{ mb: 2 }}>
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

      <Grid container spacing={2} sx={{ mt: 2 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, height: 360 }}>
            <Typography variant="h6" gutterBottom>
              Average Salary by Country
            </Typography>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={salaryByCountry} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="country" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="avg" fill="#1976d2" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, height: 360 }}>
            <Typography variant="h6" gutterBottom>
              Average Salary by Job Title
            </Typography>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={salaryByJob} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="job" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="avg" fill="#9c27b0" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </div>
  );
}
