import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Printer, Pencil, Trash2 } from "lucide-react";
import { useEnvelope } from "../context/EnvelopeContext";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Card from "../components/ui/Card";

export default function AddressesPage() {
  const navigate = useNavigate();
  const { addresses, setSelectedId, openAddressModal, deleteAddress } =
    useEnvelope();
  const [search, setSearch] = useState("");

  const filteredAddresses = addresses.filter((item) =>
    `${item.name} ${item.city} ${item.attention}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <section className="flex-1 overflow-auto p-5 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Address List</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Manage your recipient addresses.
          </p>
        </div>
        <Button onClick={() => openAddressModal()}>
          <Plus size={17} /> Add Address
        </Button>
      </div>

      <Card className="p-4">
        <Input
          icon={Search}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search addresses..."
          containerClassName="mb-4"
        />

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-gray-800 dark:text-gray-400">
              <tr>
                <th className="p-3">NAME</th>
                <th className="p-3">ADDRESS</th>
                <th className="p-3">PHONE</th>
                <th className="p-3">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredAddresses.map((item) => (
                <tr
                  key={item.id}
                  className="border-t border-gray-200 dark:border-gray-800"
                >
                  <td className="p-3 font-semibold">{item.name}</td>
                  <td className="p-3 text-gray-500 dark:text-gray-400">
                    {item.address1}, {item.city}, {item.state} - {item.pin}
                  </td>
                  <td className="p-3">{item.phone}</td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      <Button
                        variant="secondary"
                        size="icon"
                        onClick={() => {
                          setSelectedId(item.id);
                          navigate("/dashboard/print");
                        }}
                      >
                        <Printer size={16} />
                      </Button>
                      <Button
                        variant="secondary"
                        size="icon"
                        onClick={() => openAddressModal(item)}
                      >
                        <Pencil size={16} />
                      </Button>
                      <Button
                        variant="danger"
                        size="icon"
                        onClick={() => deleteAddress(item.id)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredAddresses.length === 0 && (
            <p className="py-8 text-center text-sm text-gray-500">
              No addresses found.
            </p>
          )}
        </div>
      </Card>
    </section>
  );
}