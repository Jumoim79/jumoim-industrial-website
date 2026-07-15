const factoryItems = [

{
title:
"Precision Manufacturing Capability",

description:
"Advanced manufacturing equipment and experienced engineers support complex tooling and precision component projects."
},


{
title:
"Engineering Support",

description:
"From design analysis to production optimization, our engineers work closely with customers throughout every project stage."
},


{
title:
"Flexible Production",

description:
"Prototype development, small batch production and mass production solutions are available for global industrial customers."
},


{
title:
"Global Manufacturing Partner",

description:
"JUMOIM provides reliable manufacturing solutions for customers across Europe, North America and international markets."
}

];



export default function Factory(){


return (

<section className="section factory-section">


<h2>
Manufacturing Excellence
</h2>



<div className="factory-grid">


{

factoryItems.map((item)=>(


<div

className="factory-card"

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