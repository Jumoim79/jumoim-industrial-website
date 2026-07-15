import RFQForm from "@/components/rfq/RFQForm";


export default function RFQPage() {

  return (
    <main className="min-h-screen bg-white">

      <section className="max-w-5xl mx-auto px-6 py-20">

        <div className="mb-12">

          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Request for Quotation
          </h1>


          <p className="text-lg text-gray-600 max-w-3xl">
            Submit your project information and our engineering team will
            review your requirements and provide a professional quotation.
          </p>

        </div>


        <RFQForm />

      </section>

    </main>
  );

}