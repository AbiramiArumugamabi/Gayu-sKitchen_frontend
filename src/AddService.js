import React, { useEffect, useState } from "react";

function AddService() {
  const [title, setTitle] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [services, setServices] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("services")) || [];
    setServices(stored);
  }, []);
 
  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title) {
      alert("Service name required");
      return;
    }

    
    if (editIndex !== null) {
      let updatedServices = [...services];

      if (imageFile) {
        const reader = new FileReader();
        reader.readAsDataURL(imageFile);
        reader.onload = () => {
          updatedServices[editIndex] = {
            title,
            image: reader.result,
          };
          saveData(updatedServices);
        };
      } else {
        updatedServices[editIndex].title = title;
        saveData(updatedServices);
      }
    }
  
    else {
      if (!imageFile) {
        alert("Image required");
        return;
      }

      const reader = new FileReader();
      reader.readAsDataURL(imageFile);
      reader.onload = () => {
        const newService = {
          title,
          image: reader.result,
        };
        saveData([...services, newService]);
      };
    }
  };

  const saveData = (data) => {
    localStorage.setItem("services", JSON.stringify(data));
    setServices(data);
    resetForm();
  };

  const resetForm = () => {
    setTitle("");
    setImageFile(null);
    setEditIndex(null);
  };

  const handleEdit = (index) => {
    setTitle(services[index].title);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    if (window.confirm("Delete this service?")) {
      const updated = services.filter((_, i) => i !== index);
      saveData(updated);
    }
  };

  return (
    <div style={{ marginTop: "40px", textAlign: "center" }}>
      <h3>{editIndex !== null ? "Edit Service" : "Add Service"}</h3>

      <form
        onSubmit={handleSubmit}
        style={{ maxWidth: "400px", margin: "auto" }}
      >
        <input
          type="text"
          placeholder="Service Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="form-control mb-3"
        />

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="form-control mb-3"
        />

        <button className="btn btn-success w-100">
          {editIndex !== null ? "Update Service" : "Add Service"}
        </button>
      </form>

      <hr />

    
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
        {services.map((service, index) => (
          <div key={index} className="card" style={{ width: "14rem" }}>
            <img
              src={service.image}
              alt={service.title}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
            <div className="card-body">
              <h5>{service.title}</h5>

              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() => handleEdit(index)}
              >
                Edit
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(index)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AddService;
