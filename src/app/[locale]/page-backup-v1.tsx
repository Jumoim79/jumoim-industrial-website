import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";


const capabilities = [

  {
    title: "Precision Plastic Injection Mold",
    description:
      "High precision injection molds with advanced tooling solutions and conformal cooling technology.",
    image:
      "/images/home/plastic-mold-home.webp",
    link: "/mold",
  },

  {
    title: "Precision Metal Mold & Tooling",
    description:
      "Precision stamping molds and tooling solutions for demanding industrial applications.",
    image:
      "/images/home/metal-mold-home.webp",
    link: "/mold",
  },

  {
    title: "CNC Machining & Precision Parts",
    description:
      "High accuracy CNC machining for prototypes and production components.",
    image:
      "/images/home/cnc-machining-home.webp",
    link: "/cnc",
  },

  {
    title: "Metal 3D Printing",
    description:
      "Advanced metal additive manufacturing for complex industrial components.",
    image:
      "/images/home/metal-3d-printing-home.webp",
    link: "/cnc",
  },

];


const technologies = [

  {
    title:"Conformal Cooling Technology",
    description:
    "Optimized cooling channels improve mold cycle efficiency and part quality.",
    image:
    "/images/home/conformal-cooling-home.webp",
    link:"/mold"
  },

  {
    title:"Quality Control",
    description:
    "Professional inspection processes ensure stable manufacturing quality.",
    image:
    "/images/home/quality-control-home.webp",
    link:"/quality-control"
  }

];



export default async function HomePage(){


const t = await getTranslations();



return (

<main>


{/* HERO */}

<section className="hero-section">


<div className="hero-content">


<h1>

Precision Mold Manufacturing
&
Advanced Industrial Solutions

</h1>



<p>

JUMOIM specializes in precision plastic injection molds,
metal stamping tooling, CNC machining and metal additive
manufacturing for global industrial customers.

</p>



<div className="hero-buttons">


<Link

href="/rfq"

className="primary-button"

>

Request Engineering Quote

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

alt="JUMOIM precision mold manufacturing"

width={1000}

height={700}

priority

/>

</div>


</section>





{/* CORE CAPABILITIES */}


<section className="capabilities-section">


<div className="section-title">


<h2>

Core Manufacturing Capabilities

</h2>


<p>

Precision tooling and manufacturing solutions for global industrial customers.

</p>


</div>




<div className="capability-grid">


{capabilities.map((item)=>(


<Link

href={item.link}

key={item.title}

className="capability-card"

>


<Image

src={item.image}

alt={item.title}

width={800}

height={500}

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


))}


</div>


</section>





{/* TECHNOLOGY */}


<section className="technology-section">


<h2>

Engineering Technology & Quality

</h2>


<div className="technology-grid">


{technologies.map((item)=>(


<Link

href={item.link}

key={item.title}

className="technology-card"

>


<Image

src={item.image}

alt={item.title}

width={700}

height={450}

/>


<h3>

{item.title}

</h3>


<p>

{item.description}

</p>


</Link>


))}



</div>


</section>





{/* CASE STUDIES */}


<section className="cases-section">


<h2>

Manufacturing Case Studies

</h2>


<div className="case-grid">


<Image

src="/images/home/case-01-home.webp"

alt="JUMOIM mold manufacturing case"

width={600}

height={400}

/>



<Image

src="/images/home/case-02-home.webp"

alt="JUMOIM industrial manufacturing case"

width={600}

height={400}

/>



<Image

src="/images/home/case-03-home.webp"

alt="JUMOIM precision manufacturing case"

width={600}

height={400}

/>



</div>


</section>





{/* CTA */}


<section className="rfq-banner">


<h2>

Discuss Your Next Manufacturing Project

</h2>


<p>

Send drawings and technical requirements to our engineering team.

</p>



<Link

href="/rfq"

className="primary-button"

>

Contact Engineering Team

</Link>


</section>


</main>

);


}