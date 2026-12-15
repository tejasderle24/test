import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Pencil,
  Printer,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useEnvelope, envelopeSizes } from "../context/EnvelopeContext";
import Select from "../components/ui/Select";
import Button from "../components/ui/Button";
import Checkbox from "../components/ui/Checkbox";

export default function PrintPage() {
  const navigate = useNavigate();
  const {
    addresses,
    sender,
    selectedId,
    setSelectedId,
    selectedAddress,
    size,
    setSize,
    font,
    setFont,
    fontSize,
    setFontSize,
    textColor,
    setTextColor,
    zoom,
    setZoom,
    showLogo,
    setShowLogo,
    showReturn,
    setShowReturn,
    showTo,
    setShowTo,
    confidential,
    setConfidential,
    openAddressModal,
  } = useEnvelope();

  const [bulkFrom, setBulkFrom] = useState(1);
  const [bulkTo, setBulkTo] = useState(8);

  const printEnvelope = () => window.print();

  return (
    <>
      {/* Toolbar */}
      <section className="grid shrink-0 grid-cols-2 gap-2 border-b border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-gray-900 xl:grid-cols-4">
        <div>
          <label className="mb-1 block text-[10px] font-bold text-gray-500 dark:text-gray-400">
            TO
          </label>
          <div className="flex gap-1">
            <Select
              containerClassName="min-w-0 flex-1"
              value={selectedId || ""}
              onChange={(e) => setSelectedId(Number(e.target.value))}
              options={addresses.map((item, i) => ({
                value: item.id,
                label: `${i + 1}. ${item.name}`,
              }))}
            />
            <Button
              variant="secondary"
              size="icon"
              onClick={() => openAddressModal()}
            >
              <Plus size={17} />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              onClick={() =>
                selectedAddress && openAddressModal(selectedAddress)
              }
            >
              <Pencil size={16} />
            </Button>
          </div>
        </div>

        <Select
          label="SIZE"
          value={size}
          onChange={(e) => setSize(e.target.value)}
          options={Object.keys(envelopeSizes)}
        />

        <Select
          label="FROM"
          value={sender.name}
          onChange={() => navigate("/dashboard/profile")}
          options={[sender.name]}
        />

        <div>
          <label className="mb-1 block text-[10px] font-bold text-gray-500 dark:text-gray-400">
            TEXT
          </label>
          <div className="flex gap-2">
            <Select
              containerClassName="min-w-0 flex-1"
              value={font}
              onChange={(e) => setFont(e.target.value)}
              options={[
                "Arial",
                "Georgia",
                "Verdana",
                "Times New Roman",
                "Courier New",
              ]}
            />
            <input
              type="number"
              min="8"
              max="36"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="h-9 w-14 rounded-lg border border-gray-300 bg-white px-2 text-sm dark:border-gray-700 dark:bg-gray-800"
            />
            <input
              type="color"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
              className="h-9 w-9 rounded border border-gray-300 p-1 dark:border-gray-700"
            />
          </div>
        </div>
      </section>

      {/* Workspace */}
      <section className="flex min-h-0 flex-1 gap-3 overflow-auto bg-gray-100 p-3 dark:bg-gray-950">
        {/* Preview */}
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-lg border border-gray-200 bg-gray-200 dark:border-gray-800 dark:bg-gray-900">
          <div className="flex flex-wrap items-center gap-4 border-b border-gray-200 bg-white px-4 py-3 dark:border-gray-800 dark:bg-gray-900">
            <Checkbox
              label="Logo"
              checked={showLogo}
              onChange={() => setShowLogo(!showLogo)}
            />
            <Checkbox
              label="Return address"
              checked={showReturn}
              onChange={() => setShowReturn(!showReturn)}
            />
            <Checkbox
              label="Confidential"
              checked={confidential}
              onChange={() => setConfidential(!confidential)}
            />
            <Checkbox
              label="To"
              checked={showTo}
              onChange={() => setShowTo(!showTo)}
            />
          </div>

          {/* Envelope Canvas (always stays white paper for accurate print preview) */}
          <div
            className="relative flex flex-1 items-center justify-center overflow-auto bg-gray-100 p-6 dark:bg-gray-950"
            style={{
              backgroundImage: "radial-gradient(#9ca3af 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          >
            <div
              className="relative shrink-0 bg-white shadow-xl"
              style={{
                width: `min(${zoom}vw, ${Math.round((850 * zoom) / 100)}px)`,
                maxWidth: "100%",
                aspectRatio: envelopeSizes[size],
                fontFamily: font,
                color: textColor,
                fontSize: `${fontSize}px`,
                transformOrigin: "center",
              }}
              id="print-envelope"
            >
              {showTo && selectedAddress && (
                <div className="absolute left-[6%] top-[15%] leading-snug">
                  <p className="mb-1 text-[0.85em] font-bold">
                    {confidential ? "CONFIDENTIAL" : "TO,"}
                  </p>
                  {selectedAddress.attention && (
                    <p>Kind Attn: {selectedAddress.attention}</p>
                  )}
                  <strong className="block text-[1.1em]">
                    {selectedAddress.name}
                  </strong>
                  <p>{selectedAddress.address1}</p>
                  <p>{selectedAddress.address2}</p>
                  <p>
                    {selectedAddress.city}, {selectedAddress.state} -{" "}
                    {selectedAddress.pin}
                  </p>
                  <p>Contact No.: {selectedAddress.phone}</p>
                </div>
              )}

              {showLogo && (
                <div className="absolute right-[12%] top-[9%] flex items-center gap-3 text-2xl">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-700 text-3xl font-bold text-white">
                    TCL
                  </div>
                  <div>
                    <strong className="block text-emerald-700">Tejas</strong>
                    <span className="text-gray-600">Code Lab</span>
                  </div>
                </div>
              )}

              {showReturn && (
                <div className="absolute bottom-[8%] right-[4%] text-right text-[0.75em] leading-snug">
                  <small className="mb-1 block">
                    If undelivered please return to:
                  </small>
                  <strong className="block text-[1.2em]">{sender.name}</strong>
                  <p>{sender.address1}</p>
                  <p>{sender.address2}</p>
                  <p>
                    {sender.city} - {sender.pin}
                  </p>
                  <p>Contact No.: {sender.phone}</p>
                  <p>
                    Email: {sender.email} | Website: {sender.website}
                  </p>
                </div>
              )}
            </div>

            {/* Zoom */}
            <div className="absolute bottom-4 right-4 flex flex-col items-center gap-2 rounded-lg bg-white/80 p-1.5 backdrop-blur-xs dark:bg-gray-900/80">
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

        {/* Right Controls */}
        <aside className="flex w-48 shrink-0 flex-col gap-3 max-md:w-36">
          <Button onClick={printEnvelope} className="w-full">
            <Printer size={17} />
            Print
          </Button>

          <div className="flex gap-2">
            <Button variant="secondary" size="icon">
              <ChevronLeft size={18} />
            </Button>
            <input
              defaultValue="1"
              className="h-9 w-full rounded-lg border border-gray-300 bg-white text-center dark:border-gray-700 dark:bg-gray-800"
            />
            <Button variant="secondary" size="icon">
              <ChevronRight size={18} />
            </Button>
          </div>

          <div className="mt-auto space-y-3">
            <div className="rounded-lg border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-gray-900">
              <label className="mb-2 block text-[10px] font-bold text-gray-500">
                BULK PRINT (S.NO.)
              </label>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  value={bulkFrom}
                  onChange={(e) => setBulkFrom(Number(e.target.value))}
                  className="w-full min-w-0 rounded-lg border border-gray-300 bg-white p-2 text-sm dark:border-gray-700 dark:bg-gray-800"
                />
                <span>to</span>
                <input
                  type="number"
                  value={bulkTo}
                  onChange={(e) => setBulkTo(Number(e.target.value))}
                  className="w-full min-w-0 rounded-lg border border-gray-300 bg-white p-2 text-sm dark:border-gray-700 dark:bg-gray-800"
                />
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={printEnvelope}
                className="mt-2 w-full"
              >
                Print all
              </Button>
            </div>

            <div className="rounded-lg border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-gray-900">
              <label className="mb-2 block text-[10px] font-bold text-gray-500">
                POSITION
              </label>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setZoom(100)}
                className="w-full"
              >
                Reset
              </Button>
            </div>
          </div>
        </aside>
      </section>

      <style>{`
        @media print {
          @page { size: 241mm 105mm; margin: 0; }
          body { margin: 0 !important; background: white !important; }
          body * { visibility: hidden !important; }
          #print-envelope, #print-envelope * { visibility: visible !important; }
          #print-envelope {
            position: absolute !important; left: 0 !important; top: 0 !important;
            width: 241mm !important; height: 105mm !important;
            aspect-ratio: auto !important; box-shadow: none !important;
            border: none !important; transform: none !important;
            font-size: 15px !important; print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
        }
      `}</style>
    </>
  );
}