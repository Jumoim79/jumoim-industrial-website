import Link from "next/link";


export default function RFQPage() {

  return (

    <main className="max-w-5xl mx-auto px-6 py-20">

      <section className="space-y-8">


        <h1 className="text-4xl font-bold">
          Request for Quotation
        </h1>


        <p className="text-lg text-gray-600 max-w-3xl">

          For precision mold manufacturing, tooling and machining projects,
          please contact our engineering team directly.

          We review every project with professional engineering support
          and provide solutions based on your requirements.

        </p>



        <div className="border rounded-xl p-8 space-y-6">


          <h2 className="text-2xl font-semibold">
            Contact Our Engineering Team
          </h2>



          <div>

            <p className="font-medium">
              Email
            </p>


            <a

              href="mailto:sales@jumoim.com"

              className="text-blue-600"

            >

              sales@jumoim.com

            </a>

          </div>



          <div>

            <p className="font-medium">
              WhatsApp
            </p>


            <a

              href="https://wa.me/"

              target="_blank"

              className="text-blue-600"

            >

              Contact Engineering Team

            </a>


          </div>


        </div>



        <div className="space-y-4">


          <h2 className="text-2xl font-semibold">

            Please Include

          </h2>


          <ul className="list-disc pl-6 text-gray-700">


            <li>
              3D CAD files (STEP, IGES, etc.)
            </li>


            <li>
              2D engineering drawings
            </li>


            <li>
              Material requirements
            </li>


            <li>
              Quantity and production volume
            </li>


            <li>
              Tolerance requirements
            </li>


            <li>
              Delivery target
            </li>


          </ul>


        </div>



        <p className="text-gray-500">

          Our engineering team will review your requirements
          and reply directly by email.

        </p>


      </section>


    </main>

  );

}