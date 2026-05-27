import { useEffect, useState } from "react";
import type { SelectChangeEvent } from "@mui/material";
import { Box, Paper, Typography, FormControl, InputLabel, Select, MenuItem } from "@mui/material";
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
import { API_BASE } from "../api";

export default function Dashboard() {
  const [metrics, setMetrics] = useState({ total: 0, avg: 0, min: 0, max: 0 });
  const [salaryByCountry, setSalaryByCountry] = useState<any[]>([]);
  const [salaryByJob, setSalaryByJob] = useState<any[]>([]);
  const [countries, setCountries] = useState<string[]>([]);
  const [countryFilter, setCountryFilter] = useState<string>("");
  const [loading, setLoading] = useState(true);

  const fetchSummary = async () => {
    try {
      const res = await axios.get(`${API_BASE}/insights/summary`);
      setMetrics({
        total: res.data.total,
        avg: res.data.avgSalary,
        min: res.data.minSalary,
        max: res.data.maxSalary,
      });
    } catch {
      setMetrics({ total: 0, avg: 0, min: 0, max: 0 });
    }
  };

  const fetchCountryMetrics = async () => {
    try {
      const res = await axios.get(`${API_BASE}/insights/by-country`);
      setSalaryByCountry(res.data.map((r: any) => ({ country: r.country, avg: r.avgSalary })));
      setCountries(res.data.map((r: any) => r.country));
    } catch {
      setSalaryByCountry([]);
      setCountries([]);
    }
  };

  const fetchJobMetrics = async (country?: string) => {
    try {
      const url = country
        ? `${API_BASE}/insights/by-job?country=${encodeURIComponent(country)}`
        : `${API_BASE}/insights/by-job`;
      const res = await axios.get(url);
      setSalaryByJob(res.data.map((r: any) => ({ job: r.jobTitle || r.job, avg: r.avgSalary })));
    } catch {
      setSalaryByJob([]);
    }
  };

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      await Promise.all([fetchSummary(), fetchCountryMetrics(), fetchJobMetrics()]);
      setLoading(false);
    };

    load();
  }, []);

  useEffect(() => {
    fetchJobMetrics(countryFilter || undefined);
  }, [countryFilter]);

  const total = metrics.total;
  const avg = metrics.avg;
  const max = metrics.max;
  const min = metrics.min;

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", mb: 2 }}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="subtitle2">Total Employees</Typography>
          <Typography variant="h5">{total}</Typography>
        </Paper>
        <Paper sx={{ p: 2 }}>
          <Typography variant="subtitle2">Average Salary</Typography>
          <Typography variant="h5">{avg.toFixed(2)}</Typography>
        </Paper>
        <Paper sx={{ p: 2 }}>
          <Typography variant="subtitle2">Highest Salary</Typography>
          <Typography variant="h5">{max}</Typography>
        </Paper>
        <Paper sx={{ p: 2 }}>
          <Typography variant="subtitle2">Lowest Salary</Typography>
          <Typography variant="h5">{min}</Typography>
        </Paper>
      </Box>

      <Box sx={{ mb: 2, maxWidth: 360 }}>
        <FormControl fullWidth size="small">
          <InputLabel>Country filter</InputLabel>
          <Select
            value={countryFilter}
            label="Country filter"
            onChange={(e: SelectChangeEvent<string>) => setCountryFilter(e.target.value)}
          >
            <MenuItem value="">All Countries</MenuItem>
            {countries.map((country) => (
              <MenuItem key={country} value={country}>
                {country}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", mt: 2 }}>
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

        <Paper sx={{ p: 2, height: 360 }}>
          <Typography variant="h6" gutterBottom>
            Average Salary by Job Title {countryFilter ? `in ${countryFilter}` : "(All Countries)"}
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
      </Box>

      {loading && (
        <Typography sx={{ mt: 2 }} variant="body2">
          Loading dashboard data...
        </Typography>
      )}
    </div>
  );
}
