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
import { useState } from "react";
import { useTheme } from "@mui/material/styles";
import OperationCard from "./OperationCard"; // Modular card component

const dummyOperations = [
  {
    id: 1,
    name: "Flood Response",
    status: "Active",
    lead: "Team Alpha",
    location: "Barangay 5",
  },
  {
    id: 2,
    name: "Evacuation Support",
    status: "Standby",
    lead: "Team Bravo",
    location: "Municipal HQ",
  },
  {
    id: 3,
    name: "Medical Aid",
    status: "Completed",
    lead: "Team Charlie",
    location: "Barangay 12",
  },
];

const Operations = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleSearch = (e) => setSearch(e.target.value.toLowerCase());
  const handleFilter = (_, newFilter) => setFilter(newFilter || "All");

  const filteredOperations = dummyOperations.filter((op) => {
    const matchesSearch =
      op.name.toLowerCase().includes(search) ||
      op.status.toLowerCase().includes(search);
    const matchesFilter = filter === "All" || op.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <Box p={{ xs: 2, sm: 3 }}>
      <Typography variant="h4" gutterBottom>
        🚨 Operations
      </Typography>
      <Typography variant="body1" gutterBottom>
        Monitor and manage ongoing emergency operations across all active zones.
      </Typography>

      <Paper
        elevation={3}
        sx={{
          p: { xs: 2, sm: 3 },
          mt: 2,
          borderRadius: 3,
          backgroundColor: "#f9fafb",
        }}
      >
        <TextField
          fullWidth
          placeholder="🔍 Search by name or status"
          value={search}
          onChange={handleSearch}
          variant="outlined"
          sx={{
            backgroundColor: "#fff",
            borderRadius: 2,
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
          }}
        />

        <ToggleButtonGroup
          value={filter}
          exclusive
          onChange={handleFilter}
          sx={{
            mt: 3,
            flexWrap: "wrap",
            justifyContent: isMobile ? "center" : "flex-start",
            gap: 1,
          }}
        >
          {["All", "Active", "Standby", "Completed"].map((status) => (
            <ToggleButton
              key={status}
              value={status}
              sx={{
                borderRadius: 2,
                textTransform: "none",
                px: 2,
                py: 1,
                fontWeight: 500,
              }}
            >
              {status}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Paper>

      <Divider sx={{ my: 4 }} />

      <Grid container spacing={isMobile ? 1 : 2}>
        {filteredOperations.map((op) => (
          <Grid item xs={12} sm={6} md={4} key={op.id}>
            <OperationCard operation={op} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Operations;
