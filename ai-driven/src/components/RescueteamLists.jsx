import { List, ListItem, ListItemText } from "@mui/material";

const dummyTeams = [
  { id: 1, name: "Team Alpha", location: "Barangay 3", status: "Deployed" },
  { id: 2, name: "Team Bravo", location: "Municipal HQ", status: "On Standby" },
];

const RescueTeamList = () => {
  return (
    <List>
      {dummyTeams.map((team) => (
        <ListItem key={team.id}>
          <ListItemText
            primary={`${team.name} - ${team.location}`}
            secondary={`Status: ${team.status}`}
          />
        </ListItem>
      ))}
    </List>
  );
};

export default RescueTeamList;
