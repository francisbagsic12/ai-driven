import {
  Box,
  Typography,
  Grid,
  Paper,
  LinearProgress,
  Chip,
  Divider,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import HomeWorkIcon from "@mui/icons-material/HomeWork";

const shelters = [
  {
    name: "Barangay Hall Evac Center",
    occupancy: 85,
    capacity: 100,
    status: "High",
  },
  {
    name: "Covered Court Shelter",
    occupancy: 40,
    capacity: 80,
    status: "Moderate",
  },
  {
    name: "Elementary School Gym",
    occupancy: 95,
    capacity: 100,
    status: "Critical",
  },
];

const getStatusColor = (status) => {
  switch (status) {
    case "High":
      return "warning";
    case "Moderate":
      return "info";
    case "Critical":
      return "error";
    default:
      return "default";
  }
};

const Shelters = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{ px: { xs: 2, sm: 3 }, py: 3 }}>
      <Typography
        variant={isMobile ? "h5" : "h4"}
        fontWeight={600}
        gutterBottom
      >
        🏠 Shelter Status
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
        Real-time occupancy and capacity alerts for evacuation centers.
      </Typography>

      <Grid container spacing={3}>
        {shelters.map((shelter, index) => {
          const percent = (shelter.occupancy / shelter.capacity) * 100;
          return (
            <Grid item xs={12} md={6} key={index}>
              <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
                <Box display="flex" alignItems="center" mb={1}>
                  <HomeWorkIcon color="primary" sx={{ mr: 1 }} />
                  <Typography variant="h6">{shelter.name}</Typography>
                </Box>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 1 }}
                >
                  {shelter.occupancy} out of {shelter.capacity} occupants
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={percent}
                  sx={{ height: 10, borderRadius: 5, mb: 1 }}
                  color={getStatusColor(shelter.status)}
                />
                <Chip
                  label={`${shelter.status} Alert`}
                  color={getStatusColor(shelter.status)}
                  size="small"
                />
              </Paper>
            </Grid>
          );
        })}
      </Grid>

      <Divider sx={{ my: 4 }} />
      <Typography variant="body2" color="text.secondary" align="center">
        Panatilihing ligtas ang ating mga kababayan sa pamamagitan ng maayos na
        pamamahala ng mga evacuation centers.
      </Typography>
    </Box>
  );
};

export default Shelters;
