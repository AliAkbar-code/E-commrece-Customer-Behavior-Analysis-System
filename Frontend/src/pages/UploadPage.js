import React, { useState } from "react";
import Navbar from "../components/Navbar";
import UploadModal from "../components/UploadModal";

const UploadPage = ({ setDatasetId }) => {
  const [showUpload, setShowUpload] = useState(true); // show modal by default

  return (
    <>
      {/* <Navbar onUploadClick={() => setShowUpload(true)} /> */}
      {showUpload && (
        <UploadModal
          onClose={() => setShowUpload(false)}
          setDatasetId={setDatasetId} // ✅ pass prop to modal
        />
      )}
    </>
  );
};

export default UploadPage;