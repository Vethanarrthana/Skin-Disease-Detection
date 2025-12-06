import React, { useState } from "react";
import axios from "axios";
import "./HeroSection.css";
import Typewriter from 'typewriter-effect';

const HeroSection = ({ uuid }) => {
  const [base64, setBase64] = useState(null);
  const [response, setResponse] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      let reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        setBase64(reader.result);
      };
      reader.onerror = (error) => {
        console.log(error);
      };
    }
  };

  const onDetectClick = async () => {
    if (!base64) {
      console.log("No file selected");
      return;
    }
    try {
      const res = await axios.post(`http://localhost:5000/upload-image/${uuid}`, { base64 });
      console.log("Image uploaded", res);
      setResponse(res.data); // Ensure response data is accessed correctly
    } catch (e) {
      console.log(e);
    }
  };

  return (
    !response ? (
      <div className="hero">
        <div className="hero-left">
          <div className="hero-photoupload-cont">
            {base64 && <img src={base64} alt="" className="file-img" />}
            <div className="hero-photoupload-input">
              <label htmlFor="file-upload" className="custom-file-upload">
                Upload Image
              </label>
              <input onChange={handleFileChange} id="file-upload" type="file" />
              <span className="file-img-cont"></span>
            </div>
            <p>
              <span>or drop a file</span>
            </p>
            <button onClick={onDetectClick}>Detect</button>
          </div>
        </div>
        <div className="hero-right">
          <h2>
            Skin Disease
            <br />
            Detection
          </h2>
        </div>
      </div>
    ) : (
      <div className="hero">
        <div className="res-left">
          <div className="image">
            <img src={base64} alt="" />
          </div>
        </div>
        <div className="res-right">
          <Typewriter
            options={{
              strings: [response.message], // Ensure the message is passed as an array
              autoStart: true,
              loop: false,
              delay: 75,
            }}
          />
        </div>
      </div>
    )
  );
};

export default HeroSection;
