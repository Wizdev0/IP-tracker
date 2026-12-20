# Frontend Mentor - IP address tracker solution

This is a solution to the [IP address tracker challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/ip-address-tracker-I8-0yYAH0). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)



## Overview

### The challenge

Users should be able to:

- View the optimal layout for each page depending on their device's screen size
- See hover states for all interactive elements on the page
- See their own IP address on the map on the initial page load
- Search for any IP addresses or domains and see the key information and location
- Zoom in and out of the Map

### Screenshot

![](../Tracker/src/assets/IP-SS.png)



### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library
-APIs


### What I learned

I learnt how to use "Props" in react, how to also use the "leaflet" package and the "Ipify" API, I learnt a lot on how to use APIs...

To see how you can add code snippets, see below:


```js
import { useState, useEffect } from "react";
import { getIpData, detectSearchType } from "./api";
import { SearchInput } from "./Components/SearchInput";
import { SearchOutput } from "./Components/SearchOutput";
import { Map } from "./Components/Map";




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
    </>
  );
}

export default App;

```


### Continued development

I still have a lot to learn...


### AI Collaboration

I used ChatGPT for the logic and styling of the project, It did most of the work, but made minor error in the styling...

## Author

- Frontend Mentor - [@Wizdev0](https://www.frontendmentor.io/profile/Wizdev0)
- Twitter - [@otutech](https://www.twitter.com/otutech)
- Email: [otuwewisdom01@gmail.com](mailto:otuwewisdom01@gmail.com)

**Note: Delete this note and add/remove/edit lines above based on what links you'd like to share.**


