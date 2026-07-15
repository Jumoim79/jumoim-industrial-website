const certificates = [

{
title:
"Engineering Quality Control",

description:
"Professional engineering review and manufacturing verification ensure every project meets customer requirements."
},


{
title:
"Dimensional Inspection",

description:
"Precision measurement and inspection procedures guarantee component accuracy and production consistency."
},


{
title:
"Manufacturing Documentation",

description:
"Complete project documentation supports transparent communication and reliable production management."
},


{
title:
"Global Customer Standards",

description:
"Manufacturing processes are aligned with international industrial customer expectations."
}

];


export default function Certificates(){


return (

<section className="section">


<h2>
Quality & Reliability
</h2>



<div className="certificate-grid">


{

certificates.map((item)=>(


<div

className="certificate-card"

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