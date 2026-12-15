import { RotateCcw } from "lucide-react";
import { useEnvelope, envelopeSizes } from "../context/EnvelopeContext";
import { useTheme } from "../context/ThemeContext";
import Card from "../components/ui/Card";
import Checkbox from "../components/ui/Checkbox";
import Select from "../components/ui/Select";
import Button from "../components/ui/Button";

export default function SettingsPage() {
  const {
    showLogo,
    setShowLogo,
    showReturn,
    setShowReturn,
    showTo,
    setShowTo,
    confidential,
    setConfidential,
    size,
    setSize,
    resetSettings,
  } = useEnvelope();

  const { darkMode, toggleTheme } = useTheme();

  return (
    <section className="flex-1 overflow-auto p-5 md:p-8">
      <h1 className="mb-2 text-2xl font-bold">Settings</h1>
      <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
        Configure your printing and appearance preferences.
      </p>

      <Card className="max-w-3xl">
        <h3 className="mb-4 font-semibold">Appearance</h3>
        <Checkbox
          variant="row"
          label="Dark Mode"
          checked={darkMode}
          onChange={toggleTheme}
        />

        <h3 className="mb-4 mt-6 font-semibold">Envelope Preferences</h3>
        <Checkbox
          variant="row"
          label="Show Logo"
          checked={showLogo}
          onChange={() => setShowLogo(!showLogo)}
        />
        <Checkbox
          variant="row"
          label="Show Return Address"
          checked={showReturn}
          onChange={() => setShowReturn(!showReturn)}
        />
        <Checkbox
          variant="row"
          label="Show Recipient Address"
          checked={showTo}
          onChange={() => setShowTo(!showTo)}
        />
        <Checkbox
          variant="row"
          label="Confidential"
          checked={confidential}
          onChange={() => setConfidential(!confidential)}
        />

        <div className="mt-5">
          <label className="mb-2 block text-sm font-medium">
            Default Envelope Size
          </label>
          <Select
            className="h-10 text-sm"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            options={Object.keys(envelopeSizes)}
          />
        </div>

        <Button variant="secondary" onClick={resetSettings} className="mt-5">
          <RotateCcw size={16} /> Reset Settings
        </Button>
      </Card>
    </section>
  );
}