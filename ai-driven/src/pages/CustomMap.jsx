import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import getLocation from "../utils/getLocation";
import InfoCard from "../components/InfoCard";
import { useEffect, useState, useContext } from "react";
import { Box } from "@mui/material";
import getAddress from "../utils/getAddress";
import address from "../utils/context";
import SearchBar from "../components/SearchBar";
import { io } from "socket.io-client";
import { useNavigate } from "react-router-dom";
const socket = io("https://server-test-k8vt.onrender.com"); // or your network IP
import L from "leaflet";
function CustomMap() {
  const myIcon = L.icon({
    iconUrl:
      "https://tse1.mm.bing.net/th/id/OIP.oZVPYPQtzAw2rIw48Fyy2QHaHa?pid=ImgDet&w=206&h=206&c=7&o=7&rm=3",
    iconSize: [32, 32],
  });
  const [userLocations, setUserLocations] = useState({});
  const [currentLocation, setCurrentLocation] = useState(null);
  const [placeName, setPlaceName] = useState({
    village: "",
    town: "",
    state: "",
  });
  const navigate = useNavigate();

  const curAddress = useContext(address);

  useEffect(() => {
    getLocation()
      .then((loc) => {
        setCurrentLocation(loc);
        socket.emit("sendLocation", loc); // send to server
        return getAddress(loc.lat, loc.lng);
      })
      .then((address) => {
        setPlaceName({
          village: address.village || "",
          town: address.town || "",
          state: address.state || "",
        });
      });

    socket.on("updateLocations", (locations) => {
      setUserLocations(locations); // update all markers
    });

    return () => {
      socket.disconnect();
    };
  }, []);
  // Only render the map once location is available
  if (!currentLocation) {
    return <p>Loading map...</p>;
  }

  return (
    <Box sx={{ position: "relative", height: "100vh", width: "100vw" }}>
      {/* Search Bar Overlay */}
      <SearchBar />
      {/*admin navigate*/}
      <Box
        sx={{
          position: "absolute",
          top: { xs: 8, md: 16 },
          right: { xs: 8, md: 16 },
          zIndex: 1000,
          backgroundColor: "white",
          borderRadius: "50%",
          padding: { xs: 0.5, md: 1 },
          boxShadow: 3,
          cursor: "pointer",
          background: "green",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: { xs: 36, md: 48 },
          height: { xs: 36, md: 48 },
        }}
        onClick={() => navigate("/adminLogin")}
      >
        <img
          src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
          alt="Admin"
          style={{
            width: "70%",
            height: "70%",
            objectFit: "contain",
          }}
        />
      </Box>

      {/* Map */}
      <MapContainer
        center={[currentLocation.lat, currentLocation.lng]}
        zoom={15}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
        />
        <Marker
          position={[currentLocation.lat, currentLocation.lng]}
          icon={myIcon}
        >
          <Popup>
            <address.Provider value={placeName}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <InfoCard />
              </Box>
            </address.Provider>
          </Popup>
        </Marker>
        {Object.entries(userLocations).map(([id, loc]) => (
          <Marker key={id} position={[loc.lat, loc.lng]}>
            <Popup>
              <address.Provider value={placeName}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <InfoCard />
                </Box>
              </address.Provider>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </Box>
  );
}

export default CustomMap;
