import Image from "next/image";
import Link from "next/link";


const capabilities = [
  {
    title:"Precision Plastic Injection Mold",
    text:
    "High precision injection molds with advanced tooling technology and conformal cooling solutions.",
    image:
    "/images/home/plastic-mold-home.webp",
    link:"/mold"
  },

  {
    title:"Precision Metal Mold & Tooling",
    text:
    "Reliable stamping dies and metal tooling solutions for automotive, electronics and industrial applications.",
    image:
    "/images/home/metal-mold-home.webp",
    link:"/mold"
  },

  {
    title:"CNC Machining & Precision Parts",
    text:
    "High accuracy CNC machining and metal additive manufacturing for complex industrial components.",
    image:
    "/images/home/cnc-machining-home.webp",
    link:"/cnc"
  }

];



const advantages=[

{
title:"Conformal Cooling Technology",
text:
"Optimized cooling channel design improves cycle efficiency and part quality.",
image:
"/images/home/conformal-cooling-home.webp"
},


{
title:"Engineering Quality Control",
text:
"Professional inspection processes ensure stable manufacturing performance.",
image:
"/images/home/quality-control-home.webp"
}

];



export default function HomePage(){


return (

<main>


{/* HERO */}

<section className="relative min-h-[680px] flex items-center overflow-hidden">


<Image

src="/images/home/hero-mold.webp"

alt="JUMOIM precision mold manufacturing"

fill

priority

className="object-cover"

/>


<div className="absolute inset-0 bg-slate-950/70"/>



<div className="container relative z-10">


<div className="max-w-3xl text-white">


<h1 className="text-white">

Precision Mold &

<br/>

Advanced Manufacturing

<br/>

Solutions

</h1>



<p className="mt-8 text-lg text-slate-200 max-w-2xl">


JUMOIM provides precision injection molds,
metal tooling, CNC machining and advanced
manufacturing solutions for global industrial customers.


</p>



<div className="flex gap-5 mt-10">


<Link

href="/rfq"

className="btn-primary"

>

Request Engineering Quote

</Link>



<Link

href="/capabilities"

className="btn-secondary bg-white/10 text-white border-white/30"

>

Explore Capabilities

</Link>



</div>


</div>


</div>


</section>





{/* CAPABILITIES */}


<section className="section">


<div className="container">


<div className="mb-16">


<h2>

Core Manufacturing Capabilities

</h2>


<p className="mt-4">

Precision tooling and manufacturing solutions
for demanding industrial applications.

</p>


</div>



<div className="space-y-20">


{capabilities.map((item,index)=>(


<div

key={item.title}

className={`grid md:grid-cols-2 gap-12 items-center ${
index%2===1
?
"md:flex-row-reverse"
:
""
}`}

>


<div className="image-card">


<Image

src={item.image}

alt={item.title}

width={900}

height={600}

className="w-full"

/>


</div>



<div>


<h3 className="text-3xl">

{item.title}

</h3>


<p className="mt-5 text-lg">

{item.text}

</p>



<Link

href={item.link}

className="inline-block mt-8 text-blue-600 font-semibold"

>

Learn More →

</Link>


</div>


</div>


))}


</div>


</div>


</section>







{/* ENGINEERING ADVANTAGE */}


<section className="section bg-industrial">


<div className="container">


<h2>

Engineering Technology & Quality

</h2>



<div className="grid md:grid-cols-2 gap-10 mt-12">


{advantages.map(item=>(


<div

key={item.title}

className="card"

>


<Image

src={item.image}

alt={item.title}

width={700}

height={450}

/>


<h3 className="mt-6">

{item.title}

</h3>


<p>

{item.text}

</p>


</div>


))}



</div>


</div>


</section>






{/* CASES */}


<section className="section">


<div className="container">


<h2>

Manufacturing Case Studies

</h2>



<div className="grid md:grid-cols-3 gap-8 mt-12">


{[1,2,3].map(i=>(


<Image

key={i}

src={`/images/home/case-0${i}-home.webp`}

alt="JUMOIM manufacturing case"

width={600}

height={400}

className="rounded-xl"

/>


))}



</div>


</div>


</section>






{/* RFQ */}


<section className="section">


<div className="container">


<div className="rfq-box text-center">


<h2>

Discuss Your Next Manufacturing Project

</h2>


<p className="mt-5">

Send drawings and technical requirements
to our engineering team.

</p>


<Link

href="/rfq"

className="btn-primary mt-8"

>

Contact Engineering Team

</Link>


</div>


</div>


</section>




</main>


);


}