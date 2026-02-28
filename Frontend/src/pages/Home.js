import React, { useState } from "react";
// ✅ Navbar ab App.js se aa raha hai, yahan se hata diya
import Hero from "../components/Hero";
import UploadModal from "../components/UploadModal";
// import Footer from "../components/footer"

const Home = () => {
  const [showUpload, setShowUpload] = useState(false);

  return (
    <>
      {/* ✅ Navbar yahan se remove kiya kyunke ab App.js mein hai */}
      <Hero onUploadClick={() => setShowUpload(true)} /> {/* Hero ko prop pass kiya */}
      {showUpload && <UploadModal onClose={() => setShowUpload(false)} />}
    </>
  );
};

export default Home;