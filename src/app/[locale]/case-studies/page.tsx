const cases = [

{
title:
"Automotive Precision Injection Mold",

description:
"High precision injection mold project with optimized cooling design and stable production performance."
},


{
title:
"Electronic Component Tooling",

description:
"Precision tooling solution for electronic components requiring high dimensional accuracy."
},


{
title:
"Industrial Precision Parts",

description:
"CNC machining and metal additive manufacturing project for industrial applications."
}

];


export default function CaseStudies(){

return (

<main className="section">


<h1>
Case Studies
</h1>



<div className="service-grid">


{
cases.map((item)=>(


<div

className="service-card"

key={item.title}

>


<h2>
{item.title}
</h2>


<p>
{item.description}
</p>


</div>


))

}


</div>


</main>

);

}