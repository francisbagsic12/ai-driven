import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

const OperationCard = ({ operation }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Card
      elevation={3}
      sx={{
        borderLeft: "6px solid #d32f2f",
        height: "100%",
        width: isMobile ? "100%" : "auto",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        p: isMobile ? 1.5 : 2,
        boxSizing: "border-box",
      }}
    >
      <CardContent>
        <Stack spacing={1}>
          <Typography
            variant={isMobile ? "subtitle1" : "h6"}
            sx={{ fontWeight: 600 }}
          >
            {operation.name}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            📍 {operation.location}
          </Typography>

          <Typography variant="body2">👥 Lead: {operation.lead}</Typography>

          <Chip
            label={operation.status}
            color={
              operation.status === "Active"
                ? "error"
                : operation.status === "Standby"
                ? "warning"
                : "success"
            }
            size="small"
            sx={{ alignSelf: "start" }}
          />
        </Stack>
      </CardContent>
    </Card>
  );
};

export default OperationCard;
