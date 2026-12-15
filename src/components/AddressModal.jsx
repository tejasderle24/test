import { Save } from "lucide-react";
import { useEnvelope } from "../context/EnvelopeContext";
import Modal from "./ui/Modal";
import Input from "./ui/Input";
import Button from "./ui/Button";

export default function AddressModal() {
  const { modalOpen, setModalOpen, editing, draft, setDraft, saveAddress } =
    useEnvelope();

  const fields = [
    ["name", "Company / Recipient Name"],
    ["attention", "Kind Attention"],
    ["address1", "Address Line 1"],
    ["address2", "Address Line 2"],
    ["city", "City"],
    ["state", "State"],
    ["pin", "PIN Code"],
    ["phone", "Contact Number"],
  ];

  return (
    <Modal
      isOpen={modalOpen}
      onClose={() => setModalOpen(false)}
      title={editing ? "Edit Address" : "Add New Address"}
      subtitle="Enter recipient information."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map(([key, label]) => (
          <Input
            key={key}
            label={label}
            value={draft[key] || ""}
            onChange={(e) =>
              setDraft((prev) => ({ ...prev, [key]: e.target.value }))
            }
          />
        ))}
      </div>

      <div className="mt-6 flex justify-end gap-3 border-t border-gray-200 pt-4 dark:border-gray-800">
        <Button variant="secondary" onClick={() => setModalOpen(false)}>
          Cancel
        </Button>
        <Button onClick={saveAddress}>
          <Save size={16} />
          Save Address
        </Button>
      </div>
    </Modal>
  );
}