 import { useState } from "react";

import useDevices from "../../hooks/useDevices";

import PowerCard from "./Power1Card";
import RoomCard from "./RoomCard";
import AlertPanel from "./AlertPanel";
import SearchBar from "./SearchBar";
import SettingsPanel from "./SettingsPanel";

import ConnectionStatus from "../common/ConnectionStatus";
import PowerChart from "../charts/PowerChart";

export default function Dashboard() {
  const {
    devices,
    power,
    history,
    alerts,
  } = useDevices();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

   
  const filteredDevices = devices.filter((device) => {
    const matchesSearch = device.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" || device.type === filter;

    return matchesSearch && matchesFilter;
  });

  // Rooms
  const drawing = filteredDevices.filter(
    (device) => device.room === "Drawing Room"
  );

  const work1 = filteredDevices.filter(
    (device) => device.room === "Work Room 1"
  );

  const work2 = filteredDevices.filter(
    (device) => device.room === "Work Room 2"
  );

  return (
    <div className="max-w-7xl mx-auto p-6">

       

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">

        <ConnectionStatus />

      </div>

       

      <SearchBar
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
      />

      

      <PowerCard power={power} />

      

      <PowerChart history={history} />

      

       
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 mt-6">

        <RoomCard
          room="Drawing Room"
          devices={drawing}
        />

        <RoomCard
          room="Work Room 1"
          devices={work1}
        />

        <RoomCard
          room="Work Room 2"
          devices={work2}
        />

      </div>

      

      <AlertPanel alerts={alerts} />
    </div>
  );
}