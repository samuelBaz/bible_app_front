"use client";

// pages/service-result.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import {
  Box,
  Grid,
  IconButton,
  Slider,
  TextField,
  Typography,
} from "@mui/material";
import rtfToPlainText from "@/_utils/richTextToPlainText";
import { BibleType } from "@/_types/BibleType";
import { countWords, splitList } from "@/_utils/splitList";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import HomeIcon from "@mui/icons-material/Home";
import SettingsIcon from "@mui/icons-material/Settings";
import LightModeIcon from "@mui/icons-material/LightMode";
import VerifiedIcon from "@mui/icons-material/Verified";
import DialogConfig from "@/components/dialog_config";
import { useRouter } from "next/navigation";
import dayjs from "dayjs";

const Bible = () => {
  const [data, setData] = useState<Array<BibleType>>([]);
  const [dataSplit, setDataSplit] = useState<Array<Array<BibleType>>>([]);
  const [loading, setLoading] = useState(true);
  const [updated, setUpdated] = useState(false);
  const [page, setPage] = useState(0);
  const [step, setStep] = useState(2);
  const [bible, setBible] = useState<string | null>(null);
  const [bibleValid, setBibleValid] = useState<string | null>(null);
  const router = useRouter();

  const [openConfig, setOpenConfig] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dataSplit.length === 0) return;
    const versesSplit = splitList(data, step);
    setDataSplit(versesSplit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  useEffect(() => {
    if (bibleValid === null) return;
    fetchData(bibleValid);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bibleValid]);

  const fetchData = async (bible: string) => {
    try {
      setPage(0);
      setStep(2);
      setLoading(true);
      const response = await axios.get(
        `http://localhost:4000/bibles/verses?query=${bible}`
      );
      setData(response.data);
      if (response.data.length > 0) {
        const versesSplit = splitList(response.data, step);
        setDataSplit(versesSplit);
        setLoading(false);
        setUpdated(false);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    } finally {
    }
  };

  const handlePrevPage = () => {
    setPage(page => page - 1)
  };

  const handleNextPage = () => {
    setPage((page) => page + 1);
  };

  const handleSliderChange = (event: Event, newValue: number | number[]) => {
    setStep(newValue as number);
  };

  const resetAll = () => {
    setPage(0);
    setData([]);
    setDataSplit([]);
    setLoading(true);
    setStep(2);
    setBible(null);
    router.back();
  };

  useEffect(() => {
    const handleKeyDown = (event: any) => {
      if (event.key === "4") {
        handlePrevPage();
      } else if (event.key === "6") {
        handleNextPage();
      }
    };

    // Agregar el listener de evento al cargar el componente
    window.addEventListener("keydown", handleKeyDown);

    // Limpiar el listener al desmontar el componente
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <Grid container sx={{ height: "100vh", overflow: "hidden" }}>
        <Grid
          item
          xs={12}
          display={"flex"}
          justifyContent={"space-between"}
          mx={4}
        >
          <Grid
            container
            direction={"row"}
            sx={{ justifyContent: "space-between", alignItems: "center" }}
          >
            <Grid item xs={3}>
              <Box
                sx={{
                  border: "2px solid #D4AF37",
                  backgroundColor: "transparent",
                  zIndex: 1000,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  padding: "5px",
                  borderRadius: "15px",
                  boxShadow: "0 4px 8px rgba(212,175,55,0.3)",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: "0 6px 12px rgba(212,175,55,0.4)",
                    borderColor: "#FFD700",
                  },
                }}
              >
                <Typography
                  color={dark ? "white" : "black"}
                  fontSize={45}
                  fontWeight="500"
                >
                  {`Cbba ${dayjs().format("DD MMM YYYY")}`}
                  {/* {`Cbba 02 Mar 2025`} */}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={4}>
              <Box width={"100%"} component="img" src="/rect.svg" alt="Rect" />
            </Grid>
            <Grid item xs={4}>
              <Box
                sx={{
                  border: "2px solid #D4AF37",
                  backgroundColor: "transparent",
                  zIndex: 1000,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  padding: "5px",
                  borderRadius: "15px",
                  boxShadow: "0 4px 8px rgba(212,175,55,0.3)",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.10)",
                    boxShadow: "0 6px 12px rgba(212,175,55,0.4)",
                    borderColor: "#FFD700",
                  },
                }}
              >
                <Typography
                  color={dark ? "white" : "black"}
                  fontSize={50}
                  fontWeight="900"
                >
                  {bible}
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Grid>
        <Grid container>
          <Grid item xs={0.5} sx={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
            <Box
              height={'50vh'}
            >
              <Slider
                sx={{mt: 1, color: '#D4AF37'}}
                aria-label="Versos"
                orientation={'vertical'}
                defaultValue={step}
                value={typeof step === 'number' ? step : 0}
                onChange={handleSliderChange}
                valueLabelDisplay="auto"
                shiftStep={30}
                step={1}
                marks
                min={1}
                max={5}
              />

            </Box>
          </Grid>
          <Grid item xs={11}>
            <Grid
              container
              display={"flex"}
              flexDirection={"column"}
              justifyContent={"space-between"}
              mx={4}
              height={"87vh"}
              sx={{ overflow: "hidden" }}
            >
              <Grid item sx={{ overflowY: "auto", height: "94%" }}>
                {loading ? (
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      opacity: 0.3,
                    }}
                  >
                    <Box
                      height={"50vh"}
                      component="img"
                      src="/logo_light.svg"
                      alt="Logo"
                    />
                    <Typography
                      fontSize={42}
                      fontWeight={300}
                      fontFamily={"Roboto"}
                    >
                      IGLESIA EVANGELICA PENTECOSTAL
                    </Typography>
                    <Typography
                      fontSize={64}
                      fontWeight={900}
                      fontFamily={"Roboto"}
                    >
                      JESUCRISTO LA VID VERDADERA
                    </Typography>
                  </Box>
                ) : (
                  <Box
                    sx={{
                      background: dark ? "#000000B3" : "white",
                      borderRadius: "50px",
                      padding: 4,
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    {dataSplit![page] &&
                      dataSplit![page].map((verse) => {
                        return (
                          <Grid
                            container
                            key={verse.verse}
                            sx={{
                              display: "flex",
                              flexDirection: "row",
                            }}
                          >
                            <Grid item xs={1}>
                              <Typography
                                color={dark ? "white" : "black"}
                                fontSize={78}
                                fontWeight="900"
                              >
                                {`${verse.verse}`}
                              </Typography>
                            </Grid>
                            <Grid item xs={11}>
                              <Typography
                                color={dark ? "white" : "black"}
                                fontSize={78}
                                fontWeight="900"
                                sx={{
                                  lineHeight: 1.2,
                                  cursor: "pointer",
                                  transition: "all 0.3s ease",
                                  "&:hover": {
                                    transform: "translateX(-1%) scale(1.04)",
                                    boxShadow:
                                      "0 6px 12px rgba(212,175,55,0.4)",
                                    border: "4px solid #D4AF37",
                                    borderRadius: "15px",
                                  },
                                }}
                              >
                                {rtfToPlainText(verse.text)}
                              </Typography>
                            </Grid>
                          </Grid>
                        );
                      })}
                    <Grid container display={"flex"} justifyContent={"end"}>
                      <Grid item color={dark ? "white" : "black"}>
                        <IconButton
                          aria-label="delete"
                          size="large"
                          color="inherit"
                          disabled={page === 0}
                          onClick={handlePrevPage}
                        >
                          <ArrowBackIcon fontSize="inherit" />
                        </IconButton>
                      </Grid>
                      <Grid item color={dark ? "white" : "black"}>
                        <IconButton
                          aria-label="delete"
                          size="large"
                          color="inherit"
                          disabled={page === dataSplit.length - 1}
                          onClick={handleNextPage}
                        >
                          <ArrowForwardIcon fontSize="inherit" />
                        </IconButton>
                      </Grid>
                    </Grid>
                  </Box>
                )}
              </Grid>
              <Grid
                item
                display={"flex"}
                justifyContent={"end"}
                flexDirection={"row"}
                mx={4}
                height={"6%"}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <TextField
                    id="outlined-basic"
                    fullWidth
                    label="Versículo"
                    variant="outlined"
                    color="primary"
                    value={bible}
                    onChange={(event) => {
                      setBible(event.target.value);
                    }}
                    InputProps={{
                      sx: {
                        color: "black",
                      },
                    }}
                  />
                  <Box color={dark ? "white" : "black"} mx={1}>
                    <IconButton
                      aria-label="delete"
                      size="medium"
                      color="inherit"
                      onClick={() => setBibleValid(bible)}
                    >
                      <CheckCircleIcon fontSize="inherit" />
                    </IconButton>
                  </Box>
                </Box>
                {/* <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Box color={dark ? "white" : "black"} mx={1}>
                    <IconButton
                      aria-label="delete"
                      size="medium"
                      color="inherit"
                      onClick={() => setOpenConfig(true)}
                    >
                      <SettingsIcon fontSize="inherit" />
                    </IconButton>
                  </Box>
                </Box> */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Box color={dark ? "white" : "black"} mx={1}>
                    <IconButton
                      aria-label="delete"
                      size="medium"
                      color="inherit"
                      onClick={() => setDark((dark) => !dark)}
                    >
                      <LightModeIcon fontSize="inherit" />
                    </IconButton>
                  </Box>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Box color={dark ? "white" : "black"} mx={1}>
                    <IconButton
                      aria-label="delete"
                      size="medium"
                      color="inherit"
                      onClick={() => resetAll()}
                    >
                      <HomeIcon fontSize="inherit" />
                    </IconButton>
                  </Box>
                </Box>
              </Grid>
              <DialogConfig
                openConfig={openConfig}
                step={step}
                handleSliderChange={handleSliderChange}
                accionCancelar={() => setOpenConfig(false)}
                accionCorrecta={() => {}}
              />
            </Grid>
          </Grid>
          <Grid item xs={0.5} sx={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
            <Box
              height={'50vh'}
              component="img"
              src="/rect_vert.svg"
              alt="Rect"
            />
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Bible;
