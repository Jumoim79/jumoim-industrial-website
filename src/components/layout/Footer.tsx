import Link from "next/link";
import {useLocale} from "next-intl";


export default function Footer(){


const locale = useLocale();


return (

<footer className="site-footer">


<div className="footer-container">


<div className="footer-column">


<h3>

JUMOIM

</h3>


<p>

{
locale==="zh"
?
"精密模具与先进制造解决方案，为全球工业客户提供高品质制造服务。"
:
"Precision mold and advanced manufacturing solutions for global industrial customers."

}

</p>


</div>



<div className="footer-column">


<h4>

{
locale==="zh"
?
"制造能力"
:
"Manufacturing"

}

</h4>



<Link href={`/${locale}/capabilities`}>

{
locale==="zh"
?
"精密塑胶模具"
:
"Plastic Injection Mold"

}

</Link>


<Link href={`/${locale}/capabilities`}>

{
locale==="zh"
?
"金属模具"
:
"Metal Mold"

}

</Link>



<Link href={`/${locale}/cnc`}>

CNC Machining

</Link>



<Link href={`/${locale}/capabilities`}>

Metal 3D Printing

</Link>



</div>





<div className="footer-column">


<h4>

{
locale==="zh"
?
"快速链接"
:
"Quick Links"

}

</h4>



<Link href={`/${locale}`}>

Home

</Link>


<Link href={`/${locale}/case-studies`}>

Case Studies

</Link>


<Link href={`/${locale}/quality-control`}>

Quality

</Link>


<Link href={`/${locale}/blog`}>

Blog

</Link>


<Link href={`/${locale}/rfq`}>

Contact Us

</Link>



</div>






<div className="footer-column">


<h4>

{
locale==="zh"
?
"联系我们"
:
"Contact"

}

</h4>



<p>

Email:

<br/>

<a href="mailto:rfq@jumoim.com">

rfq@jumoim.com

</a>

</p>



<p>

WhatsApp:

<br/>

<a href="#">

Contact Engineer

</a>

</p>



<p>

Response Time:

<br/>

Within 24 Hours

</p>


</div>



</div>



<div className="footer-bottom">


© {new Date().getFullYear()} JUMOIM.
All Rights Reserved.


</div>


</footer>

);

}