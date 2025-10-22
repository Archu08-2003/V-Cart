import React, { useState } from "react";
import StoreNavbar from "../../Components/Navbar/StoreNavbar"; // ✅ Navbar imported

function CollaborativeCart() {
  const [link, setLink] = useState("");

  const handleCreateLink = () => {
    setLink("https://vcart.com/collab-cart/" + Math.floor(Math.random() * 100000));
  };

  return (
    <>
      {/* ✅ Navbar at the top */}
      <StoreNavbar />

      <div className="container mt-5 d-flex flex-column align-items-center justify-content-center">
        {/* ✅ Heading above the card */}
        <h2 className="mb-4 text-center">Collaborative Cart 🛍️</h2>

        {/* ✅ Link Creation Section centered */}
        <div className="p-4 mb-4 bg-light rounded shadow-sm w-100" style={{ maxWidth: "600px" }}>
          {!link ? (
            <>
              <p>Create a shared cart link to invite friends for group shopping.</p>
              <button className="btn btn-success" onClick={handleCreateLink}>
                Generate Invite Link
              </button>
            </>
          ) : (
            <>
              <h6>Share this link to invite others:</h6>
              <div className="input-group mb-3">
                <input type="text" className="form-control" value={link} readOnly />
                <button
                  className="btn btn-outline-primary"
                  onClick={() => navigator.clipboard.writeText(link)}
                >
                  Copy
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default CollaborativeCart;
