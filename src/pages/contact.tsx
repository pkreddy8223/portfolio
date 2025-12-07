import { Button } from "../components/ui/button";
import { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = (event: any) => {
    event.preventDefault();

    if (name && email && message) {
      setError("");
      const subject = `New Message from ${name}`;

      const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage: ${message}`;

      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    } else {
      setError("Fill the Form Correctly !!");
    }
  };
  const handleNameChange = (event: any) => {
    setName(event.target.value);
  };
  const handleEmailChange = (event: any) => {
    setEmail(event.target.value);
  };

  const handleMessageChange = (event: any) => {
    setMessage(event.target.value);
  };
  return (
    <div className="contact-main-container mt-6 max-w-[90%] ml-auto mr-auto">
      <h1 className="text-center font-bold text-4xl mb-6">
        Let's Create Something <span className="text-red-600">Amazing</span>
      </h1>
      <div className="contact-content-container  bg-[#2a2a2a] p-3 m-3 rounded-2xl">
        <form onSubmit={handleSubmit} className="contact-form flex flex-col">
          <div className="form-item flex flex-col gap-1 mb-2">
            <label>Name</label>
            <input
              value={name}
              onChange={handleNameChange}
              type="text"
              className="bg-[#505050] ] outline-0 pl-2 pr-2 pt-1 pb-1 rounded-md"
            />
          </div>
          <div className="form-item flex flex-col gap-1 mb-2">
            <label>Email</label>
            <input
              value={email}
              onChange={handleEmailChange}
              type="text"
              className="bg-[#505050] ] outline-0 pl-2 pr-2 pt-1 pb-1 rounded-md"
            />
          </div>
          <div className="form-item flex flex-col gap-1 mb-2">
            <label>Message</label>
            <textarea
              value={message}
              onChange={handleMessageChange}
              className="bg-[#505050] ] outline-0 pl-2 pr-2 pt-1 pb-1 rounded-md"
            />
          </div>

          <Button
            className="w-40 bg-[#d0020c]  text-white border-0 hover:bg-red-600 text-md rounded-4xl pt-6 pb-6 font-bold cursor-pointer hover:font-black hover:rounded-2xl self-center mt-4"
            variant="outline"
          >
            Submit
          </Button>

          <p className="text-center mt-2 font-light text-xs text-red-500">
            {error}
          </p>
        </form>
      </div>
    </div>
  );
};

export default Contact;
