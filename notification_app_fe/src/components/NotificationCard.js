import {
  Card,
  CardContent,
  Typography
} from "@mui/material";

export default function NotificationCard({
  notif
}) {

  return (

    <Card
      sx={{
        mb: 2,
        borderLeft:
          notif.Type === "Placement"
            ? "6px solid green"
            : notif.Type === "Result"
            ? "6px solid blue"
            : "6px solid orange"
      }}
    >

      <CardContent>

        <Typography variant="h6">
          {notif.Type}
        </Typography>

        <Typography>
          {notif.Message}
        </Typography>

        <Typography variant="caption">
          {notif.Timestamp}
        </Typography>

      </CardContent>

    </Card>
  );
}