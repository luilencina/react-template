import React from "react";
import { useState } from "react";
import emailjs from "emailjs-com";
import { Button } from "../components/ui/button";

const initialState = {
  name: "",
  email: "",
  message: "",
};

const Formsend = ({ data }) => {
  const [{ name, email, message }, setState] = useState(initialState);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setState((prevState) => ({ ...prevState, [name]: value }));
  };
  const clearState = () => setState({ ...initialState });
  
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(name, email, message);
    
    emailjs
      .sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", e.target, "YOUR_PUBLIC_KEY")
      .then(
        (result) => {
          console.log(result.text);
          clearState();
        },
        (error) => {
          console.log(error.text);
        }
      );
  };

  return (
    <div id="form" className="row">
      <div className="col-xs-12 col-md-6">
        <form name="sentMessage" validate onSubmit={handleSubmit}>
        <div className="row">
      <div className="col-md-6">
        <div className="form-group">
          <input
            type="text"
            id="name"
            name="name"
            className="form-control"
            placeholder={data.namePlaceholder}
            required
            onChange={handleChange}
          />
          <p className="help-block text-danger"></p>
        </div>
        <div className="form-group">
          <textarea
            name="message"
            id="message"
            className="form-control"
            rows="4"
            placeholder={data.messagePlaceholder}
            required
            onChange={handleChange}
          ></textarea>
          <p className="help-block text-danger"></p>
          </div>
          <div id="success"></div>
            <Button type="submit" size="lg" className="btn-custom">
              {data.submitLabel}
            </Button>
    </div>
        </div>
        </form>
      </div>
      <div className="col-xs-12 col-md-6">
        <div className="col-xs-12 col-md-6">
          {" "}
          <img src="img/bout.jpg" className="img-responsive" alt="" />{" "}
        </div>
      </div>
    </div>
  )
};

export default Formsend;