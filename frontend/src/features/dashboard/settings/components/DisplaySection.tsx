import { useTheme } from "../../../../shared/context/ThemeContext";
import { Button } from "../../../../shared/ui/Button";
import { SettingsSection } from "./SettingsSection";

export function DisplaySection() {

    const { theme, setTheme } = useTheme();

    return (
        <SettingsSection title="Theme" description="Choose how AppliBoard looks on this device.">
            <div className="flex gap-3">
                <Button
                    variant={theme === "light" ? "primary" : "secondary"}
                    aria-pressed={theme === "light"}
                    onClick={() => setTheme("light")}
                    className="min-h-11 min-w-24 rounded-none!"
                >
                    Light
                </Button>
                <Button
                    variant={theme === "dark" ? "primary" : "secondary"}
                    aria-pressed={theme === "dark"}
                    onClick={() => setTheme("dark")}
                    className="min-h-11 min-w-24 rounded-none!"
                >
                    Dark
                </Button>
            </div>
        </SettingsSection>
    )
}
