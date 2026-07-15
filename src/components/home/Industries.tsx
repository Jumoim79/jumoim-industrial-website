const industries = [

{
title:
"Automotive",

description:
"Precision molds and tooling solutions for automotive components requiring high accuracy and production stability."
},


{
title:
"Electronics",

description:
"High precision manufacturing solutions for electronic housings, connectors and industrial components."
},


{
title:
"Medical Devices",

description:
"Reliable mold manufacturing and precision machining solutions for medical applications."
},


{
title:
"Industrial Equipment",

description:
"Custom tooling and precision components for industrial machinery and equipment manufacturers."
}

];



export default function Industries(){


return (

<section className="section">


<h2>
Industries We Serve
</h2>



<div className="industry-grid">


{

industries.map((item)=>(


<div

className="industry-card"

key={item.title}

>


<h3>

{item.title}

</h3>



<p>

{item.description}

</p>


</div>


))

}



</div>


</section>

);

}