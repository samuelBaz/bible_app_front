import React, { useEffect, useState } from "react";
import "./VersesTimeline.css";
import { BibleType } from "@/_types/BibleType";
import { Box, Grid, Typography } from "@mui/material";
import rtfToPlainText from "@/_utils/richTextToPlainText";

interface Props {
  verses: BibleType[];
  targetId: number;
  callbackToChangeVerse: (verse: number) => void;
}

const VersesTimeline: React.FC<Props> = ({
  verses,
  targetId,
  callbackToChangeVerse,
}) => {
  const previous = verses.slice(0, targetId);
  const current = verses[targetId];
  const next = verses.slice(targetId + 1);

  const [dark, setDark] = useState(false);

  useEffect(() => {
    const el = document.getElementById("currentVerse");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [targetId]);

  const renderVerses = (list: BibleType[]) =>
    list.map((verse) => (
      <Grid
        container
        key={verse.verse}
        sx={{
          display: "flex",
          flexDirection: "row",
        }}
      >
        <Grid item xs={1}>
          <Box
            component={'div'}
            sx={{ cursor: "pointer" }}
            onClick={() => callbackToChangeVerse(verse.verse)}
          >
            <Typography
              color={dark ? "white" : "#C0C0C0"}
              fontSize={76}
              fontWeight="800"
            >
              {`${verse.verse}`}
            </Typography>
          </Box>
        </Grid>
        <Grid item xs={11}>
          <Typography
            color={dark ? "white" : "#C0C0C0"}
            fontSize={76}
            fontWeight="800"
            sx={{
              lineHeight: 1.2,
            }}
          >
            {rtfToPlainText(verse.text)}
          </Typography>
        </Grid>
      </Grid>
    ));

  return (
    <div className="timeline-container">
      <div className="timeline">
        <div className="verses previous">{renderVerses(previous)}</div>
        <div className="verse current" id="currentVerse">
          <Grid
            container
            key={current.verse}
            sx={{
              display: "flex",
              flexDirection: "row",
            }}
          >
            <Grid item xs={1}>
              <Typography
                color={dark ? "white" : "black"}
                fontSize={82}
                fontWeight="900"
              >
                {`${current.verse}`}
              </Typography>
            </Grid>
            <Grid item xs={11}>
              <Typography
                color={dark ? "white" : "black"}
                fontSize={82}
                fontWeight="900"
                sx={{
                  lineHeight: 1.2,
                }}
              >
                {rtfToPlainText(current.text)}
              </Typography>
            </Grid>
          </Grid>
        </div>
        <div className="verses next">{renderVerses(next)}</div>
      </div>
    </div>
  );
};

export default VersesTimeline;
