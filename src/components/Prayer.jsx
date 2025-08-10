import React from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

export default function Prayer({ image, name, time }) {
  return (
    <>
      <Card
        sx={{
          width: "100%",
          borderRadius: 2,
          boxShadow: 3,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <CardMedia sx={{ height: 140 }} image={image} title="green " />
        <CardContent>
          <h2>{name}</h2>
          <Typography variant="h2" sx={{ color: "text.secondary" }}>
            {time}
          </Typography>
        </CardContent>
      </Card>
    </>
  );
}
