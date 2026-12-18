import { BatteryCharging, Camera, Gamepad2, Scan, Smartphone, Sparkles, Video, WalletCards } from "lucide-react";
import type { Need } from "@/lib/data/schema";

export const needIcons = {
  gaming: Gamepad2, photography: Camera, "content-creator": Video, "daily-driver": Smartphone,
  "battery-life": BatteryCharging, flagship: Sparkles, "best-value": WalletCards, compact: Scan,
} satisfies Record<Need, unknown>;
