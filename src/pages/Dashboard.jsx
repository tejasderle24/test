
import { useEffect, useState } from "react";
import {
  Mail, Printer, List, Building2, Settings, Plus, Pencil,
  ChevronDown, ChevronLeft, ChevronRight, ShieldCheck,
  Search, X, Save, Trash2, Menu, Check, RotateCcw
} from "lucide-react";

const initialAddresses = [
  {
    id: 1,
    name: "GreenLeaf Retail Solutions LLP",
    attention: "Mr. Rahul Verma",
    address1: "Shop No. 18, Harmony Plaza",
    address2: "Andheri East",
    city: "Mumbai",
    state: "Maharashtra",
    pin: "400069",
    phone: "9876501234",
  },
  {
    id: 2,
    name: "Aarav Enterprises",
    attention: "Accounts Department",
    address1: "21 MG Road",
    address2: "Camp",
    city: "Pune",
    state: "Maharashtra",
    pin: "411001",
    phone: "9822001122",
  },
];

const defaultSender = {
  name: "Tejas Code Lab",
  address1: "Ashok Stambh",
  address2: "",
  city: "Nashik, Maharashtra",
  pin: "422002",
  phone: "+91 98765 xxxxx",
  email: "info@tejascodelab.in",
  website: "www.tejascodelab.in",
};

const envelopeSizes = {
  "#10 Envelope - 241 x 105 mm": "241 / 105",
  "DL Envelope - 220 x 110 mm": "220 / 110",
  "C5 Envelope - 229 x 162 mm": "229 / 162",
  "C4 Envelope - 324 x 229 mm": "324 / 229",
  "A4 Label - 99 x 67 mm": "99 / 67",
};

export default function Dashboard() {
  const [page, setPage] = useState("print");

  const [addresses, setAddresses] = useState(() => {
    return JSON.parse(localStorage.getItem("addresses")) || initialAddresses;
  });

  const [sender, setSender] = useState(() => {
    return JSON.parse(localStorage.getItem("sender")) || defaultSender;
  });

  const [selectedId, setSelectedId] = useState(1);
  const [size, setSize] = useState(Object.keys(envelopeSizes)[0]);
  const [font, setFont] = useState("Arial");
  const [fontSize, setFontSize] = useState(15);
  const [textColor, setTextColor] = useState("#111111");
  const [zoom, setZoom] = useState(100);

  const [showLogo, setShowLogo] = useState(true);
  const [showReturn, setShowReturn] = useState(true);
  const [showTo, setShowTo] = useState(true);
  const [confidential, setConfidential] = useState(false);

  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const [draft, setDraft] = useState({});
  const [bulkFrom, setBulkFrom] = useState(1);
  const [bulkTo, setBulkTo] = useState(8);

  const selected =
    addresses.find((a) => a.id === selectedId) || addresses[0];

  useEffect(() => {
    localStorage.setItem("addresses", JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem("sender", JSON.stringify(sender));
  }, [sender]);

  const navItems = [
    { id: "print", label: "Print Envelope / Label", icon: Printer },
    { id: "addresses", label: "Address List", icon: List },
    { id: "profile", label: "My Details", icon: Building2 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const filteredAddresses = addresses.filter((item) =>
    `${item.name} ${item.city} ${item.attention}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const openModal = (item = null) => {
    setDraft(
      item || {
        name: "",
        attention: "",
        address1: "",
        address2: "",
        city: "",
        state: "",
        pin: "",
        phone: "",
      }
    );
    setEditing(!!item);
    setModal(true);
  };

  const saveAddress = () => {
    if (!draft.name?.trim()) {
      alert("Please enter recipient name");
      return;
    }

    if (editing) {
      setAddresses((prev) =>
        prev.map((item) =>
          item.id === draft.id ? draft : item
        )
      );
    } else {
      const newAddress = {
        ...draft,
        id: Date.now(),
      };

      setAddresses((prev) => [...prev, newAddress]);
      setSelectedId(newAddress.id);
    }

    setModal(false);
  };

  const deleteAddress = (id) => {
    if (!confirm("Are you sure you want to delete this address?")) return;

    setAddresses((prev) => prev.filter((item) => item.id !== id));

    if (selectedId === id) {
      const remaining = addresses.filter((item) => item.id !== id);
      setSelectedId(remaining[0]?.id || null);
    }
  };

  const printEnvelope = () => {
    window.print();
  };

  const updateSender = (key, value) => {
    setSender((prev) => ({ ...prev, [key]: value }));
  };

  const Field = ({ label, value, onChange }) => (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium text-gray-600">{label}</span>
      <input
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 rounded-lg border border-gray-300 px-3 outline-none focus:border-orange-500"
      />
    </label>
  );

  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-800">

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col bg-black text-white transition-transform lg:static lg:translate-x-0 ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-14 items-center gap-3 border-b border-gray-800 px-5">
          <div className="rounded-lg bg-orange-600 p-2">
            <Mail size={19} />
          </div>
          <span className="font-bold">EnvelopePrint.in</span>
          <button
            className="ml-auto lg:hidden"
            onClick={() => setMobileMenu(false)}
          >
            <X size={20} />
          </button>
        </div>

        <p className="px-5 pb-3 pt-7 text-xs text-gray-500">MENU</p>

        <nav className="space-y-1 px-3">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => {
                setPage(id);
                setMobileMenu(false);
              }}
              className={`flex h-11 w-full items-center gap-3 rounded-lg px-4 text-left text-sm ${
                page === id
                  ? "bg-orange-950 font-semibold text-white"
                  : "text-gray-300 hover:bg-gray-900"
              }`}
            >
              <Icon size={19} />
              {label}
            </button>
          ))}
        </nav>

        <div className="mt-auto border-t border-gray-800 p-5">
          <div className="flex items-center justify-center gap-2 rounded-lg border border-green-900 bg-green-950/50 py-3 text-sm font-semibold text-green-400">
            <ShieldCheck size={16} />
            Lifetime license
          </div>
          <p className="mt-4 text-center text-xs text-gray-400">
            Support: +91 9536250020
          </p>
        </div>
      </aside>

      {/* Main */}
      <main className="flex h-screen min-w-0 flex-1 flex-col overflow-hidden">

        {/* Header */}
        <header className="flex h-12 shrink-0 items-center justify-between border-b border-orange-100 bg-orange-50 px-4">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden"
              onClick={() => setMobileMenu(true)}
            >
              <Menu size={20} />
            </button>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-orange-800">Print</span>
              <ChevronRight size={15} />
              <strong>
                {navItems.find((item) => item.id === page)?.label}
              </strong>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm">
            {sender.name}
            <div className="rounded-full border bg-white p-2">
              <Building2 size={16} />
            </div>
          </div>
        </header>

        {/* PRINT PAGE */}
        {page === "print" && (
          <>
            {/* Toolbar */}
            <section className="grid shrink-0 grid-cols-2 gap-2 border-b bg-white p-3 xl:grid-cols-4">

              <div>
                <label className="mb-1 block text-[10px] font-bold text-gray-500">
                  TO
                </label>
                <div className="flex gap-1">
                  <select
                    value={selectedId || ""}
                    onChange={(e) => setSelectedId(Number(e.target.value))}
                    className="h-9 min-w-0 flex-1 rounded-lg border px-2 text-xs"
                  >
                    {addresses.map((item, i) => (
                      <option key={item.id} value={item.id}>
                        {i + 1}. {item.name}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => openModal()}
                    className="rounded-lg border p-2 hover:bg-orange-50"
                  >
                    <Plus size={17} />
                  </button>
                  <button
                    onClick={() => selected && openModal(selected)}
                    className="rounded-lg border p-2 hover:bg-orange-50"
                  >
                    <Pencil size={16} />
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[10px] font-bold text-gray-500">
                  SIZE
                </label>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="h-9 w-full rounded-lg border px-2 text-xs"
                >
                  {Object.keys(envelopeSizes).map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[10px] font-bold text-gray-500">
                  FROM
                </label>
                <select
                  onChange={() => setPage("profile")}
                  className="h-9 w-full rounded-lg border px-2 text-xs"
                  value={sender.name}
                >
                  <option>{sender.name}</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[10px] font-bold text-gray-500">
                  TEXT
                </label>
                <div className="flex gap-2">
                  <select
                    value={font}
                    onChange={(e) => setFont(e.target.value)}
                    className="h-9 min-w-0 flex-1 rounded-lg border px-2 text-xs"
                  >
                    {["Arial", "Georgia", "Verdana", "Times New Roman", "Courier New"].map((f) => (
                      <option key={f}>{f}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min="8"
                    max="36"
                    value={fontSize}
                    onChange={(e) => setFontSize(Number(e.target.value))}
                    className="h-9 w-14 rounded-lg border px-2 text-sm"
                  />
                  <input
                    type="color"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="h-9 w-9 rounded border p-1"
                  />
                </div>
              </div>
            </section>

            {/* Workspace */}
            <section className="flex min-h-0 flex-1 gap-3 overflow-auto bg-gray-100 p-3">

              {/* Preview */}
              <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-lg border bg-gray-200">

                {/* Preview Options */}
                <div className="flex flex-wrap items-center gap-4 border-b bg-white px-4 py-3 text-xs">
                  {[
                    ["Logo", showLogo, setShowLogo],
                    ["Return address", showReturn, setShowReturn],
                    ["Confidential", confidential, setConfidential],
                    ["To", showTo, setShowTo],
                  ].map(([label, checked, setter]) => (
                    <label key={label} className="flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => setter(!checked)}
                        className="accent-orange-600"
                      />
                      {label}
                    </label>
                  ))}
                </div>

                {/* Envelope Canvas */}
                <div className="relative flex flex-1 items-center justify-center overflow-auto bg-gray-100 p-6"
                  style={{
                    backgroundImage: "radial-gradient(#dce1e7 1px, transparent 1px)",
                    backgroundSize: "18px 18px"
                  }}
                >
                  <div
                    className="relative shrink-0 bg-white shadow-xl"
                    style={{
                      width: `min(${zoom}vw, ${Math.round(850 * zoom / 100)}px)`,
                      maxWidth: "100%",
                      aspectRatio: envelopeSizes[size],
                      fontFamily: font,
                      color: textColor,
                      fontSize: `${fontSize}px`,
                      transformOrigin: "center",
                    }}
                    id="print-envelope"
                  >

                    {/* Recipient */}
                    {showTo && selected && (
                      <div className="absolute left-[6%] top-[15%] leading-snug">
                        <p className="mb-1 text-[0.85em] font-bold">
                          {confidential ? "CONFIDENTIAL" : "TO,"}
                        </p>

                        {selected.attention && (
                          <p>Kind Attn: {selected.attention}</p>
                        )}

                        <strong className="block text-[1.1em]">
                          {selected.name}
                        </strong>

                        <p>{selected.address1}</p>
                        <p>{selected.address2}</p>
                        <p>
                          {selected.city}, {selected.state} - {selected.pin}
                        </p>
                        <p>Contact No.: {selected.phone}</p>
                      </div>
                    )}

                    {/* Logo */}
                    {showLogo && (
                      <div className="absolute right-[12%] top-[9%] flex items-center gap-3 text-2xl">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-700 text-3xl font-bold text-white">
                          SR
                        </div>
                        <div>
                          <strong className="block text-emerald-700">
                            Tejas Code
                          </strong>
                          <span className="text-gray-600">Lab</span>
                        </div>
                      </div>
                    )}

                    {/* Return Address */}
                    {showReturn && (
                      <div className="absolute bottom-[8%] right-[4%] text-right text-[0.75em] leading-snug">
                        <small className="block mb-1">
                          If undelivered please return to:
                        </small>
                        <strong className="block text-[1.2em]">
                          {sender.name}
                        </strong>
                        <p>{sender.address1}</p>
                        <p>{sender.address2}</p>
                        <p>{sender.city} - {sender.pin}</p>
                        <p>Contact No.: {sender.phone}</p>
                        <p>Email: {sender.email} | Website: {sender.website}</p>
                      </div>
                    )}
                  </div>

                  {/* Zoom */}
                  <div className="absolute bottom-4 right-4 flex flex-col items-center gap-2">
                    <button onClick={() => setZoom((z) => Math.min(150, z + 10))}>
                      <Plus size={16} />
                    </button>
                    <input
                      type="range"
                      min="50"
                      max="150"
                      value={zoom}
                      onChange={(e) => setZoom(Number(e.target.value))}
                      className="h-24 accent-orange-600"
                      style={{ writingMode: "vertical-lr", direction: "rtl" }}
                    />
                    <button onClick={() => setZoom((z) => Math.max(50, z - 10))}>
                      <span className="text-xl">−</span>
                    </button>
                    <small>{zoom}%</small>
                  </div>
                </div>
              </div>

              {/* Print Controls */}
              <aside className="flex w-48 shrink-0 flex-col gap-3 max-md:w-36">

                <button
                  onClick={printEnvelope}
                  className="flex h-10 items-center justify-center gap-2 rounded-lg bg-orange-600 font-semibold text-white hover:bg-orange-700"
                >
                  <Printer size={17} />
                  Print
                </button>

                <div className="flex gap-2">
                  <button className="rounded-lg border bg-white p-2">
                    <ChevronLeft size={18} />
                  </button>
                  <input
                    defaultValue="1"
                    className="h-9 w-full rounded-lg border text-center"
                  />
                  <button className="rounded-lg border bg-white p-2">
                    <ChevronRight size={18} />
                  </button>
                </div>

                <div className="mt-auto space-y-3">
                  <div className="rounded-lg border bg-white p-3">
                    <label className="mb-2 block text-[10px] font-bold text-gray-500">
                      BULK PRINT (S.NO.)
                    </label>
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        value={bulkFrom}
                        onChange={(e) => setBulkFrom(Number(e.target.value))}
                        className="w-full min-w-0 rounded-lg border p-2 text-sm"
                      />
                      <span>to</span>
                      <input
                        type="number"
                        value={bulkTo}
                        onChange={(e) => setBulkTo(Number(e.target.value))}
                        className="w-full min-w-0 rounded-lg border p-2 text-sm"
                      />
                    </div>
                    <button
                      onClick={printEnvelope}
                      className="mt-2 h-9 w-full rounded-lg border text-sm hover:bg-orange-50"
                    >
                      Print all
                    </button>
                  </div>

                  <div className="rounded-lg border bg-white p-3">
                    <label className="mb-2 block text-[10px] font-bold text-gray-500">
                      POSITION
                    </label>
                    <button
                      onClick={() => setZoom(100)}
                      className="h-9 w-full rounded-lg border text-sm"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </aside>
            </section>
          </>
        )}

        {/* ADDRESS LIST */}
        {page === "addresses" && (
          <section className="flex-1 overflow-auto p-5 md:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold">Address List</h1>
                <p className="text-sm text-gray-500">
                  Manage your recipient addresses.
                </p>
              </div>
              <button
                onClick={() => openModal()}
                className="flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Plus size={17} /> Add Address
              </button>
            </div>

            <div className="rounded-xl border bg-white p-4">
              <div className="mb-4 flex items-center gap-3 rounded-lg border px-3">
                <Search size={18} className="text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search addresses..."
                  className="h-10 w-full outline-none"
                />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left text-sm">
                  <thead className="bg-gray-50 text-xs text-gray-500">
                    <tr>
                      <th className="p-3">NAME</th>
                      <th className="p-3">ADDRESS</th>
                      <th className="p-3">PHONE</th>
                      <th className="p-3">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAddresses.map((item) => (
                      <tr key={item.id} className="border-t">
                        <td className="p-3 font-semibold">{item.name}</td>
                        <td className="p-3 text-gray-500">
                          {item.address1}, {item.city}, {item.state} - {item.pin}
                        </td>
                        <td className="p-3">{item.phone}</td>
                        <td className="p-3">
                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                setSelectedId(item.id);
                                setPage("print");
                              }}
                              className="rounded border p-2 hover:text-orange-600"
                            >
                              <Printer size={16} />
                            </button>
                            <button
                              onClick={() => openModal(item)}
                              className="rounded border p-2 hover:text-orange-600"
                            >
                              <Pencil size={16} />
                            </button>
                            <button
                              onClick={() => deleteAddress(item.id)}
                              className="rounded border p-2 hover:text-red-600"
                            >
                              <Trash2 size={16} />
                            </button>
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
            </div>
          </section>
        )}

        {/* MY DETAILS */}
        {page === "profile" && (
          <section className="flex-1 overflow-auto p-5 md:p-8">
            <h1 className="mb-2 text-2xl font-bold">My Details</h1>
            <p className="mb-6 text-sm text-gray-500">
              Manage your business sender information.
            </p>

            <div className="max-w-3xl rounded-xl border bg-white p-6">
              <div className="grid gap-5 sm:grid-cols-2">
                {[
                  ["name", "Business Name"],
                  ["address1", "Address Line 1"],
                  ["address2", "Address Line 2"],
                  ["city", "City / State"],
                  ["pin", "PIN Code"],
                  ["phone", "Contact Number"],
                  ["email", "Email Address"],
                  ["website", "Website"],
                ].map(([key, label]) => (
                  <Field
                    key={key}
                    label={label}
                    value={sender[key]}
                    onChange={(value) => updateSender(key, value)}
                  />
                ))}
              </div>

              <button
                onClick={() => setPage("print")}
                className="mt-6 rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white"
              >
                <Save className="mr-2 inline" size={16} />
                Back to Print
              </button>
            </div>
          </section>
        )}

        {/* SETTINGS */}
        {page === "settings" && (
          <section className="flex-1 overflow-auto p-5 md:p-8">
            <h1 className="mb-2 text-2xl font-bold">Settings</h1>
            <p className="mb-6 text-sm text-gray-500">
              Configure your printing preferences.
            </p>

            <div className="max-w-3xl rounded-xl border bg-white p-6">
              <h3 className="mb-4 font-semibold">Envelope Preferences</h3>

              {[
                ["Show Logo", showLogo, setShowLogo],
                ["Show Return Address", showReturn, setShowReturn],
                ["Show Recipient Address", showTo, setShowTo],
                ["Confidential", confidential, setConfidential],
              ].map(([label, value, setter]) => (
                <label
                  key={label}
                  className="flex cursor-pointer items-center justify-between border-b py-4 text-sm"
                >
                  {label}
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={() => setter(!value)}
                    className="h-4 w-4 accent-orange-600"
                  />
                </label>
              ))}

              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium">
                  Default Envelope Size
                </label>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="h-10 w-full rounded-lg border px-3"
                >
                  {Object.keys(envelopeSizes).map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => {
                  setShowLogo(true);
                  setShowReturn(true);
                  setShowTo(true);
                  setConfidential(false);
                  setZoom(100);
                  setSize(Object.keys(envelopeSizes)[0]);
                }}
                className="mt-5 flex items-center gap-2 rounded-lg border px-4 py-2 text-sm hover:bg-gray-50"
              >
                <RotateCcw size={16} /> Reset Settings
              </button>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="flex h-9 shrink-0 items-center justify-between border-t bg-white px-4 text-xs text-gray-500">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-yellow-500" />
            Data saved on this computer
          </span>
          <span>Lifetime license &nbsp; Version 1.0</span>
        </footer>
      </main>

      {/* ADDRESS MODAL */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">
                  {editing ? "Edit Address" : "Add New Address"}
                </h2>
                <p className="text-xs text-gray-500">
                  Enter recipient information.
                </p>
              </div>
              <button onClick={() => setModal(false)}>
                <X size={21} />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["name", "Company / Recipient Name"],
                ["attention", "Kind Attention"],
                ["address1", "Address Line 1"],
                ["address2", "Address Line 2"],
                ["city", "City"],
                ["state", "State"],
                ["pin", "PIN Code"],
                ["phone", "Contact Number"],
              ].map(([key, label]) => (
                <Field
                  key={key}
                  label={label}
                  value={draft[key]}
                  onChange={(value) =>
                    setDraft((prev) => ({ ...prev, [key]: value }))
                  }
                />
              ))}
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t pt-4">
              <button
                onClick={() => setModal(false)}
                className="rounded-lg border px-5 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                onClick={saveAddress}
                className="flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-2 text-sm font-semibold text-white"
              >
                <Save size={16} />
                Save Address
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PRINT CSS */}
      <style>{`
        @media print {
          @page {
            size: 241mm 105mm;
            margin: 0;
          }

          body {
            margin: 0 !important;
            background: white !important;
          }

          body * {
            visibility: hidden !important;
          }

          #print-envelope,
          #print-envelope * {
            visibility: visible !important;
          }

          #print-envelope {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 241mm !important;
            height: 105mm !important;
            aspect-ratio: auto !important;
            box-shadow: none !important;
            border: none !important;
            transform: none !important;
            font-size: 15px !important;
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
        }
      `}</style>
    </div>
  );
}