import "./App.css";

import { createTheme, ThemeProvider } from "@mui/material/styles";
// REACT
import { useEffect, useState } from "react";
// METERIAL UI COMPONENT
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";

// EXTERNAL LIBRARIES
import axios from "axios";
import { useTranslation } from "react-i18next";
import moment from "moment/moment";
import "moment/min/locales";
moment.locale("en");

const theme = createTheme({
  typography: { fontFamily: ["robot"] },
});
let cancelAxios = null;
function App() {
  const { t, i18n } = useTranslation();

  const [dateAndTime, setDateAndTime] = useState("");
  const [temp, setTemp] = useState({
    number: null,
    description: "",
    min: null,
    max: null,
    icon: null,
  });
  const [local, setLocal] = useState("fi");
  // ==== EVENT HANDLERS ====
  function handleLanguageClick() {
    if (local == "en") {
      setLocal("fi");
      i18n.changeLanguage("fi");
      moment.locale("fi");
    } else {
      setLocal("en");
      i18n.changeLanguage("en");
      moment.locale("en");
    }
    setDateAndTime(moment().format("MMMM Do YYYY, h:mm:ss a"));
  }
  useEffect(() => {
    i18n.changeLanguage(local);
    setDateAndTime(moment().format("MMMM Do YYYY, h:mm:ss a"));
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=60.192059&lon=24.945831&appid=fd3f301597e95071d052a175fec06e44",
        {
          cancelToken: new axios.CancelToken((c) => {
            cancelAxios = c;
          }),
        }
      )
      .then(function (response) {
        // handle success
        const responseTemp = Math.round(response.data.main.temp - 272.15);
        const min = Math.round(response.data.main.temp_min - 272.15);
        const max = Math.round(response.data.main.temp_max - 272.15);
        const description = response.data.weather[0].description;
        const responseIcon = response.data.weather[0].icon;

        setTemp({
          number: responseTemp,
          min: min,
          max: max,
          description: description,
          icon: ` https://openweathermap.org/img/wn/${responseIcon}@2x.png`,
        });
        console.log(response);
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      });
    return () => {
      console.log("canceling");
      cancelAxios();
    };
  }, []);
  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm">
          {/* CONTENT CONTAINER */}
          <div
            style={{
              height: "100vh",

              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
            }}
          >
            {/* CARD */}
            <div
              style={{
                background: "blue",
                width: "100%",
                color: "white",
                padding: "10px",
                borderRadius: "15px",
                boxShadow: "0px 11px 1px rgba(0,0,0,0.05)",
              }}
            >
              {/* CONTENT */}
              <div>
                {/* CITY & TIME */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "end",
                    justifyContent: "start",
                  }}
                >
                  <Typography
                    variant="h2"
                    style={{ marginLeft: "20px", fontWeight: "600" }}
                  >
                    Helsinki
                  </Typography>
                  <Typography variant="h5" style={{ marginLeft: "20px" }}>
                    {dateAndTime}
                  </Typography>
                </div>
                {/* == CITY & TIME ==*/}
                <hr />
                {/* CONTAINER OF DEGREE +CLOUD ICON */}
                <div
                  style={{ display: "flex", justifyContent: "space-around" }}
                >
                  {/* DEGREE & DESCRIPTION */}
                  <div>
                    {/* TEMP */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <Typography variant="h1" style={{ textAlign: "right" }}>
                        {temp.number}
                      </Typography>
                      <img src={temp.icon} />
                    </div>
                    {/* ==TEMP== */}
                    <Typography variant="h6">{temp.description}</Typography>
                    {/* MIN & MAX */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <h5>
                        {t("Minor")}:{temp.min}
                      </h5>
                      <h5 style={{ margin: "0px 2px" }}> & </h5>
                      <h5>
                        {t("Major")}:{temp.max}
                      </h5>
                    </div>
                  </div>

                  {/* == DEGREE & DESCRIPTION == */}
                  <CloudIcon style={{ fontSize: "200px", color: "white" }} />
                </div>
                {/* ==CONTAINER OF DEGREE +CLOUD ICON== */}
              </div>
              {/*== content ==*/}
            </div>
            {/*== CARD ==*/}
            {/* TRANSLATION CONTAINER */}
            <div
              dir="rtl"
              style={{
                width: "100%",
                marginTop: "20px",
                display: "flex",
                justifyContent: "end",
              }}
            >
              <Button
                style={{ color: "black", fontWeight: "600" }}
                variant="text"
                onClick={handleLanguageClick}
              >
                {local == "en" ? "To Finnish" : "To English"}
              </Button>
            </div>
            {/* TRANSLATION CONTAINER */}
          </div>

          {/* == CONTENT CONTAINER == */}
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;
