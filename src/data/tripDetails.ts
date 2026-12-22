import { DayExtraData } from "../types";

// Static weather & outfit data extracted directly from the trip spreadsheet
// (tabs: "Weather" & "Costume/Outfit") — no AI or backend API calls required.
export const dayExtraData: Record<string, DayExtraData> = {
  "2027-01-18": {
    weather: {
      temp: 9,
      low: 1,
      condition: "มีแดดบางส่วน",
      icon: "Sun",
      note: "โตเกียว (ถึงฮาเนดะ 22:05)",
    },
    outfit: {
      top: "O-Shirt (White)",
      bottom: "Ankle Pants (Blue)",
      accessories: ["ถุงเท้า Normal", "รองเท้า Timberland"],
      reason: "วันเดินทางจากกรุงเทพฯ ไปโตเกียว แต่งตัวสบายๆ",
    },
  },
  "2027-01-19": {
    weather: {
      temp: 9,
      low: 0,
      condition: "มีแดดบางส่วน",
      icon: "Sun",
      note: "คันดะ & กินซ่า",
    },
    outfit: {
      top: "HeatTech Ultra (#1) + T-Shirt (Black) + Fleece (Blue)",
      bottom: "HeatTech Ultra (#1) + Ankle Pants (Blue)",
      accessories: ["ถุงเท้า HeatTech (#1)", "รองเท้า Timberland"],
      reason: "เดินเที่ยวคันดะและกินซ่า อากาศเย็น 0°–9°C",
    },
  },
  "2027-01-20": {
    weather: {
      temp: 2,
      low: -4,
      condition: "หิมะตก / หนาวจัด",
      icon: "Snow",
      note: "เช้าโตเกียว 9°/1° • บ่ายไอสึ-วากามัตสึ 2°/-4°",
    },
    outfit: {
      top: "HeatTech Ultra (#1) + O-Shirt (Beige) + Fleece (Blue) + Windshell Columbia (Blue)",
      bottom: "HeatTech Ultra (#1) + Geared Pants (Grey)",
      accessories: ["ถุงมือ Uniqlo", "ถุงเท้า HeatTech (#1)", "รองเท้า Timberland"],
      reason: "ย้ายขึ้นโทโฮคุ (ไอสึ-วากามัตสึ) อุณหภูมิติดลบช่วงเย็น",
    },
  },
  "2027-01-21": {
    weather: {
      temp: 2,
      low: -3,
      condition: "หิมะตก / หนาวจัด",
      icon: "Snow",
      note: "ไอสึ-วากามัตสึ & โออุจิจูกุ",
    },
    outfit: {
      top: "HeatTech Ultra (#2) + O-Shirt (Blue) + Fleece (Blue) + Windshell Columbia (Blue)",
      bottom: "HeatTech Ultra (#2) + Geared Pants (Grey)",
      accessories: ["ถุงมือ Uniqlo", "ถุงเท้า HeatTech (#2)", "รองเท้า Timberland"],
      reason: "เดย์ทริปโออุจิจูกุและปราสาทสึรุกะ ลมหนาวกลางแจ้ง",
    },
  },
  "2027-01-22": {
    weather: {
      temp: 4,
      low: 1,
      condition: "มีเมฆมาก",
      icon: "Cloud",
      note: "เช้าไอสึ 2°/-4° • บ่ายนีงาตะ 4°/1° • มีเครื่องซักผ้า",
    },
    outfit: {
      top: "HeatTech Ultra (#2) + T-Shirt (Yellow) + Columbia Fleece + Windshell Columbia (Blue)",
      bottom: "HeatTech Ultra (#2) + Geared Pants (Black)",
      accessories: ["ถุงมือ Uniqlo", "ถุงเท้า HeatTech (#2)", "รองเท้า Timberland"],
      reason: "เดินทางต่อไปนีงาตะ ช่วงบ่ายมีเมฆมาก แนะนำซักผ้าที่โรงแรม",
    },
  },
  "2027-01-23": {
    weather: {
      temp: 4,
      low: -3,
      condition: "มีเมฆมาก",
      icon: "Cloud",
      note: "ศาลเจ้ายาฮิโกะ & นีงาตะ • มีเครื่องซักผ้า",
    },
    outfit: {
      top: "HeatTech Ultra (#3) + T-Shirt (Black) + Columbia Fleece + Windshell Columbia (Blue)",
      bottom: "HeatTech Ultra (#3) + Geared Pants (Black)",
      accessories: ["ถุงมือ Uniqlo", "ถุงเท้า HeatTech (#3)", "รองเท้า Timberland"],
      reason: "เดินศาลเจ้ายาฮิโกะและเตรียมของก่อนขึ้นชิกะโคเก็น",
    },
  },
  "2027-01-24": {
    weather: {
      temp: -3,
      low: -11,
      condition: "มีเมฆมาก / หนาวจัด",
      icon: "Cloud",
      note: "เช้านีงาตะ 4°/1° • บ่ายชิกะโคเก็น -3°/-11°",
    },
    outfit: {
      top: "HeatTech Ultra (#3) + T-Shirt (Blue) + Columbia Fleece + Windshell Columbia (Blue)",
      bottom: "HeatTech Ultra (#3) + Geared Pants (Grey)",
      accessories: ["ถุงมือ Uniqlo", "ถุงเท้า HeatTech (#3)", "รองเท้า Timberland"],
      reason: "เดินทางขึ้นเขาชิกะโคเก็น อุณหภูมิลดต่ำถึง -11°C",
    },
  },
  "2027-01-25": {
    weather: {
      temp: -2,
      low: -10,
      condition: "หิมะตก",
      icon: "Snow",
      note: "เล่นสโนว์บอร์ดวันที่ 1/3 • Ichinose Family",
    },
    outfit: {
      top: "HeatTech Ultra (#1) + Fleece-HT (White) + Uniqlo PuffTech + Ski Jacket",
      bottom: "HeatTech Ultra (#1) + Ski Pants",
      accessories: ["ถุงมือ Montbell", "Ski Mask / Balaclava", "Wool Socks", "Goggle & Helmet"],
      reason: "ชุดเต็มสโนว์บอร์ดสำหรับลาน Ichinose Family (-2°/-10°C)",
    },
  },
  "2027-01-26": {
    weather: {
      temp: 1,
      low: -11,
      condition: "หิมะตก",
      icon: "Snow",
      note: "เล่นสโนว์บอร์ดวันที่ 2/3 • Yakebitaiyama",
    },
    outfit: {
      top: "HeatTech Ultra (#2) + Fleece-HT (White) + Uniqlo PuffTech + Ski Jacket",
      bottom: "HeatTech Ultra (#2) + Ski Pants",
      accessories: ["ถุงมือ Montbell", "Ski Mask / Balaclava", "Wool Socks", "Goggle & Helmet"],
      reason: "ชุดเต็มสโนว์บอร์ดสำหรับลาน Yakebitaiyama (1°/-11°C)",
    },
  },
  "2027-01-27": {
    weather: {
      temp: 1,
      low: -14,
      condition: "หิมะตก / หนาวจัด",
      icon: "Snow",
      note: "เล่นสโนว์บอร์ดวันที่ 3/3 • Central Area",
    },
    outfit: {
      top: "HeatTech Ultra (#3) + Fleece-HT (White) + Uniqlo PuffTech + Ski Jacket",
      bottom: "HeatTech Ultra (#3) + Ski Pants",
      accessories: ["ถุงมือ Montbell", "Ski Mask / Balaclava", "Wool Socks", "Goggle & Helmet"],
      reason: "วันสุดท้ายบนลาน Shiga Kogen Central ช่วงเช้า-ค่ำหนาวถึง -14°C",
    },
  },
  "2027-01-28": {
    weather: {
      temp: 11,
      low: 1,
      condition: "มีแดดบางส่วน",
      icon: "Sun",
      note: "เช้าชิกะโคเก็น 0°/-14° • บ่ายโตเกียว 11°/1° • มีเครื่องซักผ้า",
    },
    outfit: {
      top: "HeatTech Ultra (#4) + O-Shirt (Beige) + Columbia Fleece + Windshell Columbia (Blue)",
      bottom: "HeatTech Ultra (#4) + Geared Pants (Grey)",
      accessories: ["ถุงมือ Uniqlo", "ถุงเท้า HeatTech (#4)", "รองเท้า Timberland"],
      reason: "ลงจากเขาที่อากาศ -14°C กลับเข้าโตเกียว 11°C แนะนำเลเยอร์ถอดง่าย",
    },
  },
  "2027-01-29": {
    weather: {
      temp: 8,
      low: 3,
      condition: "มีฝนตก",
      icon: "CloudRain",
      note: "โตเกียว • มีเครื่องซักผ้า",
    },
    outfit: {
      top: "HeatTech Ultra (#4) + T-Shirt (Yellow) + Fleece (Blue)",
      bottom: "HeatTech Ultra (#4) + Ankle Pants (Jeans)",
      accessories: ["ถุงมือ Uniqlo", "ถุงเท้า HeatTech (#4)", "รองเท้า Timberland", "พกร่ม"],
      reason: "วันอิสระในโตเกียว มีโอกาสฝนตก",
    },
  },
  "2027-01-30": {
    weather: {
      temp: 9,
      low: -1,
      condition: "มีฝนตก",
      icon: "CloudRain",
      note: "กินซ่า & โตเกียว • มีเครื่องซักผ้า",
    },
    outfit: {
      top: "HeatTech Ultra (#5) + Y-Shirt (Yellow) + Fleece (Blue)",
      bottom: "HeatTech Ultra (#5) + Ankle Pants (Jeans)",
      accessories: ["ถุงมือ Uniqlo", "ถุงเท้า HeatTech (#5)", "รองเท้า Timberland", "พกร่ม"],
      reason: "จิบชากินซ่าและดินเนอร์กลางคืน อากาศเย็นลงถึง -1°C และอาจมีฝน",
    },
  },
  "2027-01-31": {
    weather: {
      temp: 9,
      low: 3,
      condition: "มีแดดบางส่วน",
      icon: "Sun",
      note: "อุเอโนะ & ดินเนอร์วันสุดท้าย • มีเครื่องซักผ้า",
    },
    outfit: {
      top: "HeatTech Ultra (#5) + T-Shirt (Black) + Fleece (Blue)",
      bottom: "HeatTech Ultra (#5) + Ankle Pants (Beige)",
      accessories: ["ถุงมือ Uniqlo", "ถุงเท้า HeatTech (#5)", "รองเท้า Timberland"],
      reason: "เที่ยวอุเอโนะและทานดินเนอร์ร้านที่จองไว้บน Tabelog",
    },
  },
  "2027-02-01": {
    weather: {
      temp: 9,
      low: 3,
      condition: "มีฝนตก",
      icon: "CloudRain",
      note: "เช้าโตเกียว 9°/3° • บินกลับกรุงเทพฯ TG683",
    },
    outfit: {
      top: "O-Shirt (Blue)",
      bottom: "Ankle Pants (Beige)",
      accessories: ["ถุงเท้า Normal", "รองเท้า Timberland"],
      reason: "เดินทางกลับกรุงเทพฯ จากฮาเนดะ แต่งตัวสบายๆ",
    },
  },
};
