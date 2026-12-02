import React, { useEffect } from "react";
import KPICards from "../components/home/KPICards";
import Charts from "../components/home/Charts";
import useStockRequest from "../services/useStockRequest";
import PageHeader from "../components/PageHeader";

const Home = () => {
  const { getStock } = useStockRequest();
  useEffect(() => {
    getStock("sales");
    getStock("purchases");
  }, []); // eslint-disable-line

  return (
    <div>
      <PageHeader
        title="Übersicht"
        description="Umsatz, Einkäufe und Gewinn auf einen Blick."
      />
      <KPICards />
      <Charts />
    </div>
  );
};

export default Home;
