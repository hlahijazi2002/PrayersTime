import React from "react";
import { useState, useEffect } from "react";
import Prayer from "./Prayer";
import "../app.css";
import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { Box } from "@mui/material";

import axios from "axios";
import moment from "moment";
import "moment/dist/locale/ar";

import Fajr from "../assets/الفجر.jpg";
import Dhuhr from "../assets/الظهر.jpg";
import Asr from "../assets/العصر.jpg";
import Maghrib from "../assets/المغرب.jpg";
import Isha from "../assets/العشاء.jpg";

moment.locale("ar");

moment.updateLocale("ar", {
  postformat: (str) => str,
});

export default function Content() {
  const [timings, setTimings] = useState({
    Fajr: "",
    Dhuhr: "",
    Asr: "",
    Maghrib: "",
    Isha: "",
  });
  const countries = [
    {
      displayName: "فلسطين",
      apiName: "Palestine",
      cities: [
        { displayName: "غزة", apiName: "Gaza" },
        { displayName: "القدس", apiName: "Jerusalem" },
        { displayName: "الخليل", apiName: "Hebron" },
        { displayName: "رام الله", apiName: "Ramallah" },
      ],
    },
    {
      displayName: "الأردن",
      apiName: "Jordan",
      cities: [
        { displayName: "عمان", apiName: "Amman" },
        { displayName: "الزرقاء", apiName: "Zarqa" },
        { displayName: "إربد", apiName: "Irbid" },
      ],
    },
    {
      apiName: "UAE",
      displayName: "الإمارات",
      cities: [
        { apiName: "Dubai", displayName: "دبي" },
        { apiName: "Abu Dhabi", displayName: "أبوظبي" },
        { apiName: "Sharjah", displayName: "الشارقة" },
      ],
    },
    {
      apiName: "SA",
      displayName: "السعودية",
      cities: [
        { apiName: "Riyadh", displayName: "الرياض" },
        { apiName: "Jeddah", displayName: "جدة" },
        { apiName: "Medina", displayName: "المدينة المنورة" },
      ],
    },
    {
      apiName: "Iraq",
      displayName: "العراق",
      cities: [
        { apiName: "Baghdad", displayName: "بغداد" },
        { apiName: "Mosul", displayName: "الموصل" },
        { apiName: "Basra", displayName: "البصرة" },
      ],
    },
  ];

  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [selectedCity, setSelectedCity] = useState(countries[0].cities[0]);

  const getData = async () => {
    if (!selectedCountry || !selectedCity) return;

    const data = await axios.get(
      `https://api.aladhan.com/v1/timingsByCity/07-08-2025?city=${selectedCity.apiName}&country=${selectedCountry.apiName}`
    );
    setTimings(data.data.data.timings);
  };

  const handleCountryChange = (e) => {
    const country = countries.find((c) => c.apiName === e.target.value);
    setSelectedCountry(country);
    setSelectedCity(country?.cities[0] || null);
  };

  const handleCityChange = (e) => {
    const city = selectedCountry.cities.find(
      (c) => c.apiName === e.target.value
    );
    setSelectedCity(city);
  };

  const [date, setDate] = useState("");

  useEffect(() => {
    getData();
  }, [selectedCity]);

  const [nextPrayerIndex, setNextPrayerIndex] = useState(0);

  const PrayersArray = [
    {
      key: "Fajr",
      displayName: "الفجر",
    },
    {
      key: "Dhuhr",
      displayName: "الظهر",
    },
    {
      key: "Asr",
      displayName: "العصر",
    },
    {
      key: "Maghrib",
      displayName: " المغرب",
    },
    {
      key: "Isha",
      displayName: " العشاء",
    },
    {
      key: "Firstthird",
      displayName: " الثلث الاول",
    },
  ];

  useEffect(() => {
    let interval = setInterval(() => {
      getNextPrayer();
    }, 1000);

    const today = moment().format("LL | hh:mm A");
    setDate(today);

    return () => {
      clearInterval(interval);
    };
  }, [timings]);

  const [remainingTime, setRemainingTime] = useState("");
  const getNextPrayer = () => {
    const now = moment();
    let nextPrayer = null;
    if (
      now.isAfter(moment(timings["Fajr"], "hh:mm")) &&
      now.isBefore(moment(timings["Dhuhr"], "hh:mm"))
    ) {
      nextPrayer = 1;
    } else if (
      now.isAfter(moment(timings["Dhuhr"], "hh:mm")) &&
      now.isBefore(moment(timings["Asr"], "hh:mm"))
    ) {
      nextPrayer = 2;
    } else if (
      now.isAfter(moment(timings["Asr"], "hh:mm")) &&
      now.isBefore(moment(timings["Maghrib"], "hh:mm"))
    ) {
      nextPrayer = 3;
    } else if (
      now.isAfter(moment(timings["Maghrib"], "hh:mm")) &&
      now.isBefore(moment(timings["Isha"], "hh:mm"))
    ) {
      nextPrayer = 4;
    } else {
      nextPrayer = 0;
    }

    setNextPrayerIndex(nextPrayer);

    const nextPrayerTime = timings[PrayersArray[nextPrayer].key];

    const nextPrayerTimeMoment = moment(nextPrayerTime, "hh:mm");

    let remaining = moment(nextPrayerTime, "hh:mm").diff(now);

    if (remaining < 0) {
      const midNightDiff = moment("23:59:59", "hh:mm:ss").diff(now);
      const fjrTomidNightDiff = nextPrayerTimeMoment.diff(
        moment("00:00:00", "hh:mm:ss")
      );
      const diff = midNightDiff + fjrTomidNightDiff;
      remaining = diff;
    }

    const duration = moment.duration(remaining);
    setRemainingTime(
      `${String(duration.hours()).padStart(2, "0")}:${String(
        duration.minutes()
      ).padStart(2, "0")}:${String(duration.seconds()).padStart(2, "0")}`
    );
  };

  return (
    <>
      <Grid
        style={{ disply: "flex", justifyContent: "space-around" }}
        container
        spacing={2}
      >
        <Grid item xs={12} md={6}>
          <h4>{date}</h4>
          <h1>
            {selectedCountry?.displayName} - {selectedCity?.displayName}
          </h1>
        </Grid>
        <Grid item xs={12} md={6}>
          <h4>يتبقى على صلاة {PrayersArray[nextPrayerIndex].displayName}</h4>
          <h1>{remainingTime}</h1>
        </Grid>
      </Grid>

      <Divider style={{ borderColor: "white", opacity: ".1" }} />

      <Stack
        direction="row"
        justifyContent="center"
        flexWrap="wrap"
        marginTop="20px"
        gap={2}
      >
        <Box minWidth={150} flexGrow={1}>
          <Prayer image={Fajr} name="الفجر" time={timings.Fajr} />
        </Box>
        <Box minWidth={150} flexGrow={1}>
          <Prayer image={Dhuhr} name="الظهر" time={timings.Dhuhr} />
        </Box>
        <Box minWidth={150} flexGrow={1}>
          <Prayer image={Asr} name="العصر" time={timings.Asr} />
        </Box>
        <Box minWidth={150} flexGrow={1}>
          <Prayer image={Maghrib} name="المغرب" time={timings.Maghrib} />
        </Box>
        <Box minWidth={150} flexGrow={1}>
          <Prayer image={Isha} name="العشاء" time={timings.Isha} />
        </Box>
      </Stack>

      <Stack
        justifyContent={"space-around"}
        marginTop={"30px"}
        direction={{ xs: "column", sm: "row" }}
        gap={2}
        marginBottom={"20px"}
      >
        <FormControl
          fullWidth
          sx={{
            maxWidth: { xs: "100%", sm: 150, md: 200, lg: 250 },
          }}
          style={{ minWidth: 150 }}
        >
          <InputLabel>
            <span style={{ color: "white" }}>الدولة</span>
          </InputLabel>
          <Select
            style={{ color: "white" }}
            value={selectedCountry?.apiName || ""}
            onChange={handleCountryChange}
            label={"الدولة"}
          >
            {countries.map((country) => (
              <MenuItem key={country.apiName} value={country.apiName}>
                {country.displayName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl
          fullWidth
          sx={{
            maxWidth: { xs: "100%", sm: 150, md: 200, lg: 250 },
          }}
          style={{ minWidth: 150 }}
          disabled={!selectedCountry}
        >
          <InputLabel>
            <span style={{ color: "white" }}>المدينة</span>
          </InputLabel>
          <Select
            style={{ color: "white" }}
            value={selectedCity?.apiName || ""}
            onChange={handleCityChange}
            label={"المدينة"}
          >
            {selectedCountry &&
              selectedCountry.cities.map((city) => (
                <MenuItem key={city.apiName} value={city.apiName}>
                  {city.displayName}
                </MenuItem>
              ))}
          </Select>
        </FormControl>
      </Stack>
    </>
  );
}
