import { Box, Typography, Paper, Divider } from "@mui/material";
import RescueTeamList from "./RescueteamLists";
const RescueTeams = () => {
  return (
    <Box p={2}>
      <Typography variant="h4" gutterBottom>
        Rescue Teams
      </Typography>
      <Typography variant="body1" gutterBottom>
        Track deployment status, team locations, and readiness levels across all
        active rescue units.
      </Typography>

      <Paper elevation={3} sx={{ mt: 2, p: 2 }}>
        <Typography variant="h6">Active Teams</Typography>
        <Divider sx={{ my: 1 }} />
        <RescueTeamList />
      </Paper>
    </Box>
  );
};

export default RescueTeams;
