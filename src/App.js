import React from "react";
import FileUpload from "./components/FileUpload";
import FileList from "./components/FileList";

const App = () => {
  return (
    <div style={{ width: "70%", margin: "50px auto", fontFamily: "Arial" }}>
      <h2 style={{ textAlign: "center" }}>📂 File Upload & Download Service</h2>
      <FileUpload />
      <hr />
      <FileList />
    </div>
  );
};

export default App;
