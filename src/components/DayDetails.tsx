import { motion } from "motion/react";
import { TravelDay, WeatherInfo, OutfitSuggestion } from "../types";
import { Sun, Cloud, CloudRain, Snowflake, Shirt, MapPin } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { Box, Stack, Group, Text, Title, Badge, Paper } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";

interface DayDetailsProps {
  day: TravelDay;
  weather: WeatherInfo | null;
  outfit: OutfitSuggestion | null;
}

const WeatherIconMap: Record<string, typeof Sun> = {
  Sun,
  Cloud,
  CloudRain,
  Snow: Snowflake,
};

export default function DayDetails({ day, weather, outfit }: DayDetailsProps) {
  const isLarge = useMediaQuery("(min-width: 1024px)");
  const WeatherIcon = WeatherIconMap[weather?.icon || "Sun"] || Sun;

  return (
    <Box
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gap: 'var(--mantine-spacing-xl)',
      }}
    >
      {/* Weather Widget */}
      <Box style={{ gridColumn: isLarge ? 'span 5' : 'span 12' }}>
        <Box
          component={motion.div}
          key={`weather-${day.date}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'linear-gradient(135deg, var(--mantine-color-blue-5) 0%, var(--mantine-color-indigo-6) 100%)',
            borderRadius: '24px',
            padding: '24px',
            color: 'white',
            minHeight: '220px',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          }}
        >
          <Group justify="space-between" align="start">
            <Stack gap={0}>
              <Text size="xs" fw={700} c="blue.1" style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }}>{day.date}</Text>
              <Title order={3} fw={700}>สภาพอากาศ</Title>
            </Stack>
            <Box bg="rgba(255,255,255,0.2)" p={8} style={{ borderRadius: '12px' }}>
              <WeatherIcon size={24} />
            </Box>
          </Group>

          <Stack gap="md">
            <Group align="baseline" gap="xs">
              <Text size="56px" fw={900} style={{ letterSpacing: '-0.04em', lineHeight: 1 }}>
                {weather ? `${weather.temp}°` : "—"}
              </Text>
              <Text fw={500} size="lg" c="blue.1">{weather?.condition || "ไม่มีข้อมูล"}</Text>
            </Group>
            <Box
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: 'var(--mantine-spacing-md)',
              }}
            >
              <Box bg="rgba(255,255,255,0.18)" p="xs" style={{ borderRadius: '12px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.25)' }}>
                <Text size="10px" fw={900} c="blue.1" style={{ textTransform: 'uppercase' }}>สูงสุด</Text>
                <Text size="sm" fw={700}>{weather ? `${weather.temp}°C` : "—"}</Text>
              </Box>
              <Box bg="rgba(255,255,255,0.12)" p="xs" style={{ borderRadius: '12px', textAlign: 'center' }}>
                <Text size="10px" fw={900} c="blue.1" style={{ textTransform: 'uppercase' }}>ต่ำสุด</Text>
                <Text size="sm" fw={700}>{weather ? `${weather.low}°C` : "—"}</Text>
              </Box>
            </Box>
            {weather?.note && (
              <Text size="xs" c="blue.0" style={{ lineHeight: 1.4 }}>{weather.note}</Text>
            )}
          </Stack>
        </Box>
      </Box>

      {/* Outfit Suggestion */}
      <Box style={{ gridColumn: isLarge ? 'span 7' : 'span 12' }}>
        <Box
          component={motion.div}
          key={`outfit-${day.date}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bento-card"
          style={{ minHeight: '220px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
        >
          <Stack gap="sm">
            <Group gap="xs">
              <Shirt size={14} color="var(--mantine-color-blue-6)" />
              <Text size="10px" fw={900} style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }} c="dimmed">การแต่งกาย</Text>
            </Group>
            {outfit ? (
              <Stack gap="sm">
                <Box>
                  <Text size="10px" fw={700} c="dimmed" tt="uppercase">ท่อนบน</Text>
                  <Text size="md" fw={700} style={{ letterSpacing: '-0.01em', lineHeight: 1.3 }}>{outfit.top}</Text>
                </Box>
                <Box>
                  <Text size="10px" fw={700} c="dimmed" tt="uppercase">ท่อนล่าง</Text>
                  <Text size="md" fw={700} style={{ letterSpacing: '-0.01em', lineHeight: 1.3 }}>{outfit.bottom}</Text>
                </Box>
                <Group gap={6}>
                  {outfit.accessories.map((acc, idx) => (
                    <Badge key={idx} variant="light" color="blue" size="sm" radius="sm" style={{ fontWeight: 700, textTransform: 'none' }}>
                      {acc}
                    </Badge>
                  ))}
                </Group>
              </Stack>
            ) : (
              <Text size="sm" c="dimmed">ไม่มีข้อมูลการแต่งกายสำหรับวันนี้</Text>
            )}
          </Stack>
          {outfit?.reason && (
            <Box mt="md" p="sm" bg="gray.0" style={{ borderRadius: '16px', border: '1px solid var(--mantine-color-gray-2)' }}>
              <Text size="xs" c="dimmed" style={{ fontStyle: 'italic', lineHeight: 1.4 }}>{outfit.reason}</Text>
            </Box>
          )}
        </Box>
      </Box>

      {/* Activity Details */}
      <Box style={{ gridColumn: 'span 12' }}>
        <Box
          component={motion.div}
          key={`details-${day.date}`}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bento-card"
          style={{ display: 'flex', flexDirection: 'column' }}
        >
          <Stack gap="xl">
            <Stack gap="xs">
              <Group gap="xs" bg="blue.0" px="sm" py={4} style={{ borderRadius: '100px', width: 'fit-content' }}>
                <MapPin size={14} color="var(--mantine-color-blue-6)" />
                <Text size="10px" fw={900} style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }} c="blue.6">
                  {day.location || "Japan"} {day.destinationContext ? `• ${day.destinationContext}` : ''}
                </Text>
              </Group>
              <Title order={2} fw={900} size="42px" style={{ letterSpacing: '-0.04em' }}>{day.title}</Title>
              <Text size="xs" c="dimmed" fw={700} style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }} ml={4}>
                แผนที่วางไว้สำหรับวันที่ {day.date}
              </Text>
            </Stack>

            <Box
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '40px',
              }}
            >
              <Stack gap="xl">
                <Text size="xs" fw={900} c="dimmed" style={{ textTransform: 'uppercase', letterSpacing: '0.25em', borderBottom: '1px solid var(--mantine-color-slate-1)', paddingBottom: '8px' }}>กำหนดการ</Text>
                <Stack gap="xl">
                  {day.activities.map((activity, idx) => (
                    <Group key={idx} align="start" gap="md">
                      <Box w={4} bg="blue.6" style={{ borderRadius: '100px', height: '40px' }} />
                      <Stack gap={2}>
                        <Text size="sm" fw={700} style={{ lineHeight: 1.2 }}>{activity}</Text>
                        <Text size="10px" c="dimmed">กิจกรรมในช่วงเวลานี้</Text>
                      </Stack>
                    </Group>
                  ))}
                </Stack>
              </Stack>

              <Stack gap="xl">
                <Text size="xs" fw={900} c="dimmed" style={{ textTransform: 'uppercase', letterSpacing: '0.25em', borderBottom: '1px solid var(--mantine-color-slate-1)', paddingBottom: '8px' }}>บันทึกข้อมูล</Text>
                <Paper bg="slate.0" p="xl" radius="32px" style={{ border: '1px dashed var(--mantine-color-slate-2)' }}>
                  <Box style={{ fontStyle: 'italic', color: 'var(--mantine-color-slate-6)', fontSize: '14px' }}>
                    <ReactMarkdown>{day.description}</ReactMarkdown>
                  </Box>
                </Paper>
              </Stack>
            </Box>
          </Stack>
        </Box>
      </Box>

    </Box>
  );
}

