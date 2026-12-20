const API_KEY = import.meta.env.VITE_IPIFY_API_KEY;

export const detectSearchType = (value) => {
  const isIP = /^\d{1,3}(\.\d{1,3}){3}$/.test(value);

  return isIP ? "ip" : "domain";
};

export const getIpData = async (searchValue, type) => {
  try {
    let url = `https://geo.ipify.org/api/v2/country,city?apiKey=${API_KEY}`;

    if (searchValue.trim()) {
      const parameter = type === "domain" ? "domain" : "ipAddress";

      url += `&${parameter}=${encodeURIComponent(searchValue)}`;
    }

    const response = await fetch(url);
    const data = await response.json().catch(() => null);

    if (!response.ok) {
      if (response.status === 422) {
        throw new Error(
          "We couldn't find that IP address or domain. Check it and try again.",
        );
      }

      throw new Error("Something went wrong. Please try again.");
    }

    return data;
  } catch (error) {
    console.error("Something went wrong:", error);
    throw error;
  }
};

console.log(
  "IPIFY KEY STATUS:",
  API_KEY ? "FOUND" : "MISSING"
);