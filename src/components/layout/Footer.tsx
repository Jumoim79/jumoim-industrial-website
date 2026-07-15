import Link from "next/link";


export default function Footer({
locale
}:{
locale:string
}){


return(

<footer>


<div className="footer-container">


<div>

<h3>
JUMOIM
</h3>


<p>
Precision Mold & Advanced Manufacturing Solutions
</p>

<p>
Plastic Mold • Metal Tooling • CNC Machining
</p>


</div>



<div>

<h4>
Services
</h4>


<Link href={`/${locale}/injection-molding`}>
Plastic Injection Mold
</Link>


<Link href={`/${locale}/metal-mold`}>
Metal Stamping Mold
</Link>


<Link href={`/${locale}/cnc-machining`}>
CNC Machining
</Link>


<Link href={`/${locale}/metal-3d-printing`}>
Metal 3D Printing
</Link>


</div>



<div>

<h4>
Company
</h4>


<Link href={`/${locale}/about`}>
About
</Link>


<Link href={`/${locale}/quality-control`}>
Quality
</Link>


<Link href={`/${locale}/case-studies`}>
Case Studies
</Link>


</div>




<div>

<h4>
Contact
</h4>


<p>
Email:
sales@jumoim.com
</p>


<p>
WhatsApp:
+86 xxx xxxx xxxx
</p>


</div>



</div>



<div className="copyright">

© 2026 JUMOIM Technology. All Rights Reserved.

</div>


</footer>


)

}