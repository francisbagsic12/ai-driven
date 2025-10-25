import {
  Grid,
  Box,
  Toolbar,
  Container,
  IconButton,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import SectionCard from "../components/SectionCard";

const Dashboard = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
  return (
    <Box
      sx={{ display: "flex", backgroundColor: "#f4f6f8", minHeight: "100vh" }}
    >
      {/* <Sidebar
        mobileOpen={mobileOpen}
        handleDrawerToggle={handleDrawerToggle}
        sidebarOpen={sidebarOpen}
        toggleSidebar={toggleSidebar}
      /> */}

      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, sm: 3 } }}>
        {/* <Toolbar
          sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            📊 LGU Disaster Dashboard
          </Typography>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ display: { sm: "none" } }}
            s
          >
            <MenuIcon />
          </IconButton>
        </Toolbar> */}

        <Container maxWidth="xl">
          <Grid container spacing={{ xs: 2, md: 3 }}>
            <Grid item xs={12}>
              <SectionCard title="🌀 Calamity Status">
                Typhoon Level 3 – Active
              </SectionCard>
            </Grid>
            <Grid item xs={12} md={6}>
              <SectionCard title="📍 Situation Overview">
                Affected Barangays, Population at Risk Lorem ipsum, dolor sit
                amet consectetur adipisicing elit. Est consectetur non earum
                obcaecati nam consequatur vitae explicabo ut pariatur, labore
                nihil, accusantium temporibus iure ab iusto quod tenetur cum
                eligendi. Impedit molestias accusamus eius ducimus nemo expedita
                ipsum magnam, iure corrupti quam porro ipsa. Quibusdam et eos
                quisquam doloribus beatae excepturi, ipsam omnis illum atque
                rerum hic perferendis mollitia fuga. Quos nemo voluptates, ex
                architecto dolores harum aut officia ipsa, eligendi facere fuga
                sit sapiente optio saepe, reprehenderit modi nostrum nulla
                dolorem animi voluptatem mollitia maiores ducimus. Unde,
                voluptatem et.
              </SectionCard>
            </Grid>
            <Grid item xs={12} md={6}>
              <SectionCard title="📡 Incident Feed">
                Citizen + Responder Reports
              </SectionCard>
            </Grid>
            <Grid item xs={12} md={6}>
              <SectionCard title="🤖 AI Recommendations">
                Deployments, Resource Allocation
              </SectionCard>
            </Grid>
            <Grid item xs={12} md={6}>
              <SectionCard title="🚚 Resources">
                Vehicles, Relief Packs, Medical Kits
              </SectionCard>
            </Grid>
            <Grid item xs={12} md={6}>
              <SectionCard title="🏠 Shelter Status">
                Occupancy %, Capacity Alerts
              </SectionCard>
            </Grid>
            <Grid item xs={12} md={6}>
              <SectionCard title="📊 Reports">
                SitRep, After-Action, Historical Trends
              </SectionCard>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Dashboard;
