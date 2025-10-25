import {
  Box,
  Typography,
  Grid,
  Paper,
  Divider,
  TextField,
  InputAdornment,
  ToggleButton,
  ToggleButtonGroup,
  useMediaQuery,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ReportCard from "./ReportCard";
import { useState } from "react";
import { useTheme } from "@mui/material/styles";

const dummyReports = [
  {
    id: 1,
    title: "Flood Incident Summary",
    date: "2025-10-20",
    category: "Incident",
    author: "Barangay 5",
    content: "Summary of flood impact and response in Barangay 5.",
  },
  {
    id: 2,
    title: "Resource Distribution Log",
    date: "2025-10-19",
    category: "Resource",
    author: "Municipal HQ",
    content: "Details of distributed supplies and equipment.",
  },
  {
    id: 3,
    title: "Shelter Occupancy Update",
    date: "2025-10-18",
    category: "Shelter",
    author: "Barangay 12",
    content: "Current shelter usage and capacity status.",
  },
];

const Reports = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleSearch = (e) => setSearch(e.target.value.toLowerCase());
  const handleFilter = (_, newFilter) => setFilter(newFilter || "All");

  const filteredReports = dummyReports.filter((r) => {
    const matchesSearch =
      r.title.toLowerCase().includes(search) ||
      r.category.toLowerCase().includes(search);
    const matchesFilter = filter === "All" || r.category === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <Box p={{ xs: 2, sm: 3 }}>
      <Typography variant="h4" gutterBottom>
        📄 Reports
      </Typography>
      <Typography variant="body1" gutterBottom>
        Browse and manage operational reports from field teams, shelters, and
        resource units.
      </Typography>

      <Paper elevation={2} sx={{ p: { xs: 2, sm: 3 }, mt: 2 }}>
        <TextField
          fullWidth
          placeholder="Search reports by title or category"
          value={search}
          onChange={handleSearch}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
        <ToggleButtonGroup
          value={filter}
          exclusive
          onChange={handleFilter}
          sx={{
            mt: 2,
            flexWrap: "wrap",
            justifyContent: isMobile ? "center" : "flex-start",
          }}
        >
          <ToggleButton value="All">All</ToggleButton>
          <ToggleButton value="Incident">Incident</ToggleButton>
          <ToggleButton value="Resource">Resource</ToggleButton>
          <ToggleButton value="Shelter">Shelter</ToggleButton>
        </ToggleButtonGroup>
      </Paper>

      <Divider sx={{ my: 3 }} />

      <Grid container spacing={isMobile ? 1 : 2}>
        {filteredReports.map((report) => (
          <Grid item xs={12} sm={6} md={4} key={report.id}>
            <ReportCard report={report} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Reports;
