import * as React from "react";
import { styled } from "@mui/material/styles";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Collapse from "@mui/material/Collapse";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { red } from "@mui/material/colors";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShareIcon from "@mui/icons-material/Share";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useContext } from "react";
import address from "../utils/context";
import { Box } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme }) => ({
  marginLeft: "auto",
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest,
  }),
  variants: [
    {
      props: ({ expand }) => !expand,
      style: {
        transform: "rotate(0deg)",
      },
    },
    {
      props: ({ expand }) => !!expand,
      style: {
        transform: "rotate(180deg)",
      },
    },
  ],
}));

export default function InfoCard() {
  const [expanded, setExpanded] = React.useState(false);
  const userAddress = useContext(address);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  return (
    <Card
      sx={{
        width: "100%",
        maxWidth: 400,
        boxSizing: "border-box",
        padding: 1,
        border: "none",
      }}
    >
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe">
            R
          </Avatar>
        }
        action={
          <IconButton aria-label="settings">
            <MoreVertIcon />
          </IconButton>
        }
        title={`${userAddress.village} ${userAddress.town}${userAddress.state}`}
        subheader="September 14, 2016"
      />

      <CardContent>
        <Typography
          variant="body2"
          sx={{
            fontSize: { xs: "0.85rem", sm: "1rem" },
            color: "text.secondary",
          }}
        >
          This impressive paella is a perfect party dish...
        </Typography>
      </CardContent>
      <CardActions disableSpacing>
        <IconButton aria-label="add to favorites">
          <EmailIcon />
        </IconButton>

        <ExpandMore
          expand={expanded}
          onClick={handleExpandClick}
          aria-expanded={expanded}
          aria-label="show more"
        >
          <ExpandMoreIcon />
        </ExpandMore>
      </CardActions>
      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <CardContent>
          <Typography sx={{ marginBottom: 2, textAlign: "center" }}>
            Send a message:
          </Typography>
          <Box
            component="form"
            onSubmit={(e) => {
              e.preventDefault();
              const message = e.target.elements.message.value;
              console.log("Message sent:", message);
              e.target.reset();
            }}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center", // ✅ center horizontally
              justifyContent: "center", // ✅ center vertically if needed
              gap: 2,
              width: "100%",
            }}
          >
            <input
              name="message"
              type="text"
              placeholder="Type your message..."
              style={{
                padding: "8px",
                fontSize: "1rem",
                borderRadius: "4px",
                border: "1px solid #ccc",
                width: "90%", // ✅ responsive width
                maxWidth: "300px",
              }}
            />
            <button
              type="submit"
              style={{
                padding: "8px",
                fontSize: "1rem",
                backgroundColor: "#1976d2",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                width: "90%",
                maxWidth: "300px",
              }}
            >
              Send
            </button>
          </Box>
        </CardContent>
      </Collapse>
    </Card>
  );
}
