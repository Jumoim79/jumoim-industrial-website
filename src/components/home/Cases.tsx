import Image from "next/image";
import Link from "next/link";


const cases = [

{
title:
"Precision Automotive Mold Project",

description:
"High precision injection mold solution with optimized cooling design for stable mass production.",

image:
"/images/home/case-01-home.webp"

},


{
title:
"Industrial Metal Tooling Project",

description:
"Precision stamping tooling developed for reliable industrial component manufacturing.",

image:
"/images/home/case-02-home.webp"

},


{
title:
"Precision Machined Components",

description:
"CNC machining and metal additive manufacturing for complex industrial parts.",

image:
"/images/home/case-03-home.webp"

}

];



export default function Cases(){


return (

<section className="section">


<h2>
Featured Manufacturing Cases
</h2>



<div className="case-grid">


{

cases.map((item)=>(


<div

className="case-card"

key={item.title}

>


<div className="case-image">


<Image

src={item.image}

alt={item.title}

width={600}

height={450}

/>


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



<div className="case-more">


<Link

href="/case-studies"

className="btn-primary"

>

View All Cases

</Link>


</div>



</section>

);


}