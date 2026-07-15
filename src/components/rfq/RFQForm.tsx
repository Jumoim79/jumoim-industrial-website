"use client";

import { useState } from "react";


export default function RFQForm() {

  const [status, setStatus] = useState("");


  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {

    e.preventDefault();

    setStatus("Sending...");


    const form = e.currentTarget;

    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      project: (form.elements.namedItem("project") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };


    try {

      const res = await fetch("/api/rfq", {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(data),

      });


      if(res.ok){

        setStatus("Thank you. Your RFQ has been submitted.");

        form.reset();

      }else{

        setStatus("Submission failed. Please try again.");

      }


    }catch(error){

      setStatus("Network error.");

    }

  }



  return (

    <form
      onSubmit={handleSubmit}
      className="space-y-6 max-w-3xl"
    >


      <input
        name="name"
        required
        placeholder="Your Name"
        className="w-full border rounded-lg p-3"
      />


      <input
        name="company"
        required
        placeholder="Company Name"
        className="w-full border rounded-lg p-3"
      />


      <input
        name="email"
        type="email"
        required
        placeholder="Business Email"
        className="w-full border rounded-lg p-3"
      />


      <select
        name="project"
        className="w-full border rounded-lg p-3"
      >

        <option>
          Precision Plastic Mold
        </option>

        <option>
          Metal Stamping Mold
        </option>

        <option>
          CNC Machining
        </option>

        <option>
          Metal 3D Printing
        </option>

        <option>
          Other
        </option>

      </select>



      <textarea

        name="message"

        rows={6}

        placeholder="Project details, material, quantity, tolerance requirements..."

        className="w-full border rounded-lg p-3"

      />



      <button

        type="submit"

        className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800"

      >

        Submit RFQ

      </button>



      {status && (

        <p className="text-sm text-gray-600">

          {status}

        </p>

      )}


    </form>

  );

}