class Notification {

  constructor(id, type, message, createdAt) {

    this.id = id;
    this.type = type;
    this.message = message;
    this.createdAt = new Date(createdAt);
  }
}

const notifications = [

  new Notification(
    1,
    "Placement",
    "TCS Hiring",
    "2026-05-16T10:00:00"
  ),

  new Notification(
    2,
    "Event",
    "Hackathon",
    "2026-05-15T08:00:00"
  ),

  new Notification(
    3,
    "Result",
    "Semester Result",
    "2026-05-16T09:00:00"
  ),

  new Notification(
    4,
    "Placement",
    "Infosys Hiring",
    "2026-05-16T11:00:00"
  ),

  new Notification(
    5,
    "Event",
    "Tech Fest",
    "2026-05-14T07:00:00"
  ),
];

function getPriority(type) {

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
}

function getTopNotifications(
  notifications,
  n = 10
) {

  return notifications

    .sort((a, b) => {

      const priorityDiff =

        getPriority(b.type)
        - getPriority(a.type);

      if (priorityDiff !== 0)
        return priorityDiff;

      return b.createdAt - a.createdAt;
    })

    .slice(0, n);
}

const topNotifications =

  getTopNotifications(notifications);

console.log(
  "Top Priority Notifications:\n"
);

topNotifications.forEach((notif) => {

  console.log(

    `[${notif.type}] ${notif.message} - ${notif.createdAt}`

  );
});