import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import "../Style/Donut.css";
import Chart from "react-apexcharts";
import { API_URL } from "../ApiServices/ApiServices";

const DonutChart = () => {
  const [data, setData] = useState([]);

  const getData = async () => {
    const result = await fetch(API_URL);
    const response = await result.json();
    setData(response);
  };

  useEffect(() => {
    getData();
  }, []);

  const categories = [
    "Shopping",
    "Travelling",
    "Car Wash",
    "Bill",
    "Food",
    "Other",
  ];

  const series = categories.map((cat) => {
    return data
      .filter(
        (item) =>
          item.catagory?.toLowerCase().trim() === cat.toLowerCase().trim()
      )
      .reduce((sum, item) => sum + Number(item.amount), 0);
  });

  const state = {
    series: series,
    options: {
      labels: categories,
      legend: {
        position: "bottom",
      },
      responsive: [
        {
          breakpoint: 768,
          options: {
            chart: {
              width: "100%",
            },
            legend: {
              position: "bottom",
            },
          },
        },
      ],
    },
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <div className="donut">
          <Chart
            options={state.options}
            series={state.series}
            type="donut"
            width="100%"
          />
        </div>
      </div>
    </>
  );
};

export default DonutChart;