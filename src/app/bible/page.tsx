"use client";

// pages/service-result.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import { Box, Grid, IconButton, TextField, Typography } from "@mui/material";
import { BibleType } from "@/_types/BibleType";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import HomeIcon from "@mui/icons-material/Home";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useRouter } from "next/navigation";
import VersesTimeline from "@/components/verses_timeline/VersesTimeline";

const Bible = () => {
  const [data, setData] = useState<Array<BibleType>>([]);
  const [verses, setVerses] = useState<Array<BibleType>>([]);

  const [dataSplit, setDataSplit] = useState<Array<Array<BibleType>>>([]);
  const [loading, setLoading] = useState(true);
  const [updated, setUpdated] = useState(false);
  const [verse, setVerse] = useState(0);
  const [step, setStep] = useState(2);
  const [bible, setBible] = useState<string | null>(null);
  const [bibleValid, setBibleValid] = useState<string | null>(null);
  const router = useRouter();

  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (bibleValid === null) return;
    fetchData(bibleValid);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bibleValid]);

  const fetchData = async (bible: string) => {
    try {
      setVerse(0);
      setStep(2);
      setLoading(true);
      const response = await axios.get(
        `http://localhost:4000/bibles/verses?query=${bible}`
      );
      setData(response.data);
      if (response.data.length > 0) {
        setVerses(response.data);
        setLoading(false);
        setUpdated(false);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    } finally {
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handlePrevVerse = () => {
    if (verse === 0) return;
    setVerse((verse) => verse - 1);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleNextVerse = () => {
    if (verse === verses.length - 1) return;
    setVerse((verse) => verse + 1);
  };

  const handleToChangeVerse = (verseToFind: number) => {
    
    const indexVerse = verses.findIndex(verse => verse.verse == verseToFind)
    
    console.log(verseToFind, indexVerse);
    if(indexVerse) setVerse(indexVerse)
  }

  const resetAll = () => {
    setVerse(0);
    setData([]);
    setDataSplit([]);
    setLoading(true);
    setStep(2);
    setBible(null);
    router.back();
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowUp" || event.key === "4") {
        handlePrevVerse();
      } else if (event.key === "ArrowDown" || event.key === "6") {
        handleNextVerse();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handlePrevVerse, handleNextVerse]);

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
            <Grid item xs={3}></Grid>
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
          <Grid
            item
            xs={0.5}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Box
              height={"50vh"}
              component="img"
              src="/rect_vert.svg"
              alt="Rect"
            />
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
              <Grid
                item
                sx={{
                  overflowY: "auto",
                  height: "94%",
                  scrollbarWidth: "none",
                }}
              >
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
                  <VersesTimeline verses={verses} targetId={verse} callbackToChangeVerse={(verse) => handleToChangeVerse(verse)} />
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
            </Grid>
          </Grid>
          <Grid
            item
            xs={0.5}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Box
              height={"50vh"}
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
