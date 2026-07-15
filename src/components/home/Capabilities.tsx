import Image from "next/image";
import Link from "next/link";


const capabilities = [

{
title:
"Precision Plastic Injection Mold",

description:
"High precision injection molds with advanced conformal cooling technology to improve cycle efficiency, dimensional accuracy and production stability.",

image:
"/images/home/plastic-mold-home.webp",

link:
"/mold"

},


{
title:
"Precision Metal Stamping Mold",

description:
"Engineering-grade stamping dies for automotive, electronics and industrial components with reliable production performance.",

image:
"/images/home/metal-mold-home.webp",

link:
"/metal-mold"

},


{
title:
"CNC Machining & Metal 3D Printing",

description:
"Precision prototypes and production components using CNC machining and metal additive manufacturing technologies.",

image:
"/images/home/cnc-machining-home.webp",

link:
"/cnc"

}

];



export default function Capabilities(){


return (

<section className="section">


<h2>
Our Core Manufacturing Capabilities
</h2>



<div className="capability-grid">


{

capabilities.map((item)=>(


<div

className="capability-card"

key={item.title}

>


<div className="capability-image">


<Image

src={item.image}

alt={item.title}

width={600}

height={400}

/>


</div>



<h3>

{item.title}

</h3>



<p>

{item.description}

</p>



<Link

href={item.link}

>

Learn More →

</Link>



</div>


))

}



</div>


</section>

);

}