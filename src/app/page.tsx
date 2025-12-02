"use client";
import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("checkout");

  async function createCheckout() {
    setLoading(true);
    try {
      const res = await fetch("/api/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          products: ["cfefb88b-28ed-4d61-9bbc-920ac5effa2e"],
        }),
      });
      const result = await res.json();
      setData(result);
      if (result.url) {
        window.location.href = result.url;
      }
    } catch (error) {
      alert("Failed to create checkout");
    } finally {
      setLoading(false);
    }
  }

  async function fetchProducts() {
    setLoading(true);
    try {
      const res = await fetch("/api/products");
      const result = await res.json();
      setData(result);
    } catch (error) {
      alert("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  }

  async function fetchSubscriptions() {
    setLoading(true);
    try {
      const res = await fetch("/api/subscriptions");
      const result = await res.json();
      setData(result);
    } catch (error) {
      alert("Failed to fetch subscriptions");
    } finally {
      setLoading(false);
    }
  }

  async function fetchCustomers() {
    setLoading(true);
    try {
      const res = await fetch("/api/customers");
      const result = await res.json();
      setData(result);
    } catch (error) {
      alert("Failed to fetch customers");
    } finally {
      setLoading(false);
    }
  }

  async function fetchInvoices() {
    setLoading(true);
    try {
      const res = await fetch("/api/invoices");
      const result = await res.json();
      setData(result);
    } catch (error) {
      alert("Failed to fetch invoices");
    } finally {
      setLoading(false);
    }
  }

  async function fetchOrganizations() {
    setLoading(true);
    try {
      const res = await fetch("/api/organizations");
      const result = await res.json();
      setData(result);
    } catch (error) {
      alert("Failed to fetch organizations");
    } finally {
      setLoading(false);
    }
  }

  const buttonStyle = {
    padding: "12px 20px",
    background: "black",
    color: "white",
    fontSize: "16px",
    borderRadius: "8px",
    margin: "8px",
    cursor: "pointer",
    border: "none",
  };

  const disabledStyle = {
    ...buttonStyle,
    opacity: 0.5,
    cursor: "not-allowed",
  };

  return (
    <main style={{ padding: 40, fontFamily: "sans-serif", maxWidth: 1200, margin: "0 auto" }}>
      <h1>Polar API Demo</h1>
      <p>Explore Polar.sh API endpoints</p>

      <div style={{ marginTop: 30, marginBottom: 30 }}>
        <button
          onClick={() => setActiveTab("checkout")}
          style={activeTab === "checkout" ? buttonStyle : { ...buttonStyle, background: "#666" }}
        >
          Checkout
        </button>
        <button
          onClick={() => setActiveTab("products")}
          style={activeTab === "products" ? buttonStyle : { ...buttonStyle, background: "#666" }}
        >
          Products
        </button>
        <button
          onClick={() => setActiveTab("subscriptions")}
          style={activeTab === "subscriptions" ? buttonStyle : { ...buttonStyle, background: "#666" }}
        >
          Subscriptions
        </button>
        <button
          onClick={() => setActiveTab("customers")}
          style={activeTab === "customers" ? buttonStyle : { ...buttonStyle, background: "#666" }}
        >
          Customers
        </button>
        <button
          onClick={() => setActiveTab("invoices")}
          style={activeTab === "invoices" ? buttonStyle : { ...buttonStyle, background: "#666" }}
        >
          Invoices
        </button>
        <button
          onClick={() => setActiveTab("organizations")}
          style={activeTab === "organizations" ? buttonStyle : { ...buttonStyle, background: "#666" }}
        >
          Organizations
        </button>
      </div>

      <div style={{ marginTop: 20 }}>
        {activeTab === "checkout" && (
          <button onClick={createCheckout} disabled={loading} style={loading ? disabledStyle : buttonStyle}>
            {loading ? "Creating..." : "Start Checkout"}
          </button>
        )}

        {activeTab === "products" && (
          <button onClick={fetchProducts} disabled={loading} style={loading ? disabledStyle : buttonStyle}>
            {loading ? "Loading..." : "Fetch Products"}
          </button>
        )}

        {activeTab === "subscriptions" && (
          <button onClick={fetchSubscriptions} disabled={loading} style={loading ? disabledStyle : buttonStyle}>
            {loading ? "Loading..." : "Fetch Subscriptions"}
          </button>
        )}

        {activeTab === "customers" && (
          <button onClick={fetchCustomers} disabled={loading} style={loading ? disabledStyle : buttonStyle}>
            {loading ? "Loading..." : "Fetch Customers"}
          </button>
        )}

        {activeTab === "invoices" && (
          <button onClick={fetchInvoices} disabled={loading} style={loading ? disabledStyle : buttonStyle}>
            {loading ? "Loading..." : "Fetch Invoices"}
          </button>
        )}

        {activeTab === "organizations" && (
          <button onClick={fetchOrganizations} disabled={loading} style={loading ? disabledStyle : buttonStyle}>
            {loading ? "Loading..." : "Fetch Organizations"}
          </button>
        )}
      </div>

      {data && (
        <div style={{ marginTop: 30, padding: 20, background: "#f5f5f5", borderRadius: "8px" }}>
          <h3>Response:</h3>
          <pre style={{ overflow: "auto", maxHeight: 400 }}>
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}
    </main>
  );
}
