import { useState } from "react";

import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import TrainingGrid from "../components/TrainingGrid";

import { trainingData } from "../data/trainingData";
import type { Training } from "../types/training";

import "../styles/training.css";

const TrainingEnrollment = () => {
  const [searchText, setSearchText] = useState("");

  const filteredData: Training[] = trainingData.filter((item) => {
    const search = searchText.toLowerCase();

    return (
      item.employeeName.toLowerCase().includes(search) ||
      item.courseName.toLowerCase().includes(search) ||
      item.trainer.toLowerCase().includes(search)
    );
  });

  const handleReset = () => {
    setSearchText("");
  };

  return (
    <div className="dashboard-container">

      <Header />

      <SearchBar
        searchText={searchText}
        onSearchChange={setSearchText}
        onReset={handleReset}
      />

      <TrainingGrid rowData={filteredData} />

    </div>
  );
};

export default TrainingEnrollment;