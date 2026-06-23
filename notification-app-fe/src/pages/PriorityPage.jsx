import { useState } from "react";
import {
  Alert, Box, Button, CircularProgress,
  Divider, Slider, Stack, Typography,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import { NotificationCard } from "../components/NotificationCard";
import { useNotifications } from "../hooks/useNotifications";

const priorityMap = { Placement: 3, Result: 2, Event: 1 };

export function PriorityPage() {
  const [topN, setTopN] = useState(10);
  const [applied, setApplied] = useState(10);

  const { notifications, loading, error } = useNotifications({ limit: 100 });

  const prioritized = [...notifications]
    .sort((a, b) => {
      if (priorityMap[b.Type] !== priorityMap[a.Type]) {
        return priorityMap[b.Type] - priorityMap[a.Type];
      }
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    .slice(0, applied);

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", px: 2, py: 4 }}>
      <Stack direction="row" alignItems="center" spacing={1.5} mb={3}>
        <StarIcon sx={{ fontSize: 28, color: "warning.main" }} />
        <Typography variant="h5" fontWeight={700}>
          Priority Inbox
        </Typography>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      <Box sx={{ mb: 4, px: 1 }}>
        <Typography gutterBottom>
          Show top <strong>{topN}</strong> notifications
        </Typography>
        <Slider
          value={topN}
          onChange={(_, v) => setTopN(v)}
          min={5}
          max={20}
          step={5}
          marks={[
            { value: 5, label: "5" },
            { value: 10, label: "10" },
            { value: 15, label: "15" },
            { value: 20, label: "20" },
          ]}
          sx={{ maxWidth: 300 }}
        />
        <Button
          variant="contained"
          size="small"
          sx={{ mt: 1 }}
          onClick={() => setApplied(topN)}
        >
          Apply
        </Button>
      </Box>

      {loading && (
        <Box display="flex" justifyContent="center" py={6}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">Failed to load: {error}</Alert>
      )}

      {!loading && !error && (
        <Stack spacing={1.5}>
          {prioritized.map((n) => (
            <NotificationCard key={n.ID} notification={n} viewed={false} />
          ))}
        </Stack>
      )}
    </Box>
  );
}