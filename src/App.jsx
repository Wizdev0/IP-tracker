import { useState, useEffect } from "react";
import { getIpData, detectSearchType } from "./api";
import { SearchInput } from "./Components/SearchInput";
import { SearchOutput } from "./Components/SearchOutput";
import { Map } from "./Components/Map";
import { Analytics } from '@vercel/analytics/react';



function App() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [ipData, setIpData] = useState({
    ip: "192.212.174.101",
    location: {
      country: "US",
      region: "New York",
      city: "Brooklyn",
      lat: 40.6501,
      lng: -73.9496,
      postalCode: "10001",
      timezone: "-05:00",
    },
    isp: "SpaceX Starlink",
  });

  useEffect(() => {
    const fetchUserIP = async () => {
      try {
        const data = await getIpData("", "ip");
        setIpData(data);
      } catch (error) {
        console.error("Failed to fetch your IP:", error);
      }
    };

    fetchUserIP();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!text.trim()) {
      setError("Please enter an IP address or domain.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const type = detectSearchType(text.trim());

      const data = await getIpData(text.trim(), type);

      setIpData(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SearchInput
        value={text}
        onChange={setText}
        handleSearch={handleSearch}
        loading={loading}
        error={error}
      />
      <SearchOutput value={text} ipData={ipData} />

      <Map ipData={ipData} />
      <Analytics />
    </>
  );
}

export default App;
