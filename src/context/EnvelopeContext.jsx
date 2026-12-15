import { createContext, useContext, useEffect, useState } from "react";

const EnvelopeContext = createContext(null);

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
  name: "Tejas Derle",
  address1: "Ashok Stambh",
  address2: "",
  city: "Nashik, Maharashtra",
  pin: "422002",
  phone: "+91 98765 43210",
  email: "info@tejascodelab.in",
  website: "www.tejascodelab.in",
};

export const envelopeSizes = {
  "#10 Envelope - 241 x 105 mm": "241 / 105",
  "DL Envelope - 220 x 110 mm": "220 / 110",
  "C5 Envelope - 229 x 162 mm": "229 / 162",
  "C4 Envelope - 324 x 229 mm": "324 / 229",
  "A4 Label - 99 x 67 mm": "99 / 67",
};

export const EnvelopeProvider = ({ children }) => {
  const [addresses, setAddresses] = useState(
    () => JSON.parse(localStorage.getItem("addresses")) || initialAddresses
  );
  const [sender, setSender] = useState(
    () => JSON.parse(localStorage.getItem("sender")) || defaultSender
  );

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

  // Shared Address Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({});

  useEffect(() => {
    localStorage.setItem("addresses", JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem("sender", JSON.stringify(sender));
  }, [sender]);

  const selectedAddress =
    addresses.find((a) => a.id === selectedId) || addresses[0];

  const openAddressModal = (item = null) => {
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
    setModalOpen(true);
  };

  const saveAddress = () => {
    if (!draft.name?.trim()) {
      alert("Please enter recipient name");
      return;
    }

    if (editing) {
      setAddresses((prev) =>
        prev.map((item) => (item.id === draft.id ? draft : item))
      );
    } else {
      const newAddress = { ...draft, id: Date.now() };
      setAddresses((prev) => [...prev, newAddress]);
      setSelectedId(newAddress.id);
    }
    setModalOpen(false);
  };

  const deleteAddress = (id) => {
    if (!confirm("Are you sure you want to delete this address?")) return;
    const remaining = addresses.filter((item) => item.id !== id);
    setAddresses(remaining);
    if (selectedId === id) {
      setSelectedId(remaining[0]?.id || null);
    }
  };

  const updateSender = (key, value) => {
    setSender((prev) => ({ ...prev, [key]: value }));
  };

  const resetSettings = () => {
    setShowLogo(true);
    setShowReturn(true);
    setShowTo(true);
    setConfidential(false);
    setZoom(100);
    setSize(Object.keys(envelopeSizes)[0]);
  };

  return (
    <EnvelopeContext.Provider
      value={{
        addresses,
        sender,
        updateSender,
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
        modalOpen,
        setModalOpen,
        editing,
        draft,
        setDraft,
        openAddressModal,
        saveAddress,
        deleteAddress,
        resetSettings,
      }}
    >
      {children}
    </EnvelopeContext.Provider>
  );
};

export const useEnvelope = () => {
  const context = useContext(EnvelopeContext);
  if (!context) {
    throw new Error("useEnvelope must be used inside EnvelopeProvider");
  }
  return context;
};