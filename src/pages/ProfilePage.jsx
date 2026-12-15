import { useNavigate } from "react-router-dom";
import { Save } from "lucide-react";
import { useEnvelope } from "../context/EnvelopeContext";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function ProfilePage() {
  const navigate = useNavigate();
  const { sender, updateSender } = useEnvelope();

  const fields = [
    ["name", "Business Name"],
    ["address1", "Address Line 1"],
    ["address2", "Address Line 2"],
    ["city", "City / State"],
    ["pin", "PIN Code"],
    ["phone", "Contact Number"],
    ["email", "Email Address"],
    ["website", "Website"],
  ];

  return (
    <section className="flex-1 overflow-auto p-5 md:p-8">
      <h1 className="mb-2 text-2xl font-bold">My Details</h1>
      <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
        Manage your business sender information.
      </p>

      <Card className="max-w-3xl">
        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map(([key, label]) => (
            <Input
              key={key}
              label={label}
              value={sender[key] || ""}
              onChange={(e) => updateSender(key, e.target.value)}
            />
          ))}
        </div>

        <Button
          onClick={() => navigate("/dashboard/print")}
          className="mt-6"
        >
          <Save size={16} />
          Back to Print
        </Button>
      </Card>
    </section>
  );
}