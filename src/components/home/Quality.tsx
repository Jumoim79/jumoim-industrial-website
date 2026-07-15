import Image from "next/image";
import Link from "next/link";


export default function Quality(){


return (

<section className="section quality-section">


<div className="quality-layout">



<div className="quality-image">


<Image

src="/images/home/quality-control-home.webp"

alt="JUMOIM quality control inspection"

width={900}

height={600}

/>


</div>



<div className="quality-content">


<h2>

Strict Quality Control & Manufacturing Reliability

</h2>



<p>

Every JUMOIM project follows professional engineering
review, precision machining standards and inspection
procedures to ensure dimensional accuracy and stable
production performance.

</p>



<p>

From mold manufacturing to precision components,
we focus on consistent quality for global industrial customers.

</p>



<Link

href="/quality"

className="btn-primary"

>

Learn About Quality

</Link>


</div>



</div>


</section>

);

}