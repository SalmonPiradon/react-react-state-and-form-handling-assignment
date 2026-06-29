import { useState } from "react";

function ProductForm() {
  const [name,setName] = useState("")
  const [img,setImg] = useState("")
  const [price,setPrice] = useState(0)
  const [description,setDescription] = useState("")
  const [email,setEmail] = useState("")
  const [nameError,setNameError] = useState("")
  const [imgError,setImgError] = useState("")
  const [priceError,setPriceError] = useState("")
  const [descriptionError,setDescriptionError] = useState("")
  const [emailError,setEmailError] = useState("")

  function handleSubmit(event) {
    let data = {
      name: name,
      img: img,
      price: price,
      description: description,
      email: email,
    }
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    name ? setNameError("") : setNameError ("Name is required.")
    img ? setImgError("") : setImgError("Image Url is required.")
    price && price>=0 ? setPriceError("") : price<0 ? setPriceError("Price cannot be less than 0.") : setPriceError("Price is required.")
    description ? setDescriptionError("") : setDescriptionError("Description is required.")
    pattern.test(email) ? setEmailError("") : email ? setEmailError("Invalid E-mail format.") : setEmailError("Email is required.")
    if(name && img && price>=0 && description && pattern.test(email)){
    alert(JSON.stringify(data))}
    event.preventDefault()
  }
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
            value={name}
            placeholder="Enter name here"
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <span className ="error">{nameError}</span>
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            value={img}
            placeholder="Enter image url here"
            onChange={(e) => setImg(e.target.value)}
          />
        </label>
        <span className ="error">{imgError}</span>
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            value={price}
            placeholder="Enter price here"
            onChange={(e) => setPrice(e.target.value)}
          />
        </label>
        <span className ="error">{priceError} </span>
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            value={description}
            placeholder="Enter description here"
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            cols={30}
          />
        </label>
        <span className ="error">{descriptionError} </span>
      </div>
      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            placeholder="Enter your email here"
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <span className ="error">{emailError} </span>
      </div>
      <div className="form-actions">
        <button type="submit" onClick={handleSubmit} >Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
