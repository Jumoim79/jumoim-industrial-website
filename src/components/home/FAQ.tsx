const faqs = [

{
question:
"How can I start a manufacturing project with JUMOIM?",

answer:
"Send your drawings, 3D files or project requirements through RFQ. Our engineers will review the project and provide manufacturing suggestions."
},


{
question:
"What types of molds does JUMOIM manufacture?",

answer:
"We specialize in precision plastic injection molds, conformal cooling molds and precision metal stamping molds."
},


{
question:
"Can JUMOIM support prototype and low volume production?",

answer:
"Yes. We provide prototype development, small batch production and production manufacturing solutions."
},


{
question:
"What information is required for quotation?",

answer:
"Customers can provide 2D drawings, 3D models, material requirements and production quantity information."
}


];


export default function FAQ(){


return (

<section className="section">


<h2>
Frequently Asked Questions
</h2>



<div className="faq-grid">


{

faqs.map((item)=>(


<div

className="faq-card"

key={item.question}

>


<h3>

{item.question}

</h3>



<p>

{item.answer}

</p>


</div>


))

}


</div>


</section>

);

}