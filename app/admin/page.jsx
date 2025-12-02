"use client"
import React, { useState, useEffect } from "react";

import { Line, Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

import { collection, getDocs } from "firebase/firestore";
import StatCard from "../components/Cards/StatCards";


export default function DashboardPage() {

  const [orders, setOrders] = useState([]);
  const [inventory, setInventory] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const ordSnap = await getDocs(collection(db, "orders"));
        const invSnap = await getDocs(collection(db, "inventory"));

        setOrders(ordSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setInventory(invSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (e) {
        console.warn("Firebase error", e);
      }
    })();
  }, []);

  const salesData = {
    labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil"],
    datasets: [
      {
        label: "Ventes (EUR)",
        data: [1200, 2000, 2800, 3500, 4200, 4800, 5200],
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const productMixData = {
    labels: ["Extensions", "Perruques", "Soins", "Accessoires"],
    datasets: [
      {
        data: [55, 30, 10, 5],
      },
    ],
  };

  const topProductsData = {
    labels: ["Body Wave", "Straight", "Deep Wave", "Bob"],
    datasets: [
      {
        data: [120, 90, 75, 60],
      },
    ],
  };

  return (
    <>
          {/* STATS */}
          <div className="row g-3">
            <div className="col-md-4">
              <StatCard title="Ventes (30j)" value={400000} subtitle="+12%" />
            </div>
            <div className="col-md-4">
              <StatCard title="Commandes" value={84} subtitle="12 en attente" />
            </div>
            <div className="col-md-4">
              <StatCard title="Stock total" value={150} subtitle="Unités" />
            </div>
          </div>

          {/* CHARTS */}
          <div className="row g-3 mt-4">
            <div className="col-lg-8">
              <div className="card bg-dark border-secondary p-3">
                <h5 className="text-warning">Évolution des ventes</h5>
                <Line data={salesData} />
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card bg-dark border-secondary p-3">
                <h5 className="text-warning">Répartition des produits</h5>
                <Doughnut data={productMixData} />
              </div>
            </div>
          </div>

          {/* INVENTAIRE & COMMANDES */}
          <div className="row g-3 mt-4">
            <div className="col-lg-6">
              <div className="card bg-dark border-secondary p-3">
                <h5 className="text-warning mb-3">Commandes récentes</h5>
                {orders.map((o) => (
                  <div key={o.id} className="border-bottom border-secondary py-2 d-flex justify-content-between">
                    <div>
                      <div className="fw-bold">{o.customerName || "Client"}</div>
                      <div className="text-secondary small">{o.items?.length || 0} articles</div>
                    </div>
                    <div className="fw-bold">€{o.total || 0}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card bg-dark border-secondary p-3">
                <h5 className="text-warning mb-3">Inventaire</h5>
                {inventory.map((i) => (
                  <div key={i.id} className="border-bottom border-secondary py-2 d-flex justify-content-between">
                    <div>
                      <div className="fw-bold">{i.name}</div>
                      <div className="text-secondary small">SKU: {i.sku}</div>
                    </div>
                    <div className="fw-bold">{i.stock}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
    </>
  );
}

