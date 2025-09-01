import { useEffect, useState } from "react";

function App() {
  const [purchaseOrder, setPurchaseOrder] = useState("");
  const [unitCost, setUnitCost] = useState("7");
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [clientDetails, setClientDetails] = useState(
    `Kabak Franke GbR\nMundingstraße 6\n78234 Engen\nGermany\nVAT Number:\nDE453049477`
  );
  const [companyDetails, setCompanyDetails] = useState(
    `Clark Glandel Candia\n62 Felipe st. NCR,PH`
  );
  const [itemDescription, setItemDescription] = useState("EzFox Development");
  const [quantity, setQuantity] = useState("21");
  const [terms, setTerms] = useState("");
  const [bankDetails, setBankDetails] = useState("");
  const [taxPercent, setTaxPercent] = useState("");
  const [discount, setDiscount] = useState("");
  const [shippingFee, setShippingFee] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Load purchase order and unit cost from localStorage on mount
  useEffect(() => {
    console.log("🔄 [Popup] Loading data from localStorage...");
    try {
      const stored = localStorage.getItem("purchase-order");
      const newPurchaseOrder = stored ? (parseInt(stored, 10) + 1).toString() : "1";
      setPurchaseOrder(newPurchaseOrder);
      console.log("✅ [Popup] Purchase Order loaded:", newPurchaseOrder);
      
      const storedUnitCost = localStorage.getItem("unit-cost");
      if (storedUnitCost) {
        setUnitCost(storedUnitCost);
        console.log("✅ [Popup] Unit Cost loaded:", storedUnitCost);
      } else {
        console.log("ℹ️ [Popup] No saved unit cost found, using default: 7");
      }

      // Pre-compute today's date for invoice number default
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate()).padStart(2, "0");
      const todayStr = `${yyyy}-${mm}-${dd}`;

      const storedInvoiceNumber = localStorage.getItem("invoice-number");
      setInvoiceNumber(storedInvoiceNumber || todayStr);

      const storedClientDetails = localStorage.getItem("client-details");
      if (storedClientDetails) setClientDetails(storedClientDetails);

      const storedCompanyDetails = localStorage.getItem("company-details");
      if (storedCompanyDetails) setCompanyDetails(storedCompanyDetails);

      const storedItemDesc = localStorage.getItem("item-description");
      if (storedItemDesc) setItemDescription(storedItemDesc);

      const storedQty = localStorage.getItem("quantity");
      if (storedQty) setQuantity(storedQty);

      const storedTerms = localStorage.getItem("terms");
      if (storedTerms) setTerms(storedTerms);

      const storedBankDetails = localStorage.getItem("bank-details");
      if (storedBankDetails) setBankDetails(storedBankDetails);

      const storedTaxPercent = localStorage.getItem("tax-percent");
      if (storedTaxPercent) setTaxPercent(storedTaxPercent);

      const storedDiscount = localStorage.getItem("discount");
      if (storedDiscount) setDiscount(storedDiscount);

      const storedShipping = localStorage.getItem("shipping-fee");
      if (storedShipping) setShippingFee(storedShipping);
    } catch (error) {
      console.error("❌ [Popup] Error loading from localStorage:", error);
      setPurchaseOrder("1");
      setUnitCost("7");
    }
  }, []);

  const handleFill = async () => {
    console.log("🚀 [Popup] Fill Invoice Form button clicked");
    console.log("📊 [Popup] Current values:", { purchaseOrder, unitCost });
    
    console.log("📅 [Popup] Invoice number:", invoiceNumber);

    // Save purchase order and unit cost to localStorage
    try {
      localStorage.setItem("purchase-order", purchaseOrder);
      localStorage.setItem("unit-cost", unitCost);
      localStorage.setItem("invoice-number", invoiceNumber);
      localStorage.setItem("client-details", clientDetails);
      localStorage.setItem("company-details", companyDetails);
      localStorage.setItem("item-description", itemDescription);
      localStorage.setItem("quantity", quantity);
      localStorage.setItem("terms", terms);
      localStorage.setItem("bank-details", bankDetails);
      localStorage.setItem("tax-percent", taxPercent);
      localStorage.setItem("discount", discount);
      localStorage.setItem("shipping-fee", shippingFee);
      console.log("💾 [Popup] Data saved to localStorage:", { purchaseOrder, unitCost });
    } catch (error) {
      console.error("❌ [Popup] Error saving to localStorage:", error);
    }

    const invoiceData = {
      "invoice-number": invoiceNumber,
      "purchase-order": purchaseOrder,
      "client-details": clientDetails,
      "company-details": companyDetails,
      // Use a special key for selector-based filling
      ".invoice-generator__item .invoice-generator__item-desc input":
        itemDescription,
      ".invoice-generator__item-rate input": unitCost,
      ".invoice-generator__item-qty input": quantity,
      terms: terms,
      "bank-details": bankDetails,
      "tax-percent": taxPercent,
      discount: discount,
      "shipping-fee": shippingFee,
    };
    console.log("📋 [Popup] Invoice data prepared:", invoiceData);
    
    try {
      console.log("🔍 [Popup] Querying active tab...");
      const [tab] = await browser.tabs.query({
        active: true,
        currentWindow: true,
      });
      console.log("📑 [Popup] Active tab found:", tab);
      
      if (tab && tab.id) {
        console.log("📤 [Popup] Sending message to content script...");
        await browser.tabs.sendMessage(tab.id, {
          type: "fill-invoice-form",
          fields: invoiceData,
        });
        console.log("✅ [Popup] Message sent successfully");
      } else {
        console.error("❌ [Popup] No active tab found");
        alert("No active tab found.");
      }
    } catch (err) {
      console.error("❌ [Popup] Error sending message:", err);
      alert(
        "Could not connect to the invoice page.\n\nMake sure you are on https://wise.com/ and reload the page if needed."
      );
    }
  };

  return (
    <div
      style={{
        minWidth: 340,
        minHeight: 320,
        background: "#0f172a",
        borderRadius: 12,
        boxShadow: "0 4px 18px #00000040",
        padding: 0,
        fontFamily: "Inter, Arial, sans-serif",
      }}
    >
      <header
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "20px 24px 8px 24px",
        }}
      >
        {/* <img
          src="/icon/wise-icon.png"
          alt="Wise Icon"
          width={36}
          height={36}
          style={{ borderRadius: 8, boxShadow: "0 1px 4px #0002" }}
        /> */}
        <h2
          style={{
            fontSize: 18,
            fontWeight: 700,
            margin: 0,
            color: "#f8fafc",
            letterSpacing: 0.3,
          }}
        >
          Wise Invoice Auto-Filler
        </h2>
      </header>
      <main
        style={{
          padding: "0 24px 80px 24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            background: "#1e293b",
            borderRadius: 10,
            boxShadow: "0 1px 4px #00000020",
            padding: 24,
            marginTop: 16,
            width: "100%",
            maxWidth: 360,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div style={{
            width: "100%",
            fontSize: 11,
            letterSpacing: 0.6,
            textTransform: "uppercase",
            color: "#94a3b8",
            marginBottom: 8,
          }}>Basics</div>
          <label
            style={{
              fontWeight: 500,
              color: "#ffffff",
              marginBottom: 6,
              alignSelf: "flex-start",
              fontSize: 12,
              letterSpacing: 0.2,
            }}
            htmlFor="purchase-order-input"
          >
            Purchase Order
          </label>
          <input
            id="purchase-order-input"
            type="number"
            min="1"
            value={purchaseOrder}
            onChange={(e) => setPurchaseOrder(e.target.value)}
            style={{
              width: "100%",
              fontSize: 14,
              padding: "10px 12px",
              borderRadius: 8,
              border: "1px solid #334155",
              background: "#0f172a",
              color: "#f1f5f9",
              marginBottom: 12,
              outline: "none",
              boxSizing: "border-box",
            }}
            placeholder="e.g. 1024"
          />
          
          <label
            style={{
              fontWeight: 500,
              color: "#ffffff",
              marginBottom: 6,
              alignSelf: "flex-start",
              fontSize: 12,
              letterSpacing: 0.2,
            }}
            htmlFor="unit-cost-input"
          >
            Unit Cost ($)
          </label>
          <input
            id="unit-cost-input"
            type="number"
            min="0"
            step="0.01"
            value={unitCost}
            onChange={(e) => setUnitCost(e.target.value)}
            style={{
              width: "100%",
              fontSize: 14,
              padding: "10px 12px",
              borderRadius: 8,
              border: "1px solid #334155",
              background: "#0f172a",
              color: "#f1f5f9",
              marginBottom: 12,
              outline: "none",
              boxSizing: "border-box",
            }}
            placeholder="e.g. 7.00"
          />

          <label
            style={{
              fontWeight: 500,
              color: "#ffffff",
              marginBottom: 6,
              alignSelf: "flex-start",
              fontSize: 12,
              letterSpacing: 0.2,
            }}
            htmlFor="invoice-number-input"
          >
            Invoice Number
          </label>
          <input
            id="invoice-number-input"
            type="text"
            value={invoiceNumber}
            onChange={(e) => setInvoiceNumber(e.target.value)}
            style={{
              width: "100%",
              fontSize: 14,
              padding: "10px 12px",
              borderRadius: 8,
              border: "1px solid #334155",
              background: "#0f172a",
              color: "#f1f5f9",
              marginBottom: 12,
              outline: "none",
              boxSizing: "border-box",
            }}
            placeholder="YYYY-MM-DD"
          />

          <div style={{
            width: "100%",
            fontSize: 11,
            letterSpacing: 0.6,
            textTransform: "uppercase",
            color: "#94a3b8",
            marginTop: 8,
            marginBottom: 8,
          }}>Parties</div>

          <label
            style={{
              fontWeight: 500,
              color: "#ffffff",
              marginBottom: 6,
              alignSelf: "flex-start",
              fontSize: 12,
              letterSpacing: 0.2,
            }}
            htmlFor="client-details-textarea"
          >
            Client Details
          </label>
          <textarea
            id="client-details-textarea"
            value={clientDetails}
            onChange={(e) => setClientDetails(e.target.value)}
            rows={5}
            style={{
              width: "100%",
              fontSize: 14,
              padding: "10px 12px",
              borderRadius: 8,
              border: "1px solid #334155",
              background: "#0f172a",
              color: "#f1f5f9",
              marginBottom: 12,
              outline: "none",
              boxSizing: "border-box",
              resize: "vertical",
            }}
            placeholder={`Name\nStreet and No.\nZIP City\nCountry\nVAT Number:\nXXXX`}
          />

          <label
            style={{
              fontWeight: 500,
              color: "#ffffff",
              marginBottom: 6,
              alignSelf: "flex-start",
              fontSize: 12,
              letterSpacing: 0.2,
            }}
            htmlFor="company-details-textarea"
          >
            Company Details
          </label>
          <textarea
            id="company-details-textarea"
            value={companyDetails}
            onChange={(e) => setCompanyDetails(e.target.value)}
            rows={4}
            style={{
              width: "100%",
              fontSize: 14,
              padding: "10px 12px",
              borderRadius: 8,
              border: "1px solid #334155",
              background: "#0f172a",
              color: "#f1f5f9",
              marginBottom: 12,
              outline: "none",
              boxSizing: "border-box",
              resize: "vertical",
            }}
            placeholder={`Your company name\nStreet and No.\nCity, Country`}
          />

          <div style={{
            width: "100%",
            fontSize: 11,
            letterSpacing: 0.6,
            textTransform: "uppercase",
            color: "#94a3b8",
            marginTop: 8,
            marginBottom: 8,
          }}>Item</div>

          <label
            style={{
              fontWeight: 500,
              color: "#ffffff",
              marginBottom: 6,
              alignSelf: "flex-start",
              fontSize: 12,
              letterSpacing: 0.2,
            }}
            htmlFor="item-description-input"
          >
            Item Description
          </label>
          <input
            id="item-description-input"
            type="text"
            value={itemDescription}
            onChange={(e) => setItemDescription(e.target.value)}
            style={{
              width: "100%",
              fontSize: 14,
              padding: "10px 12px",
              borderRadius: 8,
              border: "1px solid #334155",
              background: "#0f172a",
              color: "#f1f5f9",
              marginBottom: 12,
              outline: "none",
              boxSizing: "border-box",
            }}
            placeholder="What are you invoicing?"
          />

          <label
            style={{
              fontWeight: 500,
              color: "#ffffff",
              marginBottom: 6,
              alignSelf: "flex-start",
              fontSize: 12,
              letterSpacing: 0.2,
            }}
            htmlFor="quantity-input"
          >
            Quantity
          </label>
          <input
            id="quantity-input"
            type="number"
            min="0"
            step="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            style={{
              width: "100%",
              fontSize: 14,
              padding: "10px 12px",
              borderRadius: 8,
              border: "1px solid #334155",
              background: "#0f172a",
              color: "#f1f5f9",
              marginBottom: 12,
              outline: "none",
              boxSizing: "border-box",
            }}
            placeholder="e.g. 21"
          />
          <div style={{ width: "100%", marginTop: 4, marginBottom: 8 }}>
            <button
              onClick={() => setShowAdvanced((v) => !v)}
              style={{
                width: "100%",
                background: "#1e293b",
                color: "#60a5fa",
                fontWeight: 600,
                fontSize: 13,
                padding: "10px 12px",
                border: "1px solid #334155",
                borderRadius: 8,
                cursor: "pointer",
              }}
            >
              {showAdvanced ? "Hide advanced" : "Show advanced"}
            </button>
          </div>

          {showAdvanced && (
            <div style={{ width: "100%" }}>
              <div style={{
                width: "100%",
                fontSize: 11,
                letterSpacing: 0.6,
                textTransform: "uppercase",
                color: "#94a3b8",
                marginTop: 8,
                marginBottom: 8,
              }}>Advanced</div>

              <label
                style={{
                  fontWeight: 500,
                  color: "#ffffff",
                  marginBottom: 6,
                  alignSelf: "flex-start",
                  fontSize: 12,
                  letterSpacing: 0.2,
                }}
                htmlFor="terms-textarea"
              >
                Terms
              </label>
              <textarea
                id="terms-textarea"
                value={terms}
                onChange={(e) => setTerms(e.target.value)}
                rows={3}
                style={{
                  width: "100%",
                  fontSize: 14,
                  padding: "10px 12px",
                  borderRadius: 8,
                  border: "1px solid #334155",
                  background: "#0f172a",
                  color: "#f1f5f9",
                  marginBottom: 12,
                  outline: "none",
                  boxSizing: "border-box",
                  resize: "vertical",
                }}
                placeholder="Payment terms, due date, notes"
              />

              <label
                style={{
                  fontWeight: 500,
                  color: "#ffffff",
                  marginBottom: 6,
                  alignSelf: "flex-start",
                  fontSize: 12,
                  letterSpacing: 0.2,
                }}
                htmlFor="bank-details-textarea"
              >
                Bank Details
              </label>
              <textarea
                id="bank-details-textarea"
                value={bankDetails}
                onChange={(e) => setBankDetails(e.target.value)}
                rows={3}
                style={{
                  width: "100%",
                  fontSize: 14,
                  padding: "10px 12px",
                  borderRadius: 8,
                  border: "1px solid #334155",
                  background: "#0f172a",
                  color: "#f1f5f9",
                  marginBottom: 12,
                  outline: "none",
                  boxSizing: "border-box",
                  resize: "vertical",
                }}
                placeholder="IBAN, BIC, Bank name, Reference"
              />

              <label
                style={{
                  fontWeight: 500,
                  color: "#ffffff",
                  marginBottom: 6,
                  alignSelf: "flex-start",
                  fontSize: 12,
                  letterSpacing: 0.2,
                }}
                htmlFor="tax-percent-input"
              >
                Tax Percent (%)
              </label>
              <input
                id="tax-percent-input"
                type="number"
                min="0"
                step="0.01"
                value={taxPercent}
                onChange={(e) => setTaxPercent(e.target.value)}
                style={{
                  width: "100%",
                  fontSize: 14,
                  padding: "10px 12px",
                  borderRadius: 8,
                  border: "1px solid #334155",
                  background: "#0f172a",
                  color: "#f1f5f9",
                  marginBottom: 12,
                  outline: "none",
                  boxSizing: "border-box",
                }}
                placeholder="e.g. 19"
              />

              <label
                style={{
                  fontWeight: 500,
                  color: "#ffffff",
                  marginBottom: 6,
                  alignSelf: "flex-start",
                  fontSize: 12,
                  letterSpacing: 0.2,
                }}
                htmlFor="discount-input"
              >
                Discount
              </label>
              <input
                id="discount-input"
                type="number"
                min="0"
                step="0.01"
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                style={{
                  width: "100%",
                  fontSize: 14,
                  padding: "10px 12px",
                  borderRadius: 8,
                  border: "1px solid #334155",
                  background: "#0f172a",
                  color: "#f1f5f9",
                  marginBottom: 12,
                  outline: "none",
                  boxSizing: "border-box",
                }}
                placeholder="e.g. 0"
              />

              <label
                            style={{
              fontWeight: 500,
              color: "#cbd5e1",
              marginBottom: 6,
              alignSelf: "flex-start",
              fontSize: 12,
              letterSpacing: 0.2,
            }}
                htmlFor="shipping-fee-input"
              >
                Shipping Fee
              </label>
              <input
                id="shipping-fee-input"
                type="number"
                min="0"
                step="0.01"
                value={shippingFee}
                onChange={(e) => setShippingFee(e.target.value)}
                style={{
                  width: "100%",
                  fontSize: 14,
                  padding: "10px 12px",
                  borderRadius: 8,
                  border: "1px solid #334155",
                  background: "#0f172a",
                  color: "#f1f5f9",
                  marginBottom: 12,
                  outline: "none",
                  boxSizing: "border-box",
                }}
                placeholder="e.g. 0.00"
              />
            </div>
          )}
        </div>
      </main>
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          background: "#1e293b",
          borderTop: "1px solid #334155",
          padding: "16px 24px",
          boxShadow: "0 -2px 8px #00000020",
        }}
      >
        <button
          onClick={handleFill}
          style={{
            background: "linear-gradient(90deg, #2563eb 0%, #0ea5e9 100%)",
            color: "#fff",
            fontWeight: 700,
            fontSize: 15,
            padding: "12px 20px",
            border: "none",
            borderRadius: 10,
            boxShadow: "0 6px 16px #2563eb33",
            cursor: "pointer",
            transition: "background 0.2s",
            width: "100%",
          }}
        >
          Fill Invoice Form
        </button>
        <p
          style={{
            color: "#94a3b8",
            fontSize: 11,
            margin: "4px 0 0 0",
            textAlign: "center",
          }}
        >
          Instantly fill your Wise invoice with your business details.
        </p>
      </div>
    </div>
  );
}

export default App;
