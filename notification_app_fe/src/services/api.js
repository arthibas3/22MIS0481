import axios from "axios";

const API =
  "http://localhost:3001/notifications";

export const fetchNotifications =
  async (
    page = 1,
    limit = 10,
    type = ""
  ) => {

    let url =
      `${API}?page=${page}&limit=${limit}`;

    if (type) {
      url +=
        `&notification_type=${type}`;
    }

    const response =
      await axios.get(url);

    return response.data.notifications;
};