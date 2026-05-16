import {
  Container,
  Typography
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

export default function Priority() {

  const [notifications,
    setNotifications] =
      useState([]);

  useEffect(() => {

    loadPriority();

  }, []);

  const getWeight = (type) => {

    switch(type) {

      case "Placement":
        return 3;

      case "Result":
        return 2;

      case "Event":
        return 1;

      default:
        return 0;
    }
  };

  const loadPriority =
    async () => {

      const data =
        await fetchNotifications(
          1,
          20
        );

      const sorted =
        data.sort((a, b) => {

          const weightDiff =
            getWeight(b.Type)
            - getWeight(a.Type);

          if (weightDiff !== 0)
            return weightDiff;

          return (
            new Date(b.Timestamp)
            - new Date(a.Timestamp)
          );
        });

      setNotifications(
        sorted.slice(0, 10)
      );
    };

  return (

    <Container sx={{ mt: 4 }}>

      <Typography
        variant="h4"
        gutterBottom
      >
        Priority Notifications
      </Typography>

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
