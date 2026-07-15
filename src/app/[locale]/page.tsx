import Image from "next/image";
import Link from "next/link";
import {getTranslations} from "next-intl/server";


export default async function HomePage(){

const t = await getTranslations();



const capabilities = [

{
title:
"Precision Plastic Injection Mold",

description:
"High precision injection molds with advanced conformal cooling technology for improved cycle efficiency and part consistency.",

image:
"/images/home/plastic-mold-home.webp",

link:
"/mold"
},


{
title:
"Precision Metal Mold & Tooling",

description:
"Precision stamping molds and tooling solutions for demanding industrial applications.",

image:
"/images/home/metal-mold-home.webp",

link:
"/mold"
},


{
title:
"CNC Machining & Precision Parts",

description:
"High accuracy CNC machining for prototypes and production components.",

image:
"/images/home/cnc-machining-home.webp",

link:
"/cnc"
},


{
title:
"Metal 3D Printing",

description:
"Advanced metal additive manufacturing for complex industrial components.",

image:
"/images/home/metal-3d-printing-home.webp",

link:
"/cnc"
},


{
title:
"Conformal Cooling Technology",

description:
"Optimized cooling channels improve mold performance and reduce cycle time.",

image:
"/images/home/conformal-cooling-home.webp",

link:
"/mold"
},


{
title:
"Quality Control",

description:
"Professional inspection processes ensure stable manufacturing quality.",

image:
"/images/home/quality-control-home.webp",

link:
"/quality-control"
}

];



return (

<main>


{/* HERO */}

<section className="hero-section">


<div className="hero-content">


<h1>

{t("Hero.title")}

</h1>


<p>

{t("Hero.description")}

</p>



<div className="hero-buttons">


<Link
href="/rfq"
className="primary-button"
>

{t("Hero.button")}

</Link>



<Link
href="/capabilities"
className="secondary-button"
>

Explore Capabilities

</Link>


</div>


</div>



<div className="hero-image">


<Image

src="/images/home/hero-mold.webp"

alt="JUMOIM precision injection mold manufacturing and advanced tooling"

width={900}

height={650}

priority

/>


</div>



</section>





{/* CAPABILITIES */}


<section className="capabilities-section">


<div className="section-title">


<h2>

{t("Home.services")}

</h2>


<p>

Advanced manufacturing solutions for global industrial customers.

</p>


</div>





<div className="capability-grid">


{

capabilities.map((item)=>(


<Link

href={item.link}

key={item.title}

className="capability-card"

>


<Image

src={item.image}

alt={`JUMOIM ${item.title} manufacturing solution`}

width={600}

height={420}

/>



<div className="card-content">


<h3>

{item.title}

</h3>


<p>

{item.description}

</p>


</div>


</Link>


))


}


</div>


</section>





{/* CASES */}


<section className="cases-section">


<h2>

{t("Home.cases")}

</h2>


<div className="case-grid">


<Image

src="/images/home/case-01-home.webp"

alt="JUMOIM precision mold manufacturing case study"

width={500}

height={350}

/>


<Image

src="/images/home/case-02-home.webp"

alt="Manufacturing case"

width={500}

height={350}

/>


<Image

src="/images/home/case-03-home.webp"

alt="Precision manufacturing case"

width={500}

height={350}

/>


</div>


</section>





{/* RFQ CTA */}


<section className="rfq-banner">


<h2>

Ready for your next manufacturing project?

</h2>


<p>

Send your drawings and requirements. Our engineers will provide technical feedback.

</p>



<Link

href="/rfq"

className="primary-button"

>

Request Quote

</Link>


</section>



</main>


);

}