import {
  Box,
  Typography,
  Grid,
  Paper,
  Button,
  Divider,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import TipsAndUpdatesIcon from "@mui/icons-material/TipsAndUpdates";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

const AIAssistant = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{ px: { xs: 2, sm: 3 }, py: 3 }}>
      <Typography
        variant={isMobile ? "h5" : "h4"}
        fontWeight={600}
        gutterBottom
      >
        🤖 AI Assistant
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
        Katulad ko, nagbibigay ng rekomendasyon at tulong para sa mas mabilis at
        matalinong desisyon sa panahon ng sakuna.
      </Typography>

      <Grid container spacing={3}>
        {/* Recommendation Panel */}
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
            <Box display="flex" alignItems="center" mb={2}>
              <TipsAndUpdatesIcon color="primary" sx={{ mr: 1 }} />
              <Typography variant="h6">Matalinong Rekomendasyon</Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Batay sa real-time na datos, ang AI ay nagbibigay ng mungkahi kung
              saan dapat mag-deploy ng resources, anong barangay ang dapat
              unahin, at kung anong uri ng tulong ang kinakailangan.
            </Typography>
            <Button variant="contained" sx={{ mt: 2 }}>
              Tingnan ang mga Rekomendasyon
            </Button>
          </Paper>
        </Grid>

        {/* Assistance Panel */}
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
            <Box display="flex" alignItems="center" mb={2}>
              <SupportAgentIcon color="secondary" sx={{ mr: 1 }} />
              <Typography variant="h6">Tulong sa Desisyon</Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Sagutin ang mga tanong ng LGU officers tungkol sa kasalukuyang
              sitwasyon, mga susunod na hakbang, at mga historical trends gamit
              ang AI-powered insights.
            </Typography>
            <Button variant="outlined" sx={{ mt: 2 }}>
              Simulan ang Konsultasyon
            </Button>
          </Paper>
        </Grid>

        {/* Divider Section */}
        <Grid item xs={12}>
          <Divider sx={{ my: 4 }} />
          <Typography variant="body2" color="text.secondary" align="center">
            Ang AI Assistant ay bahagi ng ating layunin na gawing mas matalino,
            mabilis, at makatao ang disaster response.
          </Typography>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AIAssistant;
