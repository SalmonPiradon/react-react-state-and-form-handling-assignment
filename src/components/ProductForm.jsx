import { useState } from "react";

function ProductForm() {
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: 0,
    description: "",
    email: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = (data) => {
    const newErrors = {};

    if (!String(data.name).trim()) {
      newErrors.name = "Name is required.";
    }

    if (!String(data.image).trim()) {
      newErrors.image = "Image is required.";
    }

    if (String(data.price).trim() === "") {
      newErrors.price = "Price is required.";
    } else if (Number(data.price) < 0) {
      newErrors.price = "Price cannot be less than 0.";
    }

    if (!String(data.description).trim()) {
      newErrors.description = "Description is required.";
    }

    if (!String(data.email).trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = "Invalid email format.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate(formData);
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert(JSON.stringify(formData, null, 2));
    }
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={formData.name}
            onChange={handleChange}
          />
        </label>
        {errors.name ? <p className="error-message">{errors.name}</p> : null}
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={formData.image}
            onChange={handleChange}
          />
        </label>
        {errors.image ? <p className="error-message">{errors.image}</p> : null}
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={formData.price}
            onChange={handleChange}
          />
        </label>
        {errors.price ? <p className="error-message">{errors.price}</p> : null}
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            cols={30}
          />
        </label>
        {errors.description ? (
          <p className="error-message">{errors.description}</p>
        ) : null}
      </div>
      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="text"
            placeholder="Enter your email here"
            value={formData.email}
            onChange={handleChange}
          />
        </label>
        {errors.email ? <p className="error-message">{errors.email}</p> : null}
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
