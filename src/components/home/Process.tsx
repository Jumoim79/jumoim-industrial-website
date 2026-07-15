const processes = [

{
number:"01",
title:"Engineering Review",
description:
"Professional project evaluation, DFM analysis and manufacturing feasibility review before production."
},

{
number:"02",
title:"Precision Mold Design",
description:
"Advanced mold design with optimized structure and cooling solutions for reliable production."
},

{
number:"03",
title:"Precision Manufacturing",
description:
"CNC machining, EDM, tooling and advanced manufacturing processes deliver high accuracy components."
},

{
number:"04",
title:"Quality Inspection",
description:
"Professional inspection procedures ensure dimensional accuracy and stable production performance."
}

];


export default function Process(){


return (

<section className="section">


<h2>
Manufacturing Process
</h2>



<div className="process-grid">


{
processes.map((item)=>(


<div

className="process-card"

key={item.number}

>


<div className="process-number">

{item.number}

</div>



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