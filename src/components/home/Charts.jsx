import * as React from "react";
import { useSelector } from "react-redux";
import { Box, Card, Typography, useMediaQuery } from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { colors } from "../../styles/theme";
import { formatEuro } from "./KPICards";

const axisTick = { fill: "#475569", fontSize: 12 };

//* Betraege pro Tag zusammenzaehlen: { "2026-12-02": { Sales: .., Purchases: .. } }
const groupByDay = (sales = [], purchases = []) => {
  const days = {};
  const add = (list, key) =>
    list.forEach((item) => {
      //* Lokales Datum (nicht UTC), sonst landet 0:30 Uhr am Vortag:
      const d = new Date(item.createdAt);
      const day = [
        d.getFullYear(),
        String(d.getMonth() + 1).padStart(2, "0"),
        String(d.getDate()).padStart(2, "0"),
      ].join("-");
      days[day] = days[day] || { day, Sales: 0, Purchases: 0 };
      days[day][key] += item.amount || 0;
    });
  add(sales, "Sales");
  add(purchases, "Purchases");

  return Object.values(days)
    .sort((a, b) => a.day.localeCompare(b.day))
    .map((d) => ({
      ...d,
      label: d.day.split("-").reverse().slice(0, 2).join("."), //* "02.12"
    }));
};

//* Kompakte Achsen-Beschriftung: 1.500 -> "1,5 Tsd. €"
const compactEuro = (value) =>
  value.toLocaleString("de-DE", {
    style: "currency",
    currency: "EUR",
    notation: "compact",
    maximumFractionDigits: 1,
  });

//* Name direkt am letzten Punkt der Linie (zusaetzlich zur Legende):
//* dy verschiebt den Namen, damit sich beide Namen nicht ueberlappen.
const endLabel = (name, count, dy = 0) => ({ x, y, index }) =>
  index === count - 1 ? (
    <text x={x + 8} y={y + 4 + dy} fill="#0F172A" fontSize={12} fontWeight={600}>
      {name}
    </text>
  ) : null;

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <Box
      sx={{
        bgcolor: "background.paper",
        border: 1,
        borderColor: "divider",
        borderRadius: 2,
        boxShadow: 3,
        px: 1.5,
        py: 1,
      }}
    >
      <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
        {label}
      </Typography>
      {payload.map((entry) => (
        <Box key={entry.dataKey} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Box sx={{ width: 10, height: 2, bgcolor: entry.color, borderRadius: 1 }} />
          <Typography variant="body2" color="text.secondary">
            {entry.name}:
          </Typography>
          <Typography variant="body2" sx={{ fontVariantNumeric: "tabular-nums" }}>
            {formatEuro(entry.value)}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};

const Charts = () => {
  const { sales, purchases } = useSelector((state) => state.stock);
  const data = groupByDay(sales, purchases);
  const showDots = data.length <= 31;
  const isSmall = useMediaQuery("(max-width:600px)");

  //* Liegen die letzten Werte nah beieinander, Namen auseinanderschieben:
  const last = data[data.length - 1] || { Sales: 0, Purchases: 0 };
  const max = Math.max(1, ...data.map((d) => Math.max(d.Sales, d.Purchases)));
  const close = Math.abs(last.Sales - last.Purchases) / max < 0.08;
  const salesUp = last.Sales >= last.Purchases;
  const salesDy = close ? (salesUp ? -8 : 8) : 0;
  const purchasesDy = close ? (salesUp ? 8 : -8) : 0;

  return (
    <Card sx={{ mt: 3, p: { xs: 2, md: 3 } }}>
      <Typography variant="h6" component="h3">
        Sales & Purchases per Day
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Summe der Beträge pro Tag in Euro
      </Typography>

      {data.length === 0 ? (
        <Box
          sx={{
            height: 240,
            display: "grid",
            placeItems: "center",
            bgcolor: colors.muted,
            borderRadius: 2,
          }}
        >
          <Typography color="text.secondary">
            Noch keine Verkäufe oder Einkäufe vorhanden.
          </Typography>
        </Box>
      ) : (
        <ResponsiveContainer width="100%" height={360}>
          <LineChart data={data} margin={{ top: 8, right: isSmall ? 8 : 80, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke={colors.border} />
            <XAxis
              dataKey="label"
              tick={axisTick}
              tickLine={false}
              tickMargin={8}
              axisLine={{ stroke: colors.border }}
            />
            <YAxis
              tick={axisTick}
              tickLine={false}
              axisLine={false}
              width={isSmall ? 64 : 80}
              tickFormatter={compactEuro}
            />
            <Tooltip
              content={<ChartTooltip />}
              cursor={{ stroke: "#94A3B8", strokeWidth: 1, strokeDasharray: "4 4" }}
            />
            <Legend
              verticalAlign="top"
              align="right"
              iconType="plainline"
              height={32}
              formatter={(value) => (
                <span style={{ color: "#0F172A", fontSize: 13 }}>{value}</span>
              )}
            />
            <Line
              type="linear"
              dataKey="Sales"
              name="Sales"
              stroke={colors.sales}
              strokeWidth={2}
              dot={showDots ? { r: 4, strokeWidth: 2, fill: "#FFFFFF" } : false}
              activeDot={{ r: 6, stroke: "#FFFFFF", strokeWidth: 2 }}
              isAnimationActive={false}
              label={isSmall ? false : endLabel("Sales", data.length, salesDy)}
            />
            <Line
              type="linear"
              dataKey="Purchases"
              name="Purchases"
              stroke={colors.purchases}
              strokeWidth={2}
              dot={showDots ? { r: 4, strokeWidth: 2, fill: "#FFFFFF" } : false}
              activeDot={{ r: 6, stroke: "#FFFFFF", strokeWidth: 2 }}
              isAnimationActive={false}
              label={isSmall ? false : endLabel("Purchases", data.length, purchasesDy)}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
};

export default Charts;
