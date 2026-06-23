import { Box, Chip, Paper, Typography } from "@mui/material";

const typeColor = {
  Placement: "success",
  Result: "warning",
  Event: "info",
};

export function NotificationCard({ notification, viewed }) {
  const { ID, Type, Message, Timestamp } = notification;

  return (
    <Paper
      elevation={viewed ? 0 : 2}
      sx={{
        p: 2,
        borderLeft: 4,
        borderColor: viewed ? "grey.300" : `${typeColor[Type] || "primary"}.main`,
        backgroundColor: viewed ? "grey.50" : "white",
        opacity: viewed ? 0.75 : 1,
        transition: "all 0.2s",
      }}
    >
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={0.5}>
        <Chip
          label={Type}
          color={typeColor[Type] || "default"}
          size="small"
          sx={{ fontWeight: 600 }}
        />
        {!viewed && (
          <Chip label="New" color="primary" size="small" variant="outlined" />
        )}
      </Box>
      <Typography variant="body1" fontWeight={viewed ? 400 : 600} mt={1}>
        {Message}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        {new Date(Timestamp).toLocaleString()}
      </Typography>
    </Paper>
  );
}