import { useState } from "react";

function ErrorMessage({ message }) {
  return (
    <p
      style={{
        backgroundColor: "var(--secondary-color)",
        width: "auto",
        maxWidth: "300px",
        height: "50px",
        borderRadius: "10px",
        padding: "10px",
        color: "white",
        textAlign: "center",
        marginTop: "10px",
        fontWeight: "semibold",
        fontSize: "20px",
      }}
    >
      {message}
    </p>
  );
}

function ProductForm() {
  const [name, setName] = useState("");
  const [nameIsError, setNameIsError] = useState("");
  const [image, setImage] = useState("");
  const [imageIsError, setImageIsError] = useState("");
  const [price, setPrice] = useState("");
  const [priceIsError, setPriceIsError] = useState("");
  const [description, setDescription] = useState("");
  const [descriptionIsError, setDescriptionIsError] = useState("");
  const [email, setEmail] = useState("");
  const [emailIsError, setEmailIsError] = useState("");

  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  function validation(event) {
    event.preventDefault();

    const nameError = name === "" ? "Name is required." : "";
    const imageError = image === "" ? "Image is required." : "";
    const priceError =
      price === ""
        ? "Price is required."
        : Number(price) < 0
          ? "Price cannot be less than 0."
          : "";
    const descriptionError =
      description === "" ? "Description is required." : "";
    const emailError =
      email === ""
        ? "Email is required."
        : !validateEmail(email)
          ? "Invalid email format."
          : "";

    setNameIsError(nameError);
    setImageIsError(imageError);
    setPriceIsError(priceError);
    setDescriptionIsError(descriptionError);
    setEmailIsError(emailError);

    const hasError =
      nameError || imageError || priceError || descriptionError || emailError;

    if (!hasError) {
      const result = { name, price, image, description, email };
      alert(JSON.stringify(result));
    }
  }

  return (
    <form className="post-form" onSubmit={validation}>
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            onChange={(event) => setName(event.target.value)}
            value={name}
          />
        </label>
        {nameIsError && <ErrorMessage message={nameIsError} />}
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            onChange={(event) => setImage(event.target.value)}
            value={image}
          />
        </label>
        {imageIsError && <ErrorMessage message={imageIsError} />}
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            onChange={(event) => setPrice(event.target.value)}
            value={price}
          />
        </label>
        {priceIsError && <ErrorMessage message={priceIsError} />}
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            onChange={(event) => setDescription(event.target.value)}
            rows={4}
            cols={30}
            value={description}
          />
        </label>
        {descriptionIsError && <ErrorMessage message={descriptionIsError} />}
      </div>
      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email here"
            onChange={(event) => setEmail(event.target.value)}
            value={email}
          />
        </label>
        {emailIsError && <ErrorMessage message={emailIsError} />}
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
