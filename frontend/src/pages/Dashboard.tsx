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
  const [metrics, setMetrics] = useState({ total: 0, avg: 0, min: 0, max: 0 });
  const [salaryByCountry, setSalaryByCountry] = useState<any[]>([]);
  const [salaryByJob, setSalaryByJob] = useState<any[]>([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/insights/summary")
      .then((res) => setMetrics({ total: res.data.total, avg: res.data.avgSalary, min: res.data.minSalary, max: res.data.maxSalary }))
      .catch(() => setMetrics({ total: 0, avg: 0, min: 0, max: 0 }));

    axios
      .get("http://localhost:5000/insights/by-country")
      .then((res) => setSalaryByCountry(res.data.map((r: any) => ({ country: r.country, avg: r.avgSalary }))))
      .catch(() => setSalaryByCountry([]));

    axios
      .get("http://localhost:5000/insights/by-job")
      .then((res) => setSalaryByJob(res.data.map((r: any) => ({ job: r.jobTitle || r.job, avg: r.avgSalary }))))
      .catch(() => setSalaryByJob([]));
  }, []);

  const total = metrics.total;
  const avg = metrics.avg;
  const max = metrics.max;
  const min = metrics.min;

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
