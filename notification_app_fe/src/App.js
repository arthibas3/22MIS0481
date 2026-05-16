import {
  Tabs,
  Tab,
  Box
} from "@mui/material";

import {
  useState
} from "react";

import Home from "./pages/Home";
import Priority from "./pages/Priority";

function App() {

  const [tab,
    setTab] =
      useState(0);

  return (

    <Box>

      <Tabs
        value={tab}
        onChange={(e, val) =>
          setTab(val)
        }
        centered
      >

        <Tab label="All Notifications" />

        <Tab label="Priority Inbox" />

      </Tabs>

      {
        tab === 0
          ? <Home />
          : <Priority />
      }

    </Box>
  );
}

export default App;