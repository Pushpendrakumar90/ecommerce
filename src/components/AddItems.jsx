import React, { useState } from "react";
import BreadCrumb from "./BreadCrumb";

const AddItem = () => {
  const [formData, setFormData] = useState({
    itemName: "",
    dec: "",
    cookTime: "",
    price: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("itemName", formData.itemName); 
    data.append("dec", formData.dec);
    data.append("cookTime", formData.cookTime);
    data.append("price", formData.price);
    if (formData.image) {
      data.append("image", formData.image);
    }

    console.log("Submitting Data...", formData);

 fetch('http://localhost:5000/api/items', {
      method: 'POST',
      body: data 
    })
    .then(res => {
      if (!res.ok) {
        throw new Error("Server returned an error status");
      }
      return res.json();
    })
    .then(result => {
      console.log("Database Response Success:", result);
      alert("Item successfully added to Database!");
    })
    .catch(err => {
      console.error("Database Response Error:", err);
      alert("Failed to add item to database. Check console.");
    });
  };

  return (
    <>
      <BreadCrumb/>
      <div className="container my-5" style={{ minHeight: '700px' }}>
        <div className="row justify-content-center">
          <div className="col-md-6">
            
           
            <div className="card shadow bg-white text-dark">
              <div className="card-header bg-primary text-white">
                <h3 className="mb-0">Add New Item</h3>
              </div>

              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  
              
                  <div className="mb-3">
                    <label className="form-label">Item Image</label>
                    <input
                      type="file"
                      className="form-control"
                      name="image"
                      accept="image/*"
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Item Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="itemName"
                      value={formData.itemName}
                      onChange={handleChange}
                      placeholder="Enter item name"
                      required
                    />
                  </div>

                
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      name="dec"
                      rows="3"
                      value={formData.dec}
                      onChange={handleChange}
                      placeholder="Enter description"
                      required
                    ></textarea>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Date & Time</label>
                    <input
                      type="datetime-local" 
                      className="form-control"
                      name="cookTime"
                      value={formData.cookTime}
                      onChange={handleChange}
                      required
                    />
                  </div>

                
                  <div className="mb-3">
                    <label className="form-label">Price</label>
                    <input
                      type="number"
                      className="form-control"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      placeholder="Enter price"
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-success w-100 mt-2">
                    Add Item
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default AddItem;