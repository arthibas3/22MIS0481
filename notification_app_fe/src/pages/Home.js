import {
  Container,
  Typography,
  MenuItem,
  Select
} from "@mui/material";

import {
  useEffect,
  useState
} from "react";

import NotificationCard
from "../components/NotificationCard";

import {
  fetchNotifications
} from "../services/api";

export default function Home() {

  const [notifications,
    setNotifications] =
      useState([]);

  const [type,
    setType] =
      useState("");

  useEffect(() => {

    loadNotifications();

  }, [type]);

  const loadNotifications =
    async () => {

      const data =
        await fetchNotifications(
          1,
          10,
          type
        );

      setNotifications(data);
    };

  return (

    <Container sx={{ mt: 4 }}>

      <Typography
        variant="h4"
        gutterBottom
      >
        All Notifications
      </Typography>

      <Select
        value={type}
        onChange={(e) =>
          setType(e.target.value)
        }
        displayEmpty
        sx={{ mb: 3 }}
      >

        <MenuItem value="">
          All
        </MenuItem>

        <MenuItem value="Event">
          Event
        </MenuItem>

        <MenuItem value="Result">
          Result
        </MenuItem>

        <MenuItem value="Placement">
          Placement
        </MenuItem>

      </Select>

      {
        notifications.map((notif) => (

          <NotificationCard
            key={notif.ID}
            notif={notif}
          />

        ))
      }

    </Container>
  );
}